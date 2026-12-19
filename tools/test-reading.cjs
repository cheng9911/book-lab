'use strict'
// Optional browser regression suite. Run with Playwright and Chrome available.
const {chromium}=require('playwright')
const path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
const url=process.env.BOOK_URL||pathToFileURL(path.resolve(__dirname,'../books/trajectory-planning/index.html')).href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await browser.newPage()
  p.setDefaultTimeout(5000)
  const errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  const go=async h=>{
   await p.goto(url+'#'+h)
   await p.waitForFunction(id=>typeof current!=='undefined'&&current===id,h.split('/')[0])
   await p.evaluate(()=>document.fonts.ready)
  }
  const visible=async s=>{assert(await p.locator(s).first().isVisible(),s+' missing on '+p.url())}
  const tick=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1)))))
  const fits=async s=>{
   await tick()
   const box=await p.locator(s).first().boundingBox()
   assert(box&&box.y>=0&&box.y<p.viewportSize().height-25,JSON.stringify({s,box,url:p.url()}))
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  }
  for(const width of [390,768,1280]){
   await p.setViewportSize({width,height:width===390?844:800})
   await go('route')
   assert.equal(await p.locator('.path-card li').count(),5)
   await p.locator('.path-card li a').first().click()
   for(const id of ['1.1','1.6','3.2','3.4','3.4.3']){
    assert.equal(await p.evaluate(()=>current),id)
    await fits('.lead p');await fits('.lead h2')
    assert.equal(await p.locator('.layer[open]').count(),0)
    if(process.env.SCREEN_DIR&&id==='3.4')await p.screenshot({path:path.join(process.env.SCREEN_DIR,'pilot'+width+'.png')})
    await p.click('#all')
    await visible('#src');await visible('#lab svg')
    assert.equal(await p.locator('.review[open]').count(),0)
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    await p.click('#all');await p.click('.self summary');await visible('.self details p')
    await p.click('.next a')
   }
   await go('3.4')
   if(width===1280){
    await p.click('#fold');await p.click('#fold')
   }else{
    await p.click('#mini');await p.click('#body a[href="#3.4/derive"]')
    await fits('#sec5')
   }
   await go('3.4/6')
   for(const [preset,speed,accel] of [
    ['极短行程','未达限速，无巡航段','未达加速度上限，无恒加速平台'],
    ['加速度临界','未达限速，无巡航段','刚好触及加速度上限，无恒加速平台'],
    ['短程有平顶','未达限速，无巡航段','达到加速度上限，有恒加速平台'],
    ['低限速','达到限速，有巡航段','未达加速度上限，无恒加速平台'],
    ['临界达速','刚好达到限速，无巡航段','达到加速度上限，有恒加速平台']
   ]){
    await p.click('[data-key="'+preset+'"]')
    const result=await p.innerText('#stats')
    assert(result.includes(speed)&&result.includes(accel),result)
    assert.equal(await p.locator('#curves svg').count(),4)
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
   }
   await p.fill('#v0','0')
   assert.match(await p.innerText('#stats'),/零行程，维持静止/)
   await p.click('[data-key="临界达速"]')
   console.log(width,'first screen, path, widths and menu passed')
  }
  for(const [n,k] of [[5,'derive'],[6,'lab'],[9,'code'],[13,'exercise']]){
   await go('3.4/'+n)
   await fits('#sec'+n)
   await p.reload();await p.waitForSelector('#sec'+n);await fits('#sec'+n)
   await p.click('#outline a[href="#3.4/intro"]')
   await fits('.lead h2')
   await p.goBack();await fits('#sec'+n)
   await p.goForward();await fits('.lead h2')
   await p.click('#outline a[href="#3.4/'+k+'"]')
   await fits('#sec'+n)
   if(n===13)assert.equal(await p.locator('.review[open]').count(),0)
   console.log(n,k,'paste, refresh, back, forward, semantic link passed')
  }
  await go('3.4')
  await p.click('#live')
  await p.click('[data-key="长程巡航"]')
  await p.click('#compare')
  await p.click('#program')
  await p.click('[data-lang=cpp]')
  await p.click('#outline a[href="#3.4/intro"]')
  await p.locator('.term summary').first().click()
  const link=p.locator('[data-revisit]').first()
  await link.scrollIntoViewIfNeeded()
  const top=(await link.boundingBox()).y
  await link.click()
  await p.click('#outline a[href="#1.6/derive"]')
  await p.click('.return')
  await p.waitForURL(u=>u.hash==='#3.4/intro')
  await tick()
  assert(Math.abs((await link.boundingBox()).y-top)<8)
  assert.equal(await p.inputValue('#v0'),'150')
  assert(await p.isChecked('#compare'))
  await visible('[data-lang=cpp].active')
  await p.click('[data-resume]')
  const [file]=await Promise.all([p.waitForEvent('download'),p.click('#fileCode')])
  assert.equal(file.suggestedFilename(),'double_s.cpp')
  assert.equal(require('node:fs').readFileSync(await file.path(),'utf8'),await p.textContent('#src'))
  await p.click('#ask')
  await p.fill('#query','两条斜坡带来的速度增量')
  await p.locator('#matches a').first().click()
  await fits('#sec5')
  await p.click('#finish');await p.reload();await p.waitForSelector('#finish')
  assert.match(await p.innerText('#finish'),/撤销/)
  await p.click('#get');await visible('#file')
  assert.equal(await p.locator('#body [download]').count(),5)
  await p.click('#close')
  await go('2.1.4')
  await visible('#lab');await visible('#src')
  assert.deepEqual(errors,[])
  console.log('review return, controls, language, search, progress, downloads and fallback passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
