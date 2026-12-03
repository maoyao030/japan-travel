import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import path from 'node:path'
import test from 'node:test'

import {AI_PHRASES, FINAL_RATES, LIMITS, MIN_AVG_SENTENCE, MIN_RATE_CHARS, bodyParagraphs, checkVoice} from '../.agents/skills/japan-travel-answer-first/scripts/check-voice.mjs'
import {inspectVoice} from '../scripts/finalize-release.mjs'

const projectRoot = path.resolve(import.meta.dirname, '..')
const skillRoot = path.join(projectRoot, '.agents', 'skills', 'japan-travel-answer-first')
const script = path.join(skillRoot, 'scripts', 'check-voice.mjs')

// 從範例第 2 節搬來的合格段落，標點與句長都照寫作指南。
const good = [
  '白色道路是用稚內特產的扇貝殼鋪成的路，全長約3公里，觀光協會稱它是一條「美麗的道路」。[F35] 宗谷丘陵是約1萬年前冰河期反覆凍結、融解形成的地形，2004年列為北海道遺產。5月下旬到10月下旬，還能看到宗谷岬牧場放牧的宗谷黑牛。[F33][F34][F46]',
  '',
  '白色道路每年4月下旬開放、11月中旬封閉。[F36] 稚內市建議開車從宗谷岬那一側進入，但汽車導航常把人帶往另一頭的終點，出發前最好先確認路線。[cape-soya:F40][cape-soya:F39] 不開車也去得了，走法整理在宗谷岬交通。',
].join('\n')

const article = (body: string) =>
  ['# 宗谷丘陵的白色道路', '', body, '', '## 資料來源', '', '- [白い道｜稚内観光協会](https://example.invalid/) 說明：這一行有冒號；也有分號 2026 年', ''].join('\n')

test('只量正文段落：標題、表格、條列、引言、圖片標記、程式區塊、事實編號與資料來源都不算', () => {
  const markdown = [
    '# 標題：有冒號也不算',
    '',
    '| 項目 | 內容 |',
    '|---|---|',
    '| 點燈 | 2026 年 9/1～10/25 18:00～21:00；表格可以用 |',
    '',
    '- 條列：這一行有冒號與 2026 年，也不算進正文；分號也不算',
    '> 引言：這一行也不算進正文，可以有分號；也可以有空格 2026 年',
    '〔圖片〕稚內港北防波堤穹頂，70 根圓柱排成的長廊。照片：Yoppy Kawasaki／Wikimedia Commons／CC BY 2.0',
    '',
    '```markdown',
    '## 資料來源：程式區塊裡的東西不算；完全不算',
    '```',
    '',
    good,
    '',
    '## 資料來源',
    '',
    '- 來源段落的文字：全部不算；也不會被量到 2026 年',
  ].join('\n')
  const paragraphs = bodyParagraphs(markdown)
  assert.equal(paragraphs.length, 2)
  assert.doesNotMatch(paragraphs.join('\n'), /\[(?:[a-z-]+:)?F\d+\]/)
  assert.doesNotMatch(paragraphs.join('\n'), /2026 年|；|〔/)
  assert.deepEqual(checkVoice(markdown).issues, [])
})

test('合格的正文通過，門檻和研究時的 check-voice.mjs 一樣', () => {
  assert.equal(LIMITS.cjkAsciiSpaces, 2)
  assert.equal(LIMITS.semicolons, 0.5)
  assert.equal(LIMITS.colons, 0.5)
  assert.equal(LIMITS.avgSentence, 38)
  assert.equal(LIMITS.notFound, 0)
  assert.equal(LIMITS.comeHere, 0)
  assert.equal(MIN_AVG_SENTENCE, 28)
  const {result, issues} = checkVoice(article(good))
  assert.deepEqual(issues, [])
  assert.ok(result.avgSentence >= 28 && result.avgSentence <= 38, `平均句長 ${result.avgSentence}`)
  assert.deepEqual(checkVoice('# 只有標題\n\n短句。\n').issues, [])
})

