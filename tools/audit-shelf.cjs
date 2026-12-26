// Audit every published section and every available graph node, including guides.
const {chromium}=require('playwright'), assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url'),fs=require('node:fs')
const base=process.env.CHECKS_URL||pathToFileURL(process.cwd()+'/').href
const offline=base.startsWith('file:')
const url=s=>new URL(s+(offline&&s.endsWith('/')?'index.html':''),base).href
;(async()=>{
 const options={channel:'chrome'}
 if(process.env.CHECKS_PROXY)options.proxy={server:process.env.CHECKS_PROXY}
 const browser=await chromium.launch(options)
 try{
   const p=await browser.newPage({offline,viewport:{width:1280,height:900}})
   const errors=[],all=[]
   p.on('pageerror',e=>errors.push(e.message))
   await p.goto(url('./'))
   const shelf=await p.evaluate(()=>catalog.map(b=>[b.slug,b.title,b.shortcuts,b.readings||1,b.cards+(b.extraCards||0)]))
   assert.equal(shelf.length,new Set(shelf.map(x=>x[0])).size)
   for(const [slug,title,shortcuts,published,cardCount] of shelf){
     const folder='books/'+slug+'/',tp=slug==='trajectory-planning'
     await p.goto(url(folder))
     const records=tp?await p.evaluate(()=>{
       const rows=[]
       search()
       for(const [id,[name,b,p]]of Object.entries(refs.sections)){
         const k=id.split('.')[0],part=chap[k].parts.findIndex(x=>x.title.startsWith(id+' '))
         if(part<0)throw Error('chapter '+id)
         el('query').value=id;el('query').dispatchEvent(new Event('input'))
         const target=el('matches').querySelector('a')?.hash
         if(!target||!(units[id]?target.split('/')[0]==='#'+id:target===address('ch-'+k,part)))throw Error('search '+id+' '+target)
         rows.push({id,name,b,p,type:units[id]?'教材课':'章内短讲',graph:!!units[id]})
       }
       el('panel').close()
       for(const r of rows){
         history.replaceState(null,'','#'+r.id);render(false)
         if(units[r.id]){
           if(current!==r.id||!unit.exercise[1]||unit.parts.length!==15||!unit.parts.every(x=>x.html.trim()))throw Error('lesson '+r.id)
           if(!unit.related.every(i=>units[i]))throw Error('related '+r.id)
         }else{
           const k=r.id.split('.')[0],i=chap[k].parts.findIndex(x=>x.title.startsWith(r.id+' '))
           if(current!=='ch-'+k||!document.querySelector('#sec'+i+' p')?.textContent.trim())throw Error('section '+r.id)
         }
       }
       return rows
     }):await p.evaluate(shortcuts=>{
       const results=[]
       const goto=h=>{history.replaceState(null,'','#'+h);route()}
       const check=(ok,s)=>{if(!ok)throw Error(bookData.meta.slug+' '+s)}
       for(const [,h] of shortcuts)check(byId.has(h.split('/')[0])||/^(quiz|guides|map|route|chapter|downloads|test)(-|$)/.test(h),'shortcut '+h)
       check(idx.length===byId.size,'duplicate id')
       for(const x of idx){
         const {id,t:name,b,p}=x, type=kind(id)
         const hit=search(norm('§'+id))
         check(hit.includes('href="#'+id+'"')&&hit.includes(type),'search '+id)
         goto(id)
         const txt=V.textContent
         check(txt.trim()&&!V.querySelector('.katex-error'),'view '+id)
         if(deep(id)){
           const u=units[id]
           check(activeUnit===id&&txt.includes(u.question)&&V.querySelector('.check details')&&V.querySelector('#source'),'lesson '+id)
           check(u.parts.every(part=>part.text&&V.querySelector('#'+part.anchor)),'parts '+id)
         }else if(extras[id])check(txt.includes(extras[id][1]),'supplement '+id)
         else if(c[id])check(txt.includes(c[id].a)&&txt.includes(c[id].w)&&txt.includes('摘要卡'),'card '+id)
         else if(ch[id])check(txt.includes(ch[id].a),'chapter '+id)
         else check(txt.includes(name)&&txt.includes('仅原书定位')&&txt.includes('PDF '+p),'reference '+id)
         const graph=deep(id)||!!c[id]
         if(graph){
           goto('map-'+id)
           const root=V.querySelector('svg a[href="#'+id+'"]')
           check(root&&V.textContent.includes(deep(id)?units[id].question:c[id].q),'map '+id)
           for(const a of V.querySelectorAll('svg a')){
             const i=a.getAttribute('href').replace(/^#(map-)?/,'')
             check(deep(i)||c[i],'edge '+id+' '+i)
           }
         }
         results.push({id,name,b,p,type,graph})
       }
       return results
     },shortcuts)
     if(!tp){
       assert.equal(published,records.filter(r=>r.type==='精读').length,slug)
       assert.equal(cardCount,await p.evaluate(()=>cards.length+decks.reduce((n,d)=>n+d.rows.length,0)),slug)
     }
     if(tp){
       await p.goto(url(folder+'atlas.html')+'#map')
       await p.evaluate(ids=>{
         for(const i of ids){
           current=i;graph()
           if(!document.querySelector('#desc').textContent.includes(C[i].q)||![...document.querySelectorAll('svg [role=button]')].some(g=>g.getAttribute('onclick')==="show('"+i+"')"))throw Error('map '+i)
         }
       },records.filter(x=>x.graph).map(x=>x.id))
     }
     assert.deepEqual(errors,[],slug+': '+errors.join(','))
     all.push({slug,title,records})
     console.log(slug,records.length,'sections,',records.filter(x=>x.graph).length,'graph nodes')
   }
   const rows=all.flatMap(b=>b.records),types=['教材课','章内短讲','精读','补讲','摘要卡','章导读','仅定位']
   console.log(shelf.length,'books',rows.length,'sections',rows.filter(x=>x.graph).length,'graph nodes')
   console.log(Object.fromEntries(types.map(t=>[t,rows.filter(r=>r.type===t).length])))
   if(process.env.COVERAGE_MD){
     const line=a=>'| '+a.join(' | ')+' |'
     const doc=['# 工程书架内容覆盖表','','按站内目录节号统计，一个节号只计一次。不同版次与层级不能直接换算成全书完成率。','',
       '教材课与精读含独立讲解和练习。章内短讲和补讲解释局部问题，摘要卡用于复习，章导读概括全章。仅定位表示读者只能查到标题与起页。图谱列仅统计可以从节点跳回相应条目的内容。','',
       '检查范围包括逐条打开、按节号搜索、图谱回链及内容类型。此表不代表公式、页码和教学效果已通过人工审核。','',
       line(['书名',...types,'图谱','目录']),line(['---',...types.map(()=> '---:'),'---:','---:'])]
     for(const {title,slug,records} of [...all,{title:'合计',records:rows}]){
       doc.push(line([slug?'['+title+'](https://books.jcsun.cc/books/'+slug+'/)' : title,...types.map(t=>records.filter(r=>r.type===t).length),records.filter(r=>r.graph).length,records.length]))
     }
     for(const {title,slug,records} of all){
       doc.push('','## '+title,'',line(['节号','原书标题','现有内容','书页','PDF 页','图谱']),line(['---','---','---','---:','---:','---']))
       const root='https://books.jcsun.cc/books/'+slug+'/'
       for(const {id,name,b,p,type,graph}of records)doc.push(line(['['+id+']('+root+'#'+id+')',name.replaceAll('|','\\|'),type,b,p,graph?'[图谱]('+root+(slug==='trajectory-planning'?'atlas.html#':'#map-')+id+')':'—']))
     }
     fs.writeFileSync(process.env.COVERAGE_MD,doc.join('\n')+'\n')
   }
 }finally{await browser.close()}
})()
