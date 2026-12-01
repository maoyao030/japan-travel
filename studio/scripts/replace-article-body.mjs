/**
 * 已上線文章整篇換正文：用 content-production/<id>/reader-preview.md 重建正文，
 * 線上的文內照片、嵌入與站內連結搬過來（scripts/replace-body.mjs）；索引狀態、封面、相關文章都不動。
 * 只改字、段落數不變的修訂用 revise-article-text.mjs。
 * 標題、SEO 描述與摘要：線上的值等於修改前的 publication.json 時，才換成新的 publication.json。
 * 先 dry-run，再加 --apply。有搬不過去的照片、嵌入或連結就不寫入。
 * 小標題改名、照片或嵌入要換位置時，在封包放 media-moves.json：{"<區塊 _key>": {"heading": "新標題", "afterBlocks": 1}}。
 * 寫入前把原本的正文存成復原檔，用 apply-pending-link.mjs --rollback=<復原檔> 回復正文。
 *
 * 用法（在 studio/ 目錄）：
 *   npx sanity exec scripts/replace-article-body.mjs --with-user-token -- --article=<article-id> [--before-publication=<修改前 publication.json>] [--apply]
 *
 * --manual：Darren 在 Claude Code 對話裡優化的稿（流程見 content-automation/chat-optimize.md）。
 *   H1 可以改（一起換文章標題），SEO 標題、SEO 描述與摘要直接照 publication.json；
 *   寫入時記一筆優化紀錄（後台 studioEditLog 的來源記「chat」，Git 寫 content-automation/manual-edits-log.json）。
 *   加 --discard-draft：後台有草稿、而且和 chat-optimize.json 記的版本一樣（已經抓進 Git）時，寫入同時清掉草稿。
 */
import {createHash} from 'node:crypto'
import {mkdir, readFile, writeFile} from 'node:fs/promises'
import path from 'node:path'
import {getCliClient} from 'sanity/cli'

import {rebuildBody} from '../../scripts/replace-body.mjs'
import {buildStudioEditReport} from '../../scripts/studio-edits.mjs'
import {assertNoUnsyncedStudioEdits} from '../../scripts/studio-edit-guard.mjs'

const projectRoot = path.resolve(import.meta.dirname, '../..')
const options = Object.fromEntries(
  process.argv
    .slice(2)
    .filter((argument) => argument.startsWith('--'))
    .map((argument) => {
      const [key, ...value] = argument.slice(2).split('=')
      return [key, value.length > 0 ? value.join('=') : true]
    }),
)
if (typeof options.article !== 'string') throw new Error('必須提供 --article')
const slug = options.article.replace(/^article-/, '')
const articleId = `article-${slug}`
const resolve = (file) => (path.isAbsolute(file) ? file : path.resolve(projectRoot, file))
const packetDir = path.join(projectRoot, 'content-production', slug)
const markdown = await readFile(path.join(packetDir, 'reader-preview.md'), 'utf8')
const FIELDS = ['title', 'seoTitle', 'seoDescription', 'excerpt']
const beforePublication = typeof options['before-publication'] === 'string' ? JSON.parse(await readFile(resolve(options['before-publication']), 'utf8')) : null
const afterPublication = JSON.parse(await readFile(path.join(packetDir, 'publication.json'), 'utf8'))
const manual = options.manual === true
const chatStateFile = path.join(packetDir, 'chat-optimize.json')
const chatState = manual ? await readFile(chatStateFile, 'utf8').then(JSON.parse, () => ({})) : {}

function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`).join(',')}}`
  }
  return JSON.stringify(value)
}
const bodyHash = (body) => createHash('sha256').update(canonicalJson(body)).digest('hex')
const externalHrefs = (body) =>
  new Set((body ?? []).flatMap((block) => (block.markDefs ?? []).filter((definition) => /^https?:/.test(definition.href ?? '')).map((definition) => definition.href)))

const client = getCliClient({apiVersion: '2026-08-29'})
const [article, draft] = await Promise.all([
  client.fetch('*[_id == $id][0]{_id,_rev,_type,body,studioEditedAt,studioEditsSyncedAt,title,seoTitle,seoDescription,excerpt}', {id: articleId}),
  client.fetch('*[_id == $id][0]{_id,_rev}', {id: `drafts.${articleId}`}, {perspective: 'raw'}),
])
if (article?._type !== 'article') throw new Error(`找不到文章：${articleId}`)
const discardDraft = Boolean(draft) && manual && options['discard-draft'] === true
if (draft && !discardDraft) throw new Error('文章有未發布草稿，拒絕自動修改')
if (discardDraft && draft._rev !== chatState.draftRev) {
  throw new Error('後台草稿在抓進 Git 之後又改過，先用 pull:studio-edits --draft 重新抓回再上傳')
}
assertNoUnsyncedStudioEdits(article)