test('「官方沒寫」「來這裡」會被擋下；空格、分號、「不妨」這類數字只記錄（Darren 2026-10-30）', () => {
  const spaced = checkVoice(article(good.replaceAll('3公里', '3 公里').replaceAll('2004年', '2004 年').replaceAll('4月', '4 月').replaceAll('11月', '11 月')))
  assert.deepEqual(spaced.issues, [])
  assert.ok(spaced.result.cjkAsciiSpaces > LIMITS.cjkAsciiSpaces, '數字照樣量出來')

  const semicolon = checkVoice(article(good.replace('，觀光協會稱它', '；觀光協會稱它')))
  assert.deepEqual(semicolon.issues, [])
  assert.ok(semicolon.result.semicolons > 0)

  const notFound = checkVoice(article(good.replace('出發前最好先確認路線', '開放時間官方沒寫，出發前最好先確認路線')))
  assert.match(notFound.issues.join('\n'), /「官方沒寫」「未查」這類用字1次（上限0），查不到的不寫/)

  const comeHere = checkVoice(article(good.replace('不開車也去得了', '不開車來這裡也去得了')))
  assert.match(comeHere.issues.join('\n'), /「來這裡」「來的話」這類用字1次（上限0），改成去、到、造訪/)

  const bufang = checkVoice(article(good.replace('出發前最好先確認路線', '出發前不妨先確認路線').replace('不開車也去得了', '不開車不妨搭巴士')))
  assert.deepEqual(bufang.issues, [])
  assert.equal(bufang.result.bufang, 2)
})

test('句長不擋，只記錄（Darren 2026-10-30）', () => {
  const choppy = '白色道路是扇貝殼鋪成的路。全長約3公里。觀光協會說它很美。宗谷丘陵是冰河期形成的地形。2004年列為北海道遺產。5月下旬到10月下旬有放牧的黑牛。'
  const {issues, result} = checkVoice(article(choppy))
  assert.deepEqual(issues, [])
  assert.ok(result.avgSentence < MIN_AVG_SENTENCE)
})

test('範例檔本身通過口吻與標點檢查', async () => {
  const examples = await readFile(path.join(skillRoot, 'references', 'examples.md'), 'utf8')
  const {result, issues} = checkVoice(examples)
  assert.deepEqual(issues, [])
  assert.ok(result.chars > 1000)
  assert.doesNotMatch(examples, /官方沒寫|官方沒有公布|未查/)
})

test('命令列接受文章封包資料夾，沒通過時結束碼為 1', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'japan-travel-voice-'))
  try {
    await writeFile(path.join(directory, 'reader-preview.md'), article(good.replace('不開車也去得了', '關鍵是不開車也去得了')))
    const failed = spawnSync(process.execPath, [script, directory], {encoding: 'utf8'})
    assert.equal(failed.status, 1)
    assert.match(failed.stdout, /未通過/)
    assert.match(failed.stdout, /AI 腔「關鍵」/)

    await writeFile(path.join(directory, 'reader-preview.md'), article(good))
    const passed = spawnSync(process.execPath, [script, directory, '--json'], {encoding: 'utf8'})
    assert.equal(passed.status, 0, passed.stdout)
    assert.equal(JSON.parse(passed.stdout)[0].status, 'voice_clear')
  } finally {
    await rm(directory, {recursive: true, force: true})
  }
})

test('定稿時會把口吻與標點問題當成失敗原因', () => {
  assert.deepEqual(inspectVoice(article(good)).issues, [])
  const issues = inspectVoice(article(good.replace('不開車也去得了', '關鍵是不開車也去得了'))).issues
  assert.equal(issues.length, 1)
  assert.match(issues[0], /^口吻與標點檢查未通過：AI 腔「關鍵」/)
})

test('AI 腔句型每個階段都擋，訊息附原句', () => {
  const announced = checkVoice(article(good.replace('白色道路每年4月下旬開放', '排行程時，最先要搞清楚的是兩件事。第一是季節，白色道路每年4月下旬開放')))
  const text = announced.issues.join('\n')
  assert.match(text, /AI 腔「搞清楚」1次，直接講內容：排行程時，最先要搞清楚的是兩件事。/)
  assert.match(text, /AI 腔「兩件事」「以下幾點」1次/)
  assert.match(text, /AI 腔「第一是、第二是」1次/)
  const key = checkVoice(article(good.replace('不開車也去得了', '關鍵是不開車也去得了')))
  assert.match(key.issues.join('\n'), /AI 腔「關鍵」1次/)
  assert.ok(AI_PHRASES.length >= 10)
})

