// Run from the repository root with Playwright and Chrome installed.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const base=process.env.CHECKS_URL||pathToFileURL(process.cwd()+'/').href
const pathAt=s=>new URL(s.replace(/\/(?=#|$)/,base.startsWith('file:')?'/index.html':'/'),base).href
;(async()=>{
 const options={channel:'chrome'}
 if(process.env.CHECKS_PROXY)options.proxy={server:process.env.CHECKS_PROXY}
 const browser=await chromium.launch(options)
 try{
 for(const width of [390,768,1280]){
 const page=await browser.newPage({viewport:{width,height:900},offline:base.startsWith('file:')})
 page.setDefaultTimeout(12000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 async function fit(){
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,page.url())
   assert.deepEqual(errors,[])
 }
 await page.goto(pathAt('index.html'))
 await fit()
 assert.equal(await page.locator('#shelf article').count(),9)
 await page.fill('#query','圆销入孔')
 assert.equal(await page.locator('#shelf article').count(),1)
 await page.fill('#query','')
 await page.goto(pathAt('checks/'))
 const info=await page.evaluate(()=>bookChecks)
 const cases=Object.values(info).flatMap(v=>v.items)
 assert.equal(await page.locator('.case').count(),cases.length)
 await fit()
 if(process.env.CHECKS_SHOTS)await page.screenshot({path:process.env.CHECKS_SHOTS+'/checks-'+width+'.png'})
 await page.fill('input','四杆')
 assert((await page.innerText('#list')).includes('四杆能拼'))
 await page.fill('input','')
 let tested=0, extraCount=0
 for(const [slug,record] of Object.entries(info)){
   await page.goto(pathAt('checks/#'+slug))
   await page.waitForFunction(n=>document.querySelectorAll('.case').length===n,record.items.length)
   await fit()
   for(const [id,k,q] of record.items){
     await page.goto(pathAt('checks/'+id+'.html'))
     await fit()
     assert((await page.innerText('h1')).trim(),id)
     assert((await page.getAttribute('.book-links a:last-child','href')).includes(slug+'/'))
     const diff=await page.evaluate(()=>{
       const before=document.body.innerHTML
       const input=document.querySelector('input[type=range]')
       if(input){
         input.value=input.value===input.max?input.min:input.max
         input.dispatchEvent(new Event('input',{bubbles:true}))
       }
       if(before===document.body.innerHTML){
         for(const btn of document.querySelectorAll('button')){
           btn.click()
           if(before!==document.body.innerHTML)break
         }
       }
       return before!==document.body.innerHTML
     })
     assert(diff,id)
     if(id==='peg'){await page.click('#p2');assert.match(await page.innerText('#eq'),/0, 0, 1, 0, 0, 1/)}
     if(id==='sampling'){await page.click('#edge');assert.match(await page.innerText('#summary'),/恰为 1/)}
     await fit()
     tested++
   }
   await page.goto(pathAt('books/'+slug+'/'))
   await fit()
   if(slug==='trajectory-planning'){
     await page.goto(pathAt('books/'+slug+'/#8.11'))
     await page.waitForSelector('main a[href*="corner.html"]')
     assert.match(await page.innerText('main'),/五次有六个控制点/)
     await fit()
     continue
   }
   const result=await page.evaluate(()=>{
     const bad=[]
     for(const [id,[q,answer]]of Object.entries(extras)){
       history.replaceState({},'','#'+id);route()
       if(!V.textContent.includes(answer)||document.documentElement.scrollWidth>innerWidth)bad.push(id)
       Q.value=q;draw()
       if(!V.querySelector('a[href="#'+id+'"]'))bad.push('search '+id)
       Q.value='';history.replaceState({},'','#chapter-'+id.split('.')[0]);draw()
       if(!V.textContent.includes(answer)||!V.querySelector('a[href="#'+id+'"]')||document.documentElement.scrollWidth>innerWidth)bad.push('chapter '+id)
     }
     for(const [id,k] of reviewed.items){
       history.replaceState({},'','#chapter-'+k);route()
       if(!V.querySelector('a[href$="/'+id+'.html"]'))bad.push('link '+id)
     }
     return {bad,n:Object.keys(extras).length,toc:idx.length}
   })
   assert.deepEqual(result.bad,[])
   assert.equal(result.toc,record.total)
   extraCount+=result.n
   await fit()
 }
 console.log(width, tested,'interactive checks,',extraCount,'supplements')
 await page.close()
 }
 }finally{await browser.close()}
})()
