import {createRequire} from 'node:module'; const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright')
import {writeFile} from 'node:fs/promises'
const [out,...urls]=process.argv.slice(2)
const b=await chromium.launch()
const ctx=await b.newContext({locale:'ja-JP'})
for (const [i,u] of urls.entries()){
  const p=await ctx.newPage()
  try{
    await p.goto(u,{waitUntil:'networkidle',timeout:45000}).catch(()=>{})
    await p.waitForTimeout(2500)
    const t=await p.evaluate(()=>document.body?document.body.innerText:'')
    const links=await p.evaluate(()=>[...document.querySelectorAll('a')].map(a=>a.innerText.trim()+' -> '+a.href).filter(x=>x.length<160).slice(0,60).join('\n'))
    await writeFile(`${out}/page${i}.txt`,`URL ${u}\nTITLE ${await p.title()}\n\n${t}\n\nLINKS\n${links}`)
    console.log(i,u,(await p.title()).slice(0,60),t.length)
  }catch(e){console.log(i,u,'ERR',String(e).slice(0,120))}
  await p.close()
}
await b.close()