test('用字頻率預設不提醒，加 --rates（showRates）才列出，永遠不算失敗（Darren 2026-10-30）', () => {
  const sentence = '從稚內港搭船約1小時40分就到鴛泊港，所以帶腳踏車的人記得要先早點到渡輪站辦手續，而且要先確認班次與預約。'
  const long = Array.from({length: Math.ceil(MIN_RATE_CHARS / sentence.length) + 1}, () => sentence).join('')
  const markdown = article(long)
  assert.deepEqual(checkVoice(markdown).warnings, [])
  assert.deepEqual(checkVoice(markdown, {final: true}).warnings, [], '預設不提醒')
  const final = checkVoice(markdown, {final: true, showRates: true})
  const warnings = final.warnings.join('\n')
  assert.match(warnings, /「所以」每千字[\d.]+次（真人文章最多約0.6）/)
  assert.match(warnings, /「的人」每千字[\d.]+次（真人文章最多約1），「帶腳踏車的人要…」改成「帶腳踏車的話…」/)
  assert.equal(final.issues.some((issue) => /真人文章/.test(issue)), false, '頻率只提醒，不擋')
  assert.equal(FINAL_RATES.記得.limit, 0.5)
  assert.equal('預約與約1小時'.match(FINAL_RATES.約.pattern)?.length, 1, '「預約」不算「約」')
  assert.deepEqual(checkVoice(article(good), {final: true, showRates: true}).warnings, [], '短文不檢查頻率')
})


test('日文只能放在括號與「」裡，括號外的假名與日本字形漢字會擋（Darren 2026-10-28）', () => {
  const pass = article(
    [
      good,
      '',
      '車站附近的拉麵大王本店（ラーメン大王本店）中午就開，稚內炒麵有鹽味與醬油兩種。拉麵大王週三公休，只收現金，出發前可以先到觀光案內所確認當天有沒有開。',
      '',
      '訂票畫面最後一步按「この内容で予約する」，就會收到確認信，信裡的預約編號在窗口取票時要出示給站務人員看。',
      '',
      '| 畫面上的日文 | 意思 |',
      '|---|---|',
      '| お客様情報登録 | 會員註冊 |',
      '',
      '| 項目 | 內容 |',
      '|---|---|',
      '| 日文名 | ラーメン大王本店 |',
      '| 地址 | 北海道旭川市5条通7丁目 5・7小路ふらりーと内 |',
      '| 公休 | 週三 |',
    ].join('\n'),
  )
  const passed = checkVoice(pass)
  assert.deepEqual(passed.issues, [])

  const fail = article(
    [
      good,
      '',
      '### 海鮮炉端うろこ亭',
      '',
      '中午可以去車站附近的ラーメン大王本店，晚上改去稚内港旁的店，稚內炒麵有鹽味與醬油兩種，兩家都只收現金，出發前可以先到案內所確認。',
      '',
      '| 店名 | 招牌 |',
      '|---|---|',
      '| 拉麵大王本店 | チャーメン |',
    ].join('\n'),
  )
  const failed = checkVoice(fail)
  const issue = failed.issues.find((text) => text.startsWith('括號外有日文'))
  assert.ok(issue, '括號外的日文要擋')
  assert.match(issue, /うろこ亭/)
  assert.match(issue, /ラーメン大王/)
  assert.match(issue, /稚内/)
  assert.match(issue, /チャーメン/)
  assert.match(issue, /括號外有日文4處/)
})

test('資料來源的日文網頁標題不算日文太多', () => {
  const markdown = article(good) + '- [ご当地グルメ大集合！稚内・利尻・礼文｜稚内観光協会](https://example.invalid/)\n'
  assert.deepEqual(checkVoice(markdown).issues, [])
})

test('日式用詞要改成台灣說法；放原名的括號、「」與資料來源不算', async () => {
  const {checkJapanese} = await import('../.agents/skills/japan-travel-answer-first/scripts/check-voice.mjs')
  const body = '拆完之後，經營者打算換成新的風車，目前還在檢討。單程車資看運賃表。'
  const result = checkJapanese(body)
  assert.deepEqual(result.styleWords, ['檢討', '運賃'])
  assert.match(result.issues.join('\n'), /日式用詞2處，改成台灣說法：檢討→評估/)
  const allowed = ['停航時（欠航）改搭隔天的船，畫面會顯示「運休」。', '', '## 資料來源', '', '- [運賃表｜宗谷巴士](https://example.com/)'].join('\n')
  assert.deepEqual(checkJapanese(allowed).styleWords, [])
})