const h1 = markdown.match(/^# (.+)$/m)?.[1].trim()
if (!h1) throw new Error('稿件沒有 H1')
// --retitle（2026-11-18，舊文章整篇重寫時用）：H1 可以改，但線上的標題要等於修改前 publication.json 的 seoTitle，
// 也就是線上標題沒有被別人改過；不記優化紀錄（那是 --manual 才記的）。
const retitle = options.retitle === true
if (h1 !== article.title && !manual) {
  if (!retitle) throw new Error(`H1 和線上標題不同，這支程式不改標題（整篇重寫要改標題時加 --retitle 與 --before-publication）：\n新稿：${h1}\n線上：${article.title}`)
  if (!beforePublication) throw new Error('--retitle 必須同時給 --before-publication')
  if (article.title !== beforePublication.seoTitle) throw new Error(`線上的標題和修改前的 publication.json 不同，拒絕改標題：\n線上：${article.title}\n修改前：${beforePublication.seoTitle}`)
}

const renamedFile = path.join(packetDir, 'link-sentences.json')
const renamedSentences = await readFile(renamedFile, 'utf8').then(JSON.parse, () => [])
const allowDropped = typeof options['allow-dropped-links'] === 'string' ? options['allow-dropped-links'].split(',').map((item) => item.trim()).filter(Boolean) : []
const mediaMoves = await readFile(path.join(packetDir, 'media-moves.json'), 'utf8').then(JSON.parse, () => ({}))
const {body, carried, notCarried} = rebuildBody(article.body, markdown, {articleId: slug, renamedSentences, rewrite: retitle || options.rewrite === true, allowDropped, mediaMoves})
const liveExternal = externalHrefs(article.body)
const newExternal = externalHrefs(body)
const externalDropped = [...liveExternal].filter((href) => !newExternal.has(href))
const externalAdded = [...newExternal].filter((href) => !liveExternal.has(href))

const fields = {}
const fieldsSkipped = []
if (manual) {
  if (h1 !== article.title) fields.title = h1
  for (const field of FIELDS.filter((name) => name !== 'title')) {
    const newValue = afterPublication[field]
    if (newValue && newValue !== article[field]) fields[field] = newValue
  }
} else if (beforePublication) {
  if (retitle && h1 !== article.title) fields.title = h1
  for (const field of FIELDS.filter((name) => name !== 'title')) {
    const newValue = afterPublication[field]
    if (!newValue || newValue === article[field]) continue
    if (article[field] !== beforePublication[field]) {
      fieldsSkipped.push({field, reason: '線上的值和修改前的 publication.json 不同', live: article[field]})
      continue
    }
    fields[field] = newValue
  }
}

const result = {
  mode: options.apply ? 'apply' : 'dry-run',
  articleId,
  revision: article._rev,
  blocks: {before: article.body.length, after: body.length},
  carried,
  notCarried,
  externalDropped,
  externalAdded,
  fields,
  fieldsSkipped,
  ...(manual ? {manual: true, discardDraft} : {}),
}
console.log(JSON.stringify(result, null, 2))
if (notCarried.length > 0) throw new Error(`有 ${notCarried.length} 個照片、嵌入或連結搬不過去，沒有寫入`)
if (!options.apply) process.exit(0)

const recoveryFile = path.join(projectRoot, '.tmp', 'auto-publisher', 'link-recovery', `${slug}-replace-${Date.now()}.json`)
const recovery = {
  schemaVersion: 1,
  sourceDocumentId: articleId,
  beforeRevision: article._rev,
  beforeBody: article.body,
  beforeBodyHash: bodyHash(article.body),
  beforeFields: Object.fromEntries(Object.keys(fields).map((field) => [field, article[field]])),
  expectedAppliedBodyHash: bodyHash(body),
  createdAt: new Date().toISOString(),
}
await mkdir(path.dirname(recoveryFile), {recursive: true})
await writeFile(recoveryFile, `${JSON.stringify(recovery, null, 2)}\n`)
const editedAt = new Date().toISOString()
const patch = client.patch(articleId).ifRevisionId(article._rev).set({body, ...fields})
// 整篇重寫（--retitle 或 --rewrite）時，把文章的更新日期改成今天，頁面上的「更新」才不會停在舊日期。
if (retitle || options.rewrite === true) patch.set({updatedAt: editedAt})
if (manual) {
  // 對話裡的優化也算一次手動優化：記進後台紀錄，同時標成已同步（稿件本來就在 Git）。
  patch
    .set({studioEditedAt: editedAt, studioEditsSyncedAt: editedAt})
    .setIfMissing({studioEditLog: []})
    .append('studioEditLog', [{_key: `chat${Date.now().toString(36)}`, _type: 'studioEdit', at: editedAt, source: 'chat'}])
}
const transaction = client.transaction().patch(patch)
if (discardDraft) transaction.delete(draft._id)
await transaction.commit({autoGenerateArrayKeys: false})

const verified = await client.fetch('*[_id == $id][0]{_rev, body}', {id: articleId})
if (bodyHash(verified?.body) !== recovery.expectedAppliedBodyHash) throw new Error('寫入後的正文與預期不一致，請用 --rollback 回復')
if (manual) {
  const {paragraphChanges} = buildStudioEditReport(article, markdown, null)
  const logFile = path.join(projectRoot, 'content-automation', 'manual-edits-log.json')
  const log = await readFile(logFile, 'utf8').then(JSON.parse, () => ({edits: []}))
  log.edits.push({
    article: articleId,
    pulledAt: editedAt,
    publishTimes: [editedAt],
    source: 'chat',
    changedParagraphs: paragraphChanges.length,
    changedFields: Object.keys(fields),
    ...(chatState.draftChangesFile ? {changesFile: chatState.draftChangesFile} : {}),
  })
  await writeFile(logFile, `${JSON.stringify(log, null, 2)}\n`)
  const {draftRev: _draftRev, ...rest} = chatState
  await writeFile(chatStateFile, `${JSON.stringify({...rest, lastPublishedAt: editedAt}, null, 2)}\n`)
}
console.log(JSON.stringify({verifiedRevision: verified._rev, recoveryFile}, null, 2))
