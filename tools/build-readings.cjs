// Compile reviewed Markdown. web pages, Obsidian and Skill references share these sources.
const fs=require('node:fs'), path=require('node:path'),assert=require('node:assert/strict')
const {marked}=require('marked'),katex=require('katex')
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(p,'utf8').replace(/\r/g,'')
const write=(p,text)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,text.trim()+'\n')}
// Large books store checked TeX, not repeated KaTeX output for hundreds of unopened topics.
function renderBlock(s,compact){
 const escapeTex=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const math=[]
 const raw=s.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$/g,(_,d,i)=>{
   const tex=(d||i).trim()
   const html=katex.renderToString(tex,{displayMode:!!d,throwOnError:true,strict:'error',trust:false})
   math.push(compact?'<span data-tex="'+(d?'block':'inline')+'">'+escapeTex(tex)+'</span>':html)
   return 'ZFORMULA'+(math.length-1)+'END'
 })
 assert(!raw.includes('$')&&!/<script|javascript:|<iframe/i.test(raw))
 return marked.parse(raw).replace(/ZFORMULA(\d+)END/g,(_,n)=>math[n])
}
for(const slug of fs.readdirSync(path.join(root,'books'))){
 const base=path.join(root,'books',slug),folder=path.join(base,'readings')
 if(!fs.existsSync(folder))continue
 const compact=['modern-robotics','robotic-manipulation','craig-robotics','robotics-modelling','lmi-control','robust-control'].includes(slug)
 const render=s=>renderBlock(s,compact)
 if(compact){
   // Ship the same pinned runtime that validates every formula during compilation.
   const src=path.join(path.dirname(require.resolve('katex')),'katex.min.js')
   fs.copyFileSync(src,path.join(base,'katex.min.js'))
 }
 const {ch}=JSON.parse(read(path.join(base,'data.js')).split(/^[^=]*=/)[1].trim().replace(/;$/,''))
 const plan=JSON.parse(read(path.join(folder,'route.json'))),units={}
 for(const step of plan.steps){
   const {id}=step,k=id.split('.')[0]
   assert(!units[id]&&ch[k].toc[id],id)
   if(step.files)step.code=Object.fromEntries(Object.entries(step.files).map(([lang,name])=>{
     assert(/^[a-z_]+[.](py|m|cpp)$/.test(name))
     return [lang,read(path.join(base,'codes',name))]
   }))
   const raw=read(path.join(folder,id+'.md')).trim()
   if(step.model){
     assert(/^[a-z0-9_]+\.urdf$/.test(step.model))
     const files=raw.split('```xml\n')
     assert.equal(files.length,2)
     const xml=files[1].split('\n```')[0]
     assert(xml.startsWith('<?xml')&&xml.endsWith('</robot>')&&!/<!ENTITY|<!DOCTYPE/i.test(xml))
     write(path.join(base,step.model),xml)
   }
   const [start,...blocks]=raw.split('\n## ')
   const [title,q,...intro]=start.split('\n\n')
   assert(title.startsWith('# ')&&q.startsWith('**')&&q.endsWith('**')&&intro.join('').length>=45,id)
   const parts=blocks.map((s,j)=>{
     const nl=s.indexOf('\n'),label=s.slice(0,nl)
     const [body,solution]=s.slice(nl).trim().split('\n### 答案\n')
     const kind=solution?'quiz':label.startsWith('预备 · ')?'basic':label==='原书定位'?'source':label.startsWith('推导')?'proof':'read'
     return {label,kind,anchor:kind==='read'?'part'+j:kind,html:render(body),text:body.replace(/<[^>]*>/g,''),answer:solution?render(solution):null}
   })
   assert.equal(parts[0].kind,'basic')
   assert(parts.some(p=>p.kind==='read')&&parts.every(p=>p.text.trim().length>0),id)
   assert.equal(parts.at(-2).kind,'quiz',id)
   assert(parts.at(-2).answer.trim().length>20,id)
   assert((step.links||[]).length<=2,id)
   assert.equal(parts.filter(x=>x.kind==='quiz').length,1)
   assert.equal(new Set(parts.map(x=>x.anchor)).size,parts.length)
   assert.equal(parts.at(-1).kind,'source')
   assert(parts.at(-1).text.includes('PDF'))
   units[id]={...step,k,title:title.slice(2),question:q.slice(2,-2),intro:render(intro.join('\n\n')),plain:intro.join(' '),parts}
 }
 for(const row of plan.steps){
   for(const [to,t]of row.shortcuts||[]){
     const [id,anchor]=to.split('/')
     assert(units[id]&&t&&(!anchor||anchor==='code'&&units[id].code||anchor==='demo'&&units[id].fig))
   }
   for(const [id,reason]of row.links||[])assert(units[id]&&reason&&row.id!==id)
 }
 if(plan.chapters){
   const solo=plan.standalone||[]
   assert(solo.every(i=>!plan.chapters.includes(i.split('.')[0])))
   assert.deepEqual([...plan.chapters.flatMap(k=>Object.keys(ch[k].toc)),...solo],plan.steps.map(x=>x.id))
 }
 for(const {ids,goals} of [plan.track,...(plan.moreTracks||[])].filter(Boolean)){
   assert.equal(ids.length,goals.length)
   assert(ids.length&&new Set(ids).size===ids.length&&ids.every((id,i)=>units[id]&&goals[i]))
 }
 for(const deck of [plan.deck,...(plan.moreDecks||[])].filter(Boolean)){
   assert(/^[a-z-]+$/.test(deck.prefix)&&deck.count>0)
   const rows=read(path.join(base,deck.prefix+'.tsv')).trim().split('\n').filter(s=>!s.startsWith('#'))
   deck.rows=rows.map(line=>{
     const [q,body,tag]=line.split('\t'),i=tag.split('::').at(-1)
     const a=body.split('<br><br>')[0]
     assert(q&&a&&units[i]&&body.includes('/'+slug+'/#'+i+'"'),i)
     return {i,q,a}
   })
   assert.equal(deck.rows.length,deck.count)
   assert.equal(new Set(deck.rows.map(x=>x.i)).size,deck.count)
   assert.deepEqual(deck.rows.map(v=>v.i),plan.steps.map(x=>x.id).filter(i=>i.split('.')[0]===deck.chapter))
 }
 assert(plan.tests.length>0)
 for(const test of plan.tests){
   assert(units[test[4]]&&test[1][test[2]]&&test[3])
 }
 assert.deepEqual(fs.readdirSync(folder).filter(f=>f.endsWith('.md')).sort(),plan.steps.map(x=>x.id+'.md').sort())
 write(path.join(base,'readings.js'),'const readingBook = '+JSON.stringify({start:plan.steps[0].id,order:plan.steps.map(x=>x.id),covered:plan.chapters||[],routeTitle:plan.routeTitle,routeIntro:plan.routeIntro,track:plan.track,deck:plan.deck,moreTracks:plan.moreTracks,moreDecks:plan.moreDecks,units,tests:plan.tests},null,1)+';')
 console.log(slug,Object.keys(units).length,'lessons',plan.tests.length,'checks')
}
