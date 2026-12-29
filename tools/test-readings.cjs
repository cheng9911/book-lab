// Run from the repository root. Select a deployed site with CHECKS_URL.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const base=process.env.CHECKS_URL||pathToFileURL(process.cwd()+'/').href
const file=base.startsWith('file:')
const url=slug=>new URL('books/'+slug+'/'+(file?'index.html':''),base).href
;(async()=>{
 const options={channel:'chrome'}
 if(process.env.CHECKS_PROXY)options.proxy={server:process.env.CHECKS_PROXY}
 const browser=await chromium.launch(options)
 try{
 for(const width of [390,768,1280]){
   const p=await browser.newPage({viewport:{width,height:850},offline:file})
   p.setDefaultTimeout(process.env.CHECKS_PROXY?60000:12000)
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   const fit=async()=>{
     assert.deepEqual(errors,[],p.url()+' '+errors.join(','))
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url())
   }
   await p.goto(new URL(file?'index.html':'',base).href)
   const books=await p.evaluate(()=>catalog.filter(b=>b.featured).map(b=>[b.slug,b.featured[1]]))
   assert.equal(books.length,8)
   assert.equal(await p.locator('#shelf a.checks').filter({hasText:'精读'}).count(),books.length)
   await fit()
   let count=0,figures=0,controls=0,questions=0
   for(const [slug,startId] of books){
     const root=url(slug)
     await p.goto(root)
     await fit()
     const ids=await p.evaluate(()=>sequence)
     assert.equal(ids[0],startId)
     for(const id of ids){
       await p.goto(root+'#'+id)
       await p.waitForFunction(i=>activeUnit===i,id)
       const result=await p.evaluate(i=>{
         const u=units[i]
         const fail=m=>{throw Error(i+' '+m)}
         if(!V.querySelector('.lead')||V.querySelector('.lead').getBoundingClientRect().top>=innerHeight)fail('lead')
         if(!V.querySelector('h1').textContent.includes(u.question))fail('title')
         for(const part of u.parts)if(!V.querySelector('#'+part.anchor))fail('missing '+part.anchor)
         if(!V.querySelector('#source').textContent.includes('PDF'))fail('source')
         if(V.querySelector('.check details').open||V.querySelector('.basics').open)fail('spoiler')
         for(const el of V.querySelectorAll('[data-tex]')){
           if(!el.querySelector('.katex')||!el.querySelector('annotation'))fail('formula')
         }
         const range=V.querySelector('#demo input')
         if(range){
           const readings=[]
           for(const x of [range.min,(+range.min + +range.max)/2,range.max]){
             range.value=x;range.dispatchEvent(new Event('input',{bubbles:true}))
             readings.push(V.querySelector('#demo svg').innerHTML+V.querySelector('.result').textContent)
             if(/NaN|Infinity|undefined/.test(V.querySelector('#demo').innerHTML))fail('invalid value')
           }
           if(new Set(readings).size<2)fail('constant')
         }
         V.querySelector('#unfold').click()
         if(V.querySelector('#proof:not([open]),.check details[open],.katex-error')||V.textContent.includes('ZFORMULA'))fail('expansion')
         V.querySelector('.check details').open=true
         if(V.querySelector('.check details').textContent.length<20)fail('answer')
         return [!!V.querySelector('#demo svg'),!!range]
       },id)
       figures+=Number(result[0]);controls+=Number(result[1]);count++
       await fit()
       await p.goto(root+'#map-'+id)
       await p.waitForSelector('#view svg a[href="#'+id+'"]')
       assert(await p.locator('#view .route-row').count()>=1)
       assert(await p.locator('#view svg a').evaluateAll(nodes=>nodes.every(a=>{
         const box=a.querySelector('rect').getBBox()
         return [...a.querySelectorAll('text')].every(t=>{
           const b=t.getBBox()
           return b.x>=box.x&&b.x+b.width<=box.x+box.width&&b.y>=box.y&&b.y+b.height<=box.y+box.height
         })
       })),id+' graph label outside its box')
       await fit()
     }
     await p.goto(root+'#test')
     await p.waitForSelector('#assessment')
     const n=await p.evaluate(()=>{
       for(const good of [false,true]){
         tests.forEach(([,choices,right],i)=>{
           const j=good?right:(right+1)%choices.length
           $('#assessment').elements['q'+i].value=String(j)
         })
         $('#assessment').requestSubmit()
         if(V.querySelectorAll(good?'.feedback.yes':'.feedback.no').length!==tests.length)throw Error('score')
       }
       return tests.length
     })
     questions+=n
     await fit()
     await p.goto(root+'#quiz')
     await p.click('#flip');await p.click('#ok')
     await fit()
     await p.goto(root+'#'+startId)
     await p.click('#done')
     await p.reload()
     assert.match(await p.innerText('#done'),/撤销/)
     assert(await p.evaluate(()=>Object.values(marked).includes(true)))
     await p.goto(root+'#route')
     await p.waitForSelector('.route-row')
     await fit()
     await p.goto(root+'#downloads')
     await p.waitForSelector('a[download][href="notes.zip"]')
     await fit()
   }
   const root=url('modern-robotics')
   await p.goto(root+'#chapter-2')
   assert.equal(await p.evaluate(()=>activeUnit),'2')
   if(width<900){await p.click('#drawer');await p.click('#catalog .steps a[href="#2.2.2"]')}
   else{await p.click('#focus');assert(!await p.isVisible('#catalog'));await p.click('#focus');await p.click('#catalog .steps a[href="#2.2.2"]')}
   await p.waitForSelector('#proof')
   await p.click('#proof summary')
   await p.click('.related a[href="#2.4"]')
   await p.waitForFunction(()=>activeUnit==='2.4')
   await p.goBack()
   await p.waitForSelector('#proof[open]')
   await p.click('#find')
   await p.fill('#q','四处铰链')
   await p.click('#results a[href="#2.2.2/proof"]')
   await p.waitForSelector('#proof[open]')
   await p.reload()
   await p.waitForSelector('#proof[open]')
   await p.goto(root+'#2.5/code')
   await p.waitForSelector('#code[open]')
   assert.equal(await p.locator('[data-copy]').count(),3)
   await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')))
   assert.equal(await p.locator('#view details:not([open])').count(),0)
   await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
   await fit()
   await p.goto(root+'#2.8')
   await p.waitForFunction(()=>activeUnit==='2.8')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),8)
   await fit()
   await p.goto(root+'#route')
   await p.waitForSelector('.path-card')
   const steps=await p.evaluate(()=>track.ids)
   assert.equal(steps.length,8)
   await p.click('.path-card a:first-of-type')
   for(const id of steps){
     await p.waitForFunction(i=>activeUnit===i,id)
     if(id==='3.4'){
       const readings=await p.evaluate(()=>[0,100,200,300].map(x=>{
         const r=$('#demo input')
         r.value=x;r.dispatchEvent(new Event('input',{bubbles:true}))
         return [...document.querySelectorAll('#demo text')].filter(t=>t.textContent.endsWith(' W')).map(t=>t.textContent)
       }))
       assert.deepEqual(readings,[['0 W','6 W','6 W'],['3 W','3 W','6 W'],['6 W','0 W','6 W'],['9 W','-3 W','6 W']])
     }
     await p.click('.path-next a')
   }
   await p.waitForSelector('#assessment')
   assert.equal(await p.locator('fieldset').count(),10)
   await p.evaluate(()=>{document.querySelectorAll('fieldset').forEach(f=>f.querySelector('input').checked=true);$('#assessment').requestSubmit()})
   assert.equal(await p.locator('.feedback a').count(),10)
   await p.goto(root+'#3.6/code')
   await p.waitForSelector('#code[open]')
   assert.equal(await p.locator('[data-copy]').count(),3)
   assert.match(await p.innerText('#code'),/配对变换/)
   await p.goto(root+'#3.8')
   await p.waitForFunction(()=>activeUnit==='3.8')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),10)
   assert.match(await p.textContent('.lesson'),/3\.49/)
   await fit()
   await p.goto(root+'#downloads')
   await p.waitForSelector('[href="rigid-cards.apkg"]')
   await p.click('#view a[href="#quiz-extra"]')
   await p.waitForSelector('#flip')
   const seen=await p.evaluate(()=>{
     const before=cards.filter(x=>marked[x.i]).length, visited=new Set()
     for(const entry of deck.rows){
       if(!$('#back').hidden||!V.textContent.includes(entry.q))throw Error('front '+entry.i)
       $('#flip').click()
       if($('#back').hidden||!$('#back').textContent.includes(entry.a)||!$('#back a[href="#'+entry.i+'"]'))throw Error('back '+entry.i)
       visited.add(entry.i)
       $('#ok').click()
     }
     if(before!==cards.filter(x=>marked[x.i]).length)throw Error('lost original progress')
     return visited.size
   })
   assert.equal(seen,26)
   await p.reload()
   assert.match(await p.innerText('.quiz'),/已掌握 26 张/)
   await fit()
   await p.goto(root+'#quiz-4')
   await p.waitForSelector('#flip')
   assert.equal(await p.evaluate(()=>{
     const d=decks.find(d=>d.chapter==='4')
     for(const item of d.rows){
       if(!V.textContent.includes(item.q))throw Error('missing '+item.i)
       $('#flip').click()
       if(!$('#back').textContent.includes(item.a))throw Error('answer '+item.i)
       $('#ok').click()
     }
     return d.rows.length
   }),10)
   await p.goto(root+'#4.2/model')
   await p.waitForSelector('#model[open]')
   assert(await p.evaluate(()=>{
     const doc=new DOMParser().parseFromString($('#model pre').textContent.trim(),'application/xml')
     return !doc.querySelector('parsererror')&&doc.querySelectorAll('link').length===4&&doc.querySelectorAll('joint').length===3
   }))
   await p.waitForSelector('a[download][href="table_2r.urdf"]')
   await fit()
   await p.goto(root+'#4.4/code')
   await p.waitForSelector('#code[open]')
   assert.equal(await p.locator('[data-copy]').count(),3)
   await p.goto(root+'#4.6')
   await p.waitForFunction(()=>activeUnit==='4.6')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),8)
   await p.goto(root+'#4')
   await p.waitForSelector('#demo button')
   await p.click('#demo button:has-text("肘在右")')
   assert.match(await p.innerText('#demo'),/工具角 90°/)
   await p.click('#demo button:has-text("肘在上")')
   assert.match(await p.innerText('#demo'),/工具角 0°/)
   await p.click('.local-nav a[href="#4/quiz"]')
   await p.waitForFunction(()=>location.hash==='#4/quiz')
   assert.deepEqual(await p.locator('#demo input').evaluateAll(inputs=>inputs.map(x=>+x.value)),[90,-90])
   for(const id of ['4','4.1','4.1.1','4.1.3','4.2','4.4']){
     await p.waitForFunction(i=>activeUnit===i,id)
     await p.click('.path-next a')
   }
   await p.waitForSelector('#assessment')
   assert.equal(await p.locator('fieldset').count(),8)
   await fit()
   await p.goto(root+'#8.13')
   await p.waitForFunction(()=>activeUnit==='8.13')
   assert.equal(await p.locator('.lesson section h2').filter({hasText:'练习 8.'}).count(),15)
   await p.goto(root+'#8.3')
   await p.waitForSelector('#demo input')
   assert.match(await p.innerText('.lead'),/14.81/)
   await p.click('button:has-text("空手静止")')
   assert.match(await p.innerText('#demo .result'),/9\.81 N·m/)
   await p.click('button:has-text("托住负载")')
   assert.match(await p.innerText('#demo .result'),/12\.81 N·m/)
   await p.click('button:has-text("向上托 12 N")')
   assert.match(await p.innerText('#demo .result'),/-2\.19 N·m/)
   await p.click('#find');await p.fill('#q','§8.3')
   await p.click('#results a[href="#8.3.1"]')
   await p.waitForSelector('#proof')
   await p.click('.local-nav a[href="#8.3.1/proof"]')
   await p.waitForSelector('#proof[open]')
   await p.goto(root+'#8.3.2/code')
   await p.waitForSelector('#code[open]')
   assert.equal(await p.locator('[data-copy]').count(),3)
   await p.goto(root+'#chapter-8')
   await p.waitForFunction(()=>activeUnit==='8')
   assert(await p.locator('.nextpair a[href="#7.6"]').count())
   for(const id of ['8','8.3','8.3.1','8.3.2','8.5','8.9.2']){
     await p.waitForFunction(i=>activeUnit===i,id)
     await p.click('.path-next a')
   }
   await p.waitForSelector('#assessment')
   assert.equal(await p.locator('fieldset').count(),10)
   await p.goto(root+'#quiz-8')
   await p.waitForSelector('#flip')
   assert.equal(await p.evaluate(()=>{
     const d=decks.find(d=>d.chapter==='8')
     for(const item of d.rows){
       if(!V.textContent.includes(item.q))throw Error('missing '+item.i)
       $('#flip').click()
       if(!$('#back').textContent.includes(item.a)||!$('#back a[href="#'+item.i+'"]'))throw Error('answer '+item.i)
       $('#ok').click()
     }
     return d.rows.length
   }),28)
   await p.reload()
   assert.match(await p.innerText('.quiz'),/已掌握 28 张/)
   await fit()
   for(const [k,expected] of Object.entries({5:10,6:10,7:10,9:10,10:15,11:15,12:15,13:15,A:4,B:9,C:8,D:5})){
     await p.goto(root+'#chapter-'+k)
     await p.waitForFunction(k=>activeUnit===k,k)
     const chapter=await p.evaluate(k=>sequence.filter(i=>units[i].k===k),k)
     const path=await p.evaluate(k=>tracks.find(t=>t.ids[0]===k),k)
     if(k==='A'||k==='D'){
       assert.equal(chapter.length,1)
       await p.click('.done a[href="#test-'+k+'"]')
     }else for(const id of path.ids){
       await p.waitForFunction(i=>activeUnit===i,id)
       await p.click('.path-next a')
     }
     await p.waitForSelector('#assessment')
     assert.equal(await p.locator('fieldset').count(),expected)
     await p.goto(root+'#quiz-'+k)
     await p.waitForSelector('#flip')
     await p.evaluate(ids=>{
       for(const id of ids){
         const record=decks.flatMap(d=>d.rows).find(row=>row.i===id)
         if(!V.textContent.includes(record.q))throw Error('front '+id)
         $('#flip').click()
         if(!$('#back').textContent.includes(record.a)||!$('#back a[href="#'+id+'"]'))throw Error('back '+id)
         $('#ok').click()
       }
     },chapter)
     await p.reload()
     assert((await p.innerText('.quiz')).includes('已掌握 '+chapter.length+' 张'))
     await fit()
   }
   for(const id of ['5.6','6.2.1','7.2','9.4.1','10.5.2','11.4.2.2','12.3','13.2.1']){
     await p.goto(root+'#'+id+'/code')
     await p.waitForSelector('#code[open]')
     assert.equal(await p.locator('[data-copy]').count(),3)
     await fit()
   }
   await p.goto(root+'#9.2.2.3/demo')
   await p.waitForSelector('#demo button')
   for(const [mm,t] of [[100,0],[120,0.1],[150,0.25]]){
     await p.click('#demo button:has-text("'+mm+' mm")')
     assert((await p.innerText('#demo .result')).includes('匀速 '+t+' s'))
   }
   await p.goto(root+'#10.11')
   await p.waitForFunction(()=>activeUnit==='10.11')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),18)
   await p.click('#unfold')
   await fit()
   await p.goto(root+'#10.8/demo')
   await p.waitForSelector('#demo button')
   for(const [name,height] of [['原折线','0.65 m'],['曲线相切','0.8 m'],['留 50 mm','0.85 m']]){
     await p.click('#demo button:has-text("'+name+'")')
     assert((await p.innerText('#demo .result')).includes(height))
   }
   await p.goto(root+'#11.13')
   await p.waitForFunction(()=>activeUnit==='11.13')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),18)
   await p.click('#unfold')
   await fit()
   await p.goto(root+'#11/demo')
   await p.waitForSelector('#demo button')
   for(const [name,force] of [['压入 2 mm',4],['换硬板',8],['恢复 4 N',4]]){
     await p.click('#demo button:has-text("'+name+'")')
     assert((await p.innerText('#demo')).includes('实际 '+force+' N'))
   }
   await p.goto(root+'#12.6')
   await p.waitForFunction(()=>activeUnit==='12.6')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),31)
   assert.equal(await p.locator('.lesson section:not(.check) svg:not(.katex svg)').count(),15)
   await p.click('#unfold')
   await fit()
   await p.goto(root+'#12.3/demo')
   await p.waitForSelector('#demo button')
   for(const [name,state] of [['静止','下指摩擦不足'],['下界','边界平衡'],['切力为零','两点保持相容'],['上界','边界平衡'],['超限','下指摩擦不足']]){
     await p.click('#demo button:has-text("'+name+'")')
     assert((await p.innerText('#demo')).includes(state))
   }
   await p.goto(root+'#13.8')
   await p.waitForFunction(()=>activeUnit==='13.8')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),35)
   assert.equal(await p.locator('.lesson section:not(.check) svg:not(.katex svg)').count(),6)
   await p.click('#unfold')
   await fit()
   await p.goto(root+'#13.2.1/demo')
   await p.waitForSelector('#demo button')
   for(const [name,state] of [['原算例','逐轮截断不相容'],['仅前进','原命令可用']]){
     await p.click('#demo button:has-text("'+name+'")')
     assert((await p.innerText('#demo')).includes(state))
   }
   await p.goto(root+'#13.8')
   await p.waitForFunction(()=>activeUnit==='13.8')
   await p.click('.nextpair a[href="#A"]')
   await p.waitForFunction(()=>activeUnit==='A')
   assert.match(await p.innerText('.crumb'),/附录 A/)
   await p.goto(root+'#D/demo')
   await p.click('#demo button:has-text("正偏置")')
   assert.match(await p.innerText('#demo'),/λ = -1/)
   await p.click('.nextpair a[href="#route"]')
   await p.waitForSelector('.route-row')
   assert.equal(await p.locator('.chapter-list').count(),17)
   await p.goto(url('robotic-manipulation'))
   const rm=url('robotic-manipulation')
   for(const [k,deckId,total,expected] of [['1','extra',8,8],['2','2',22,16],['3','3',25,25],['4','4',29,29],['5','5',22,22],['6','6',24,24],['7','7',14,14],['8','8',18,18],['9','9',4,4],['A','A',17,17],['B','B',1,1]]){
     const track=await p.evaluate(k=>tracks.find(t=>t.ids[0]===k),k)
     await p.goto(rm+'#'+k)
     for(const i of track.ids){
       await p.waitForFunction(id=>activeUnit===id,i)
       await p.click('.path-next a')
     }
     await p.waitForSelector('#assessment')
     assert.equal(await p.locator('fieldset').count(),expected)
     await p.goto(rm+'#quiz-'+deckId)
     await p.waitForSelector('#flip')
     assert.equal(await p.evaluate(k=>{
       const group=[deck,...readingBook.moreDecks].find(d=>d.chapter===k)
       for(const {i,q,a} of group.rows){
         if(!$('#back').hidden||!V.textContent.includes(q))throw Error(i+' front')
         $('#flip').click()
         if($('#back').hidden||!$('#back').textContent.includes(a)||!$('#back a[href="#'+i+'"]'))throw Error(i+' back')
         $('#ok').click()
       }
       return group.rows.length
     },k),total)
   }
   await p.goto(rm+'#8.7')
   await p.waitForFunction(()=>activeUnit==='8.7')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),14)
   await p.goto(rm+'#7.7')
   await p.waitForFunction(()=>activeUnit==='7.7')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),17)
   for(const id of ['7.5','7.7','8.5','9.3','B']){
     await p.goto(rm+'#'+id+'/code')
     await p.waitForFunction(id=>activeUnit===id&&document.querySelector('#code[open]'),id)
     await fit()
   }
   await p.goto(rm+'#6.8')
   await p.waitForFunction(()=>activeUnit==='6.8')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),7)
   await p.goto(rm+'#6.6/code')
   await p.waitForSelector('#code[open]')
   await fit()
   await p.goto(rm+'#5.9')
   await p.waitForFunction(()=>activeUnit==='5.9')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),19)
   await p.goto(rm+'#5.7/code')
   await p.waitForSelector('#code[open]')
   await fit()
   await p.goto(rm+'#4.9')
   await p.waitForFunction(()=>activeUnit==='4.9')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),12)
   await p.goto(rm+'#4.7/code')
   await p.waitForSelector('#code[open]')
   await fit()
   await p.goto(rm+'#3.8')
   await p.waitForFunction(()=>activeUnit==='3.8')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),22)
   await p.goto(rm+'#3.6/code')
   await p.waitForSelector('#code[open]')
   await fit()
   await p.goto(rm+'#2.8')
   await p.waitForFunction(()=>activeUnit==='2.8')
   assert.equal(await p.locator('.lesson section:not(.check) details').count(),18)
   await p.goto(rm+'#2.6/code')
   await p.waitForSelector('#code[open]')
   assert.match(await p.textContent('#code'),/未执行三语言算例/)
   await fit()
   await p.goto(rm+'#route')
   await p.waitForSelector('.route-row')
   assert.equal(await p.locator('.chapter-list').count(),11)
   assert(await p.evaluate(()=>allIndexed&&sequence.length===184&&sequence.every(i=>kind(i)==='精读')))
   await p.goto(url('craig-robotics')+'#route')
   await p.waitForSelector('.route-row')
   assert.deepEqual(await p.evaluate(()=>[sequence.length,standalone,covered]),[127,[],['1','2','3','4','5','6','7','8','9','10','11','12','13','A','B','C']])
   assert.equal(await p.locator('#view .route-row[href="#9.3"]').count(),1)
   assert.equal(await p.locator('#catalog .steps [href="#9.3"]').count(),1)
   for(const [i,size] of [[1,4],[2,11],[3,11],[4,12],[5,12],[6,14],[7,10],[8,10],[9,11],[10,10],[11,8],[12,6],[13,5],['A',1],['B',1],['C',1]]){
     await p.goto(url('craig-robotics')+'#test-'+i)
     await p.waitForSelector('#assessment')
     assert.equal(await p.locator('fieldset').count(),size)
     await p.goto(url('craig-robotics')+'#quiz-'+(i===1?'extra':i))
     await p.waitForSelector('#flip')
     assert.equal(await p.evaluate(i=>{
       const rows=decks.find(d=>d.chapter===String(i)).rows
       for(const x of rows){
         $('#flip').click()
         if(!$('#back').textContent.includes(x.a)||!$('#back a[href="#'+x.i+'"]'))throw Error('card '+x.i)
         $('#ok').click()
       }
       return rows.length
     },i),size)
     await fit()
   }
   for(const id of ['1.2','2.3','3.5','4.4','5.7','6.7','7.3','8.7','9.8','10.4','11.6','12.3','13.4']){
     await p.goto(url('craig-robotics')+'#'+id+'/code')
     await p.waitForSelector('#code[open]')
     assert.equal(await p.locator('[data-copy]').count(),3)
     await fit()
   }
   await p.goto(url('craig-robotics')+'#9.3/demo')
   await p.waitForSelector('#demo input')
   assert.equal(await p.evaluate(()=>activeUnit),'9.3')
   await fit()
   const si=url('robotics-modelling')
   await p.goto(si+'#route')
   await p.waitForSelector('.route-row')
   assert.deepEqual(await p.evaluate(()=>[sequence.length,standalone,covered]),[256,[],["1","2","3","4","5","6","7","8","9","10","11","12","A","B","C","D","E"]])
   for(const id of ['5.1','10.4.4']){
     assert.equal(await p.locator('#view .route-row[href="#'+id+'"]').count(),1)
     await p.goto(si+'#'+id+'/demo')
     await p.waitForSelector('#demo input')
     assert.equal(await p.evaluate(()=>activeUnit),id)
     await fit()
     await p.goto(si+'#route')
     await p.waitForSelector('.route-row')
   }
   for(const [i,size] of [[1,13],[2,37],[3,29],[4,9],[5,18],[6,6],[7,21],[8,17],[9,18],[10,25],[11,18],[12,20],["A",9],["B",5],["C",4],["D",3],["E",4]]){
     await p.goto(si+'#test-'+i)
     await p.waitForSelector('#assessment')
     assert.equal(await p.locator('fieldset').count(),size)
     await p.goto(si+'#quiz-'+(i===1?'extra':i))
     await p.waitForSelector('#flip')
     assert.equal(await p.evaluate(i=>{
       const rows=decks.find(d=>d.chapter===String(i)).rows
       for(const x of rows){
         $('#flip').click()
         if(!$('#back').textContent.includes(x.a)||!$('#back a[href="#'+x.i+'"]'))throw Error('card '+x.i)
         $('#ok').click()
       }
       return rows.length
     },i),size)
     await fit()
   }
   for(const id of ["1.2.2","1.5.2","2.9.1","3.5.2","4.2.1","5.1.2","6.3","7.5.3","7.7","8.5.2","9.4.1","10.4.2","10.4.4","11.7","12.2","12.5"]){
     await p.goto(si+'#'+id+'/code')
     await p.waitForSelector('#code[open]')
     assert.equal(await p.locator('[data-copy]').count(),3)
     await fit()
   }
   for(const [slug,sizes,examples] of [["lmi-control",[5,8,8,4,3,4,7,4,3,10],["1.1","2.1","3.3","4.1","5","6.3","7","8","9.2","10.4"]],["robust-control",[5,10,9,7,7,9,7,9,6,7,6,5,9,12,4,7,8,5],["1","2.6","3.6","4.3","5.2","6.3","7.2","8.2","9.1","10.2","11.2","12.1","13.2","14.2","15.1","16.1","17.3","18.1"]]]){
     const control=url(slug)
     await p.goto(control+'#route')
     await p.waitForSelector('.route-row')
     const chapters=sizes.map((_,i)=>String(i+1))
     assert.deepEqual(await p.evaluate(()=>[sequence.length,standalone,covered]),[sizes.reduce((a,b)=>a+b,0),[],chapters])
     for(const [i,size] of sizes.map((size,k)=>[k+1,size])){
       await p.goto(control+'#test-'+i)
       await p.waitForSelector('#assessment')
       assert.equal(await p.locator('fieldset').count(),size)
       await p.goto(control+'#quiz-'+(i===1?'extra':i))
       await p.waitForSelector('#flip')
       assert.equal(await p.evaluate(i=>{
         const rows=decks.find(d=>d.chapter===String(i)).rows
         for(const x of rows){
           $('#flip').click()
           if(!$('#back').textContent.includes(x.a)||!$('#back a[href="#'+x.i+'"]'))throw Error('card '+x.i)
           $('#ok').click()
         }
         return rows.length
       },i),size)
       await fit()
     }
     for(const id of examples){
       await p.goto(control+'#'+id+'/code')
       await p.waitForSelector('#code[open]')
       assert.equal(await p.locator('[data-copy]').count(),3)
       await fit()
     }
   }
   await p.goto(url('applied-nonlinear-control'))
   await p.waitForFunction(()=>typeof c!=='undefined'&&typeof kind==='function')
   const summary=await p.evaluate(()=>Object.keys(c).find(i=>kind(i)==='摘要卡'))
   assert(summary)
   await p.goto(url('applied-nonlinear-control')+'#'+summary)
   await p.waitForSelector('.summary-card')
   assert.match(await p.innerText('.summary-card'),/摘要卡/)
   await fit()
   console.log(width,books.length,'books',count,'lessons',figures,'figures',controls,'sliders',questions,'questions')
   await p.close()
 }
 }finally{await browser.close()}
})()
