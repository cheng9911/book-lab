'use strict'
const {meta:m,ch,c,g}=bookData, $=s=>document.querySelector(s), V=$('#view'), Q=$('#q')
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cards=Object.values(c), chapters=Object.values(ch), key='jcsun-review-'+m.slug
let pdf='', marked={}
try { marked=JSON.parse(localStorage.getItem(key)||'{}')||{} } catch {}
const tags=ids=>'<div class="bar">'+ids.map(x=>`<a class="pill" href="#${x}">${x}　${esc(c[x].t)} · ${kind(x)}</a>`).join('')+'</div>'
const page=n=>pdf?`<a href="${pdf}#page=${n}" target="_blank" rel="noopener">PDF ${n} ↗</a>`:'PDF '+n
const src=v=>`<small>§${v.i}　${esc(v.en)}　·　书页 ${v.b}　·　${page(v.p)}</small>`
const answer=v=>`<p>${esc(v.a)}</p><div class="tip"><b>复核　</b>${esc(v.w)}</div>${src(v)}`
const card=v=>`<article class="summary-card"><small>${deep(v.i)?"复习卡":"摘要卡 · 暂无独立精读"}　/　${esc(ch[v.k].t)}　/　${esc(v.t)}</small><h2>${esc(v.q)}</h2>${answer(v)}<h3>关联阅读</h3>${tags(v.l)}<div class="bar"><a href="#map-${v.i}">查看关系图 →</a>　<a href="#chapter-${v.k}">回到本章</a>　<a href="#route">查看精读范围</a></div></article>`

const nav=[['chapters','教材阅读'],['route','学习路线'],['map','知识图谱'],['guides','实操手册'],['quiz','闪卡自测'],['downloads','下载']]
const {units,start,covered,tests,order:sequence,routeTitle,routeIntro,track,deck}=readingBook
const tracks=[track,...(readingBook.moreTracks||[])].filter(Boolean)
const decks=[deck,...(readingBook.moreDecks||[])].filter(Boolean)
const deckAnchor=d=>d===deck?'quiz-extra':'quiz-'+d.chapter
const full=covered.at(-1)
const standalone=full?sequence.filter(i=>!covered.includes(units[i].k)):[]
const chapterLabel=k=>/^\d+$/.test(k)?'第 '+k+' 章':'附录 '+k
const allIndexed=covered.length===chapters.length && sequence.length===chapters.reduce((n,a)=>n+Object.keys(a.toc).length,0)
const scope=allIndexed?'全目录 '+sequence.length+' 篇':covered.map(chapterLabel).join('、')
const edition=allIndexed?'逐节精读':'导读版'
const progressKey='booklab-reading-'+m.slug
const deep=id=>Object.hasOwn(units,id)
let state={},cache={},lastSection=start,activeUnit=null
try{state=JSON.parse(localStorage.getItem(progressKey)||'{}')||{}}catch{}
const save=()=>{try{localStorage.setItem(progressKey,JSON.stringify(state))}catch{$('#storage').textContent='进度仅在本页保留'}}
const idx=chapters.flatMap(a=>Object.entries(a.toc).map(([id,[t,b,p]])=>({id,t,b,p,k:a.id})))
const reviewed=typeof bookChecks==='undefined'?null:bookChecks[m.slug]
const extras=Object.fromEntries(chapters.flatMap(a=>Object.entries(a.supplements||{})))
function quickReview(id){
 const items=id===units[id].k?Object.keys(ch[id].supplements||{}).filter(deep):extras[id]?[id]:[]
 if(!items.length)return ''
 return '<details class="recap" id="recap"><summary>'+(items.length===1?'补讲 · '+esc(extras[items[0]][0]):'本章补讲 · '+items.length+' 个常见疑问')+'</summary>'+
 items.map(k=>'<div>'+(id===k?'':link(k,'§'+k+'　'+extras[k][0]))+'<p>'+esc(extras[k][1])+'</p></div>').join('')+'</details>'
}
function supplement(id){
 const [q,body]=extras[id], k=id.split('.')[0], [title,b,p]=ch[k].toc[id]
 return `<article><small>单题补讲 · §${id}　${esc(title)} · 起页 ${b} / ${page(p)}</small><h2>${esc(q)}</h2><p>${esc(body)}</p><a href="#chapter-${k}">回到本章 →</a></article>`
}
function additions(a){
 const refs=(reviewed?.items||[]).filter(r=>r[1]===a.id)
 const more=refs.map(([id,k,q,ref,tip])=>`<article><small>交互复算 · ${esc(ref)}</small><h2><a href="../../checks/${id}.html">${esc(q)} →</a></h2><p>${esc(tip)}</p></article>`).join('')
 return more+Object.keys(a.supplements||{}).map(supplement).join('')
}
const byId=new Map(idx.map(x=>[x.id,x]))
const kind=id=>deep(id)?'精读':extras[id]?'补讲':c[id]?'摘要卡':ch[id]?'章导读':'仅定位'
function coverage(){
 const tally=new Map()
 idx.forEach(({id})=>tally.set(kind(id),(tally.get(kind(id))||0)+1))
 return '<details class="coverage"><summary>本书内容范围 · '+idx.length+' 个目录项</summary><p>'+
 ['精读','补讲','摘要卡','章导读','仅定位'].filter(s=>tally.has(s)).map(s=>s+' '+tally.get(s)).join('　')+
 '</p><p>按节号现有的最详细内容计一次。精读含分步讲解与自检，补讲回答一个问题，摘要卡用于复习。章导读概括全章，仅定位提供原书起页。目录项有不同层级，不能折算为全书完成率。</p></details>'
}
const status=id=>'<small class="level'+(deep(id)?' written':'')+'">'+kind(id)+'</small>'
const row=x=>`<div class="row"><span>书页 ${x.b} · ${page(x.p)}</span><a href="#${x.id}">${status(x.id)} ${esc(x.id+'　'+x.t)}${extras[x.id]?'<br>'+esc(extras[x.id][0]):''}</a></div>`
function reference(x){
 const a=ch[x.k]
 return '<article class="locator"><small>§'+x.id+' · 仅原书定位 · 书页 '+x.b+' / '+page(x.p)+'</small><h1>'+esc(x.t)+'</h1><p>这一小节暂未撰写独立正文。'+(pdf?'可通过上方页码翻到对应原文。':'关联本机 PDF 后可按页打开原文。')+'</p><button data-pdf>关联本机 PDF</button><h2>'+esc(a.t)+' · 章导读</h2><p>'+esc(a.a)+'</p>'+tags(a.c)+'<div class="bar">'+link('chapter-'+a.id,'查看本章目录')+link('route','查看精读范围')+'</div></article>'
}
function chapter(a){
 return `<div class="crumb">${esc(m.title)}　/　导读 · ${a.id}</div><h1>${esc(a.t)}</h1><article><h2>${esc(a.q)}</h2><p>${esc(a.a)}</p>${tags(a.c)}<div class="tip">自查　${esc(a.x)}</div></article>
 ${sequence.filter(id=>units[id].k===a.id).map(id=>`<a class="jump" href="#${id}">精读 §${id}　${units[id].question} →</a>`).join('')}
 <details open><summary>本章小节与页码</summary>${idx.filter(x=>x.k===a.id).map(row).join('')}</details>${additions(a)}
 ${a.c.map(i=>`<details><summary>${esc(c[i].t)}　·　${esc(c[i].q)}</summary>${answer(c[i])}${tags(c[i].l)}<a href="#map-${i}">探索关联 →</a></details>`).join('')}`
}
function graph(v){
 const nodes=v.l.map((id,i)=>({id,x:200+122*Math.sin(i*2*Math.PI/v.l.length),y:152-112*Math.cos(i*2*Math.PI/v.l.length)}))
 const node=({id,x,y},center=false)=>`<a aria-label="${esc(c[id].t)} · ${kind(id)}" href="#${center?'':'map-'}${id}"><rect x="${x-65}" y="${y-18}" width="130" height="36" rx="10" fill="${center?'#00695b':'#e2efe9'}"/><text x="${x}" y="${y+4}" font-size="${Math.min(13,117/c[id].t.length)}" fill="${center?'white':'#114b42'}" text-anchor="middle">${esc(c[id].t)}</text></a>`
 return `<div class="map-old"><div><div class="box"><small>点击外围切换中心，点中心阅读。下方标有各条目的内容类型。</small><div class="graph"><svg viewBox="0 0 400 305" aria-label="概念关系">${nodes.map(u=>`<line x1="200" y1="152" x2="${u.x}" y2="${u.y}" stroke="#88b6a7"/>`).join('')}${nodes.map(u=>node(u)).join('')}${node({id:v.i,x:200,y:152},true)}</svg></div></div>${deep(v.i)?jump(v.i):""}${card(v)}</div></div>`
}
const guide=(a,i)=>`<article><small>实操　/　0${i+1}</small><h2>${esc(a.t)}</h2>${a.a.map((t,j)=>`<p>${j+1}.　${esc(t)}</p>`).join('')}${tags(a.l)}</article>`
const positions={base:0}
function quiz(chosen){
 const extra=!!chosen
 const pool=extra?chosen.rows:cards, name=extra?chosen.prefix:'base'
 positions[name]??=0
 const idx=positions[name],v=pool[idx],keyOf=item=>(extra?chosen.prefix+':':'')+item.i
 const n=pool.filter(x=>marked[keyOf(x)]).length
 const actions=deck?'<div class="bar">'+link('quiz','原书导读 · '+cards.length+' 张')+'　'+decks.map(d=>link(deckAnchor(d),d.name+' · '+d.count+' 张')).join('　')+'</div>':''
 V.innerHTML=actions+`<article class="quiz"><small>${extra?esc(chosen.name):'全书导读'}　·　第 ${idx+1} / ${pool.length} 张　·　已掌握 ${n} 张</small><progress value="${n}" max="${pool.length}"></progress><h2>${esc(v.q)}</h2><button id="flip" class="primary">显示答案</button><div hidden id="back">${extra?'<p>'+esc(v.a)+'</p>':answer(v)}${deep(v.i)?jump(v.i,"复习正文"):""}<div class="bar"><button id="again">再练一次</button><button id="ok" class="primary">已掌握</button></div></div><div class="bar"><button id="next">下一张 →</button><button id="weak">跳到未掌握</button></div></article>`
 $('#flip').onclick=()=>{$('#back').hidden=false;$('#flip').hidden=true}
 const advance=(grade,weak=false)=>{
  if(grade!==null)marked[keyOf(v)]=grade
  try{localStorage.setItem(key,JSON.stringify(marked))}catch{$('#storage').textContent='无法写入浏览器存储，本次进度仅在此页有效。'}
  for(let i=1;i<=pool.length;i++){
    positions[name]=(idx+i)%pool.length
    if(!weak||!marked[keyOf(pool[positions[name]])])break
  }
  quiz(chosen)
 }
 $('#next').onclick=()=>advance(null);$('#weak').onclick=()=>advance(null,true)
 $('#ok').onclick=()=>advance(true);$('#again').onclick=()=>advance(false)
}
const jump=(id,caption='精读')=>`<a class="jump" href="#${id}">${caption}　§${id}　${units[id].title} →</a>`
const link=(href,t)=>`<a href="#${href}">${esc(t)}</a>`
const checked=id=>state['done-'+id]?'✓ ':''
const nDone=()=>sequence.filter(id=>checked(id)).length
const lessonMenu=(k,current,mode)=>{
 const col=$('#catalog'),old=col.scrollTop
 const menuItem=id=>`<a class="toc-item ${current===id?'selected':''}" href="#${mode==='map'?'map-':''}${id}"><span>${checked(id)}${id}</span>${esc(units[id].title)}</a>`
 const lessons=covered.length?covered.map(key=>{
   const ids=sequence.filter(id=>units[id].k===key)
   return '<details class="chapter-menu" '+(key===k?'open':'')+'><summary>'+chapterLabel(key)+'　'+esc(ch[key].t)+' <small>'+ids.filter(i=>checked(i)).length+'/'+ids.length+'</small></summary>'+ids.map(menuItem).join('')+'</details>'
 }).join('')+standalone.map(menuItem).join(''):sequence.map(menuItem).join('')
 col.innerHTML=`<small>BOOK LAB　 /　${edition}</small><h3>${esc(m.title)}</h3>
 <a href="#route" class="route-link">${full?scope+'精读':'本书精读'}<span>${nDone()} / ${sequence.length} →</span></a>
 <progress value="${nDone()}" max="${sequence.length}"></progress>
 <div class="steps">${lessons}</div>
 <div class="subhead">按原书顺序阅读</div>
 ${chapters.map(a=>`<details ${a.id===k?'open':''}><summary>${a.id}　${esc(a.t)}</summary><a href="#${mode==='map'?'map-'+a.c[0]:'chapter-'+a.id}">${covered.includes(a.id)?'本章精读':'章节导读'} →</a>
 ${a.c.map(id=>`<a class="${current===id?'selected':''}" href="#${mode==='map'?'map-':''}${id}">${id}　${esc(c[id].t)} · ${kind(id)}</a>`).join('')}</details>`).join('')}`
 col.scrollTop=old
 const selected=col.querySelector('.selected')
 if(selected&&(selected.offsetTop<old||selected.offsetTop+selected.offsetHeight>old+col.clientHeight))col.scrollTop=Math.max(0,selected.offsetTop-140)
}
function lesson(id){
 const u=units[id],step=sequence.indexOf(id),chapter=ch[u.k],loc=chapter.toc[id]
 const last=sequence[step-1],after=sequence[step+1]
 const keys=Object.keys(ch), pos=k=>keys.indexOf(k), following=keys[pos(u.k)+1]
 const gap=(a,b)=>a&&b&&pos(units[b].k)-pos(units[a].k)>1
 const prev=gap(last,id)?link('chapter-'+keys[pos(u.k)-1],'上一章导读 →')+jump(last,'上篇精读'):last?jump(last,'上一节'):''
 const next=gap(id,after)?link('chapter-'+following,'下一章导读 →')+jump(after,'下篇精读'):after?jump(after,'下一节'):!full?link('chapter-'+u.k,'返回本章导读 →'):following?link('chapter-'+following,'继续阅读 · '+ch[following].t+' →'):link('route','返回全书学习路线 →')
 const related=u.links.length?u.links: (c[id]?.l||[]).map(x=>[x,c[x].t+' · '+kind(x)])
 const refs=({power:'power',sampling:'sampling',four:'four-bar',closure:'four-bar',roll:'bracket',pushOnly:'grasp',dynamicHold:'grasp'})[u.fig]
 const figures=(covered.includes(id)?(reviewed?.items||[]).filter(([key,k])=>k===id&&key!==refs).map(([key,k,t])=>'<a class="also" href="../../checks/'+key+'.html">延伸 · '+esc(t)+' →</a>').join(''):'')+(m.slug==='craig-robotics'&&id==='7.3'?'<a class="also" href="../trajectory-planning/index.html#3.4">跨书对照 · 轨迹规划 §3.4 的双 S 限幅与实验 →</a>':'')+(m.slug==='modern-robotics'&&id==='7'?'<a class="also" href="../../checks/four-bar.html">延伸 · 完整四杆装配实验 →</a>':m.slug==='modern-robotics'&&id==='9.2.2.3'?'<a class="also" href="../trajectory-planning/index.html#3.4">跨书对照 · 轨迹规划 §3.4 的七段表和仿真 →</a>':'')+(refs?`<a class="also" href="../../checks/${refs}.html">${refs==='four-bar'?'延伸 · 用两圆交点核对装配分支':refs==='bracket'?'延伸 · 四步换向如何产生侧移':'进入完整交互复算'} →</a>`:'')
 const section=p=>{
   const key='id="'+p.anchor+'"'
   const title=esc(p.label)
   let html=p.html.replace(/<table>/g,'<div class="table-scroll"><table>').replaceAll('</table>','</table></div>')
   if(u.model)html=html.replace(/<pre><code class="language-xml">[\s\S]*?<\/code><\/pre>/,source=>
      '<details id="model"><summary>展开两杆 URDF 模型</summary><button data-copy>复制 XML</button>'+source+'</details>'+
      '<a class="also" download href="'+esc(u.model)+'">下载 '+esc(u.model)+' ↓</a>')
   if(p.kind==='basic')return `<details ${key} class="basics"><summary>先补一下　${title.replace(/^预备 · /,'')}</summary>${html}</details>`
   if(p.kind==='proof')return `<details ${key} class="proof"><summary>看推导　${title.replace(/^推导 · /,'')}</summary>${html}</details>`
   if(p.kind==='quiz')return `<section ${key} class="check"><h2>${title}</h2>${html}<details><summary>展开答案与复算</summary>${p.answer}</details></section>`
   if(p.kind==='source')return `<section ${key} class="source"><h2>原书定位</h2><p>${esc(m.pub)}<br>§${id}　${esc(loc[0])} · 起页 ${loc[1]} / ${page(loc[2])}</p>${html}<p>本页以中文独立讲解，推导与自检由本站编写。</p></section>`
   return `<section ${key}><h2>${title}</h2>${html}</section>`
 }
 return `<div class="lesson">
 <div class="crumb"><a href="#route">${esc(m.title)}</a>　/　${chapterLabel(u.k)} · ${esc(chapter.t)}</div>
 <div class="eyebrow">§${id}　${u.title}　<span>${sequence.length>1?'精读 '+(step+1)+' / '+sequence.length:'专题精读'}</span></div>
 <h1>${u.question}</h1>
 <div class="lead">${u.intro}</div>
 <div class="local-nav"><button id="unfold">展开全文</button><a href="#${id}/quiz">自检 ↓</a><a href="#map-${id}">知识图谱</a>${u.parts.some(p=>p.kind==='proof')?link(id+'/proof','看推导'):''}</div>
 <div class="mobile-list"><details><summary>本页目录</summary>${outlineLinks(id)}</details></div>
 ${u.shortcuts?'<div class="nearby">'+u.shortcuts.map(([id,t])=>link(id,t)).join('')+'</div>':''}
 ${section(u.parts[0])}
 ${u.fig?'<figure id="demo"></figure>':''}${figures}
 ${u.parts.slice(1).filter(p=>p.kind!=='source').map(section).join('')}
 ${u.code?codeBlock(u):''}
 ${quickReview(id)}
 <div class="related"><h2>关联阅读</h2>${related.map(([key,reason])=>`<a href="#${key}">§${key}　${esc(reason)} →</a>`).join('')}</div>
 ${section(u.parts.at(-1))}
 <div class="done"><button class="primary" id="done">${checked(id)?'✓ 已学完 · 撤销':'标记已学完'}</button>
 <a href="#${testLink(u.k)}">${covered.includes(u.k)?'章末测试':full?'综合测试':'随堂测试'} →</a></div>
 ${pathLink(id)}
 <div class="nextpair">${prev}${next}</div></div>`
}
function codeBlock(u){
 const title=u.codeTitle||'两杆逆解的三种实现'
 const help=u.codeHelp||'三个版本只处理无挡块的平面两杆，长度单位 mm，角度输出 rad。输入正数杆长与有限坐标，分别报告不可达、离散解或等长折回。'
 return '<details id="code"><summary>动手验证 · '+esc(title)+'</summary><p>'+esc(help)+'未执行三语言算例。</p>'+
 Object.entries(u.code).map(([k,s])=>'<details><summary>'+k+'</summary><button data-copy>复制代码</button><pre><code>'+esc(s)+'</code></pre></details>').join('')+'<a download href="codes.zip">下载三语言源文件 ↓</a></details>'
}
function outlineLinks(id){
 const u=units[id]
 return link(id+'/basic',u.parts[0].label)+(u.fig?link(id+'/demo','图解与复算'):'')+u.parts.slice(1).map(p=>link(id+'/'+p.anchor,p.label)).join('')+(u.model?link(id+'/model','URDF 模型'):'')+(u.code?link(id+'/code','三语言代码'):'')
}
function outline(id){
 const u=units[id]
 $('#outline').innerHTML=(u?'<h3>本节阅读</h3>'+outlineLinks(id):'')+
 '<h3>学习工具</h3>'+link('route','精读路线')+link(testLink(u?.k),u&&covered.includes(u.k)?'章末测试':full?'综合测试':'随堂测试')+
 (reviewed?`<a href="../../checks/#${m.slug}">交互复算 · ${reviewed.items.length} 个专题 ↗</a>`:'')+
 decks.filter(d=>d.chapter===u?.k).map(d=>link(deckAnchor(d),'本章闪卡自测')).join('')+
 '<a href="#downloads">笔记与 Skill ↓</a><button data-pdf>关联本机 PDF</button>'
}
function pathLink(id){
 const track=tracks.find(t=>t.ids.includes(id))
 if(!track)return ''
 const i=track.ids.indexOf(id)
 if(i<0)return ''
 const next=track.ids[i+1]
 return '<div class="path-next"><small>短路线　'+(i+1)+' / '+track.ids.length+'　·　'+esc(track.name)+'</small>'+
 (next?link(next,'路线下一步　§'+next+' '+track.goals[i+1]+' →'):link('test-'+units[id].k,'完成短路线，进入章末测试 →'))+'</div>'
}
function pathMenu(track){
 if(!track)return ''
 return '<section class="path-card"><small>按问题读 · '+track.ids.length+' 步</small><h2>'+esc(track.name)+'</h2>'+
 track.ids.map((id,i)=>'<a href="#'+id+'"><span>'+(checked(id)||String(i+1))+'</span><b>'+esc(track.goals[i])+'</b><small>§'+id+'</small></a>').join('')+'</section>'
}
const testLink=k=>covered.includes(k)?'test-'+k:'test'
const stepRow=id=>`<a class="route-row" href="#${id}"><small>${checked(id)}§${id}　${esc(units[id].title)}</small><b>${esc(units[id].question)} →</b></a>`
function routeList(){
 const overview=covered.length?covered.map(k=>{
   const ids=sequence.filter(id=>units[id].k===k)
   const last=state['score-'+k]
   return '<div class="chapter-list"><h2>'+link(k,chapterLabel(k)+' · '+ch[k].t+' →')+'</h2>'+
     '<p>读完 '+ids.filter(id=>checked(id)).length+' / '+ids.length+'　'+link(testLink(k),'章末测试'+(last?' · 上次 '+last:''))+'</p>'+
     ids.map(stepRow).join('')+'</div>'
 }).join('')+(standalone.length?'<h2>专题精读</h2>'+standalone.map(stepRow).join(''):''):sequence.map(stepRow).join('')
 return `<div class="crumb">学习路线　/　${esc(m.title)}</div><h1>${full?esc(routeTitle):units[start].title}</h1>
 <p>${full?esc(routeIntro):'本书先展开一个核心专题。其余章节仍保留原书导读、知识图谱与练习。'}</p>
 <p>已学 ${nDone()} / ${sequence.length}　·　${state.score==null?'还未提交综合测试':'上次综合测试 '+state.score+(state.total?' / '+state.total:'（旧版题组）')}</p>
 ${coverage()}
 ${tracks.map(t=>pathMenu(t)).join('')}
 <div class="bar">${decks.map(d=>link(deckAnchor(d),d.name+' · '+d.count+' 张闪卡自测 →')).join('')}</div>
 ${overview}
 <a class="jump" href="#test">开始综合测试 →</a><h2>全书目录</h2>${chapters.map(a=>`<a class="route-row" href="#chapter-${a.id}">${a.id}　${esc(a.t)} · ${covered.includes(a.id)?'精读':'导读'}</a>`).join('')}`
}
function topicGraph(id){
 const u=units[id],links=u.links.length?u.links:c[id].l.map(x=>[x,c[x].t])
 const nodes=links.map(([key,reason],j)=>({key,reason,y:40+62*j}))
 const h=nodes.length*62+18
 const node=(key,x,y,main)=>{
   const title=deep(key)?units[key].title:c[key].t
   const words=key+' '+title
   const width=t=>Array.from(t).reduce((n,c)=>n+(/[ -~]/.test(c)?.68:1),0)
   const wide=width(words)>12
   let lines=[words]
   if(wide){
     const split=[...words].map((_,i)=>i).filter(i=>i>key.length&&!/[A-Za-z0-9]$/.test(words[i-1])&&!/^[，、。？·]/.test(words[i]))
       .sort((i,j)=>Math.abs(width(words.slice(0,i))-width(words)/2)-Math.abs(width(words.slice(0,j))-width(words)/2))[0]
     if(split)lines=[words.slice(0,split),words.slice(split)]
   }
   const size=Math.min(16,171/Math.max(...lines.map(width)))
   const rows=lines.map((s,i)=>`<text x="${x}" y="${y+5+(2*i+1-lines.length)*9}" text-anchor="middle" fill="${main?'#fff':'#163e3a'}" font-size="${size}">${esc(s)}</text>`).join('')
   return `<a href="#${main?'':'map-'}${key}" aria-label="${esc(words)}"><rect x="${x-93}" y="${y-22}" width="186" height="44" rx="9" fill="${main?'#00695b':'#e2efe9'}"/>${rows}</a>`
 }
 return `<div class="crumb">知识图谱 · ${esc(ch[u.k].t)}</div><h1>§${id}　${u.title}</h1>
 <svg viewBox="0 0 460 ${h}" aria-label="关联知识点">${nodes.map(n=>`<line x1="100" y1="${h/2}" x2="360" y2="${n.y}" stroke="#9dbcb0" stroke-width="2"/>`).join('')}${node(id,100,h/2,true)}${nodes.map(n=>node(n.key,360,n.y,false)).join('')}</svg>
 <p>${u.question}</p>${u.intro}${jump(id,'阅读全文')}<h2>沿关联问题继续</h2>${links.map(([k,r])=>`<a class="route-row" href="#${k}"><b>§${k}　${esc(r)} · ${kind(k)}</b>${esc(deep(k)?units[k].question:c[k].q)}</a>`).join('')}${c[id]?'<h2>原概念卡关联</h2>'+tags(c[id].l):''}`
}
function testPage(k){
 const items=k?tests.filter(t=>units[t[4]].k===k):tests
 const label=k?chapterLabel(k)+'测试':full?'综合测试':'随堂测试'
 V.innerHTML='<div class="crumb">'+esc(m.title)+'</div><h1>'+label+'</h1><form id="assessment">'+items.map(([question,choices],i)=>
 '<fieldset><legend>'+(i+1)+'. '+esc(question)+'</legend>'+choices.map((s,j)=>`<label><input required type="radio" name="q${i}" value="${j}"> ${esc(s)}</label>`).join('')+'<div class="feedback"></div></fieldset>').join('')+'<button class="primary">提交并核对</button> <span role="status" id="score"></span></form>'
 const form=$('#assessment')
 form.onsubmit=e=>{
   e.preventDefault()
   let n=0
   items.forEach(([,choices,correct,why,id],i)=>{
     const ok=+form.elements['q'+i].value===correct
     n+=Number(ok)
     const message=form.querySelectorAll('.feedback')[i]
     message.className='feedback '+(ok?'yes':'no')
     message.innerHTML='<b>'+(ok?'正确':'再想想')+'</b>　'+esc(why)+' '+link(id,'复习 §'+id)
   })
   const result=n+' / '+items.length
   if(k)state['score-'+k]=result
   else{state.score=n;state.total=items.length}
   save();$('#score').textContent=result
 }
}
const norm=s=>s.toLowerCase().replace(/[§\s$\\{}]/g,'')
function excerpt(html,q){
 const tmp=document.createElement('div')
 tmp.innerHTML=html
 tmp.querySelectorAll('.katex-mathml,details').forEach(e=>e.remove())
 const line=tmp.textContent.replace(/\s+/g,' ').trim()
 const at=Math.max(0,line.toLowerCase().indexOf(q)-18)
 return (at?'…':'')+line.slice(at,at+85)+(at+85<line.length?'…':'')
}
function search(q){
 const exact=byId.get(q.toUpperCase())
 if(exact){
   const id=exact.id
   return '<small>节号精确匹配</small>'+row(exact)+(deep(id)?stepRow(id):'')+
   idx.filter(x=>x.id.startsWith(id+'.')).map(row).join('')
 }
 const rows=[]
 for(const u of Object.values(units)){
   const part=u.parts.find(p=>norm(p.label+p.text).includes(q))
   const hit=norm(u.id+u.title+u.question+u.plain+byId.get(u.id).t).includes(q)
   if(extras[u.id]&&norm(extras[u.id].join('')).includes(q))rows.push('<a class="route-row" href="#'+u.id+'"><small>补讲 §'+u.id+'</small><b>'+esc(extras[u.id][0])+'</b></a>')
   if(!hit&&!part)continue
   const to=hit?u.id:u.id+'/'+part.anchor
   rows.push(`<a class="route-row" href="#${to}"><small>精读 §${u.id}　${esc(hit?u.title:part.label)}</small><b>${esc(u.question)}</b><span>${esc(excerpt(hit?u.intro:part.html,q))}</span></a>`)
 }
 const hits=cards.filter(x=>norm(x.t+x.en+x.i+x.a+x.w+x.q).includes(q))
 const sections=idx.filter(x=>!deep(x.id)&&norm(x.id+x.t+(extras[x.id]||[]).join('')).includes(q))
 const tools=(reviewed?.items||[]).filter(r=>norm(r.slice(2).join('')).includes(q))
 const guides=g.map((a,i)=>norm(JSON.stringify(a)).includes(q)?guide(a,i):'').join('')
 return rows.join('')+tools.map(([id,k,t])=>`<p><a href="../../checks/${id}.html">交互复算 · ${esc(t)} →</a></p>`).join('')+`<small>${hits.length} 张概念卡 · ${sections.length} 个导读目录匹配</small>${tags(hits.map(x=>x.i))}${sections.map(row).join('')}${guides}`
}
function downloads(){
 return `<h1>下载与原书定位</h1><p>${esc(m.original)}<br>${esc(m.authors)}　·　${esc(m.pub)}</p>
 <button data-pdf>关联本机 PDF</button><p>本版共 ${m.pages} 页。选择自己的文件后，正文的 PDF 页码可以直接打开。文件留在当前页面。</p>
 <h2>带走本书笔记</h2><p>本书提供${edition}，包含${full?scope+'精读路线'+(standalone.length?'，另有 '+standalone.map(i=>'§'+i).join('、')+' 专题':''):'专题精读《'+units[start].title+'》'}。Anki 与 TSV 二选一。</p>
 <div class="bar">${[['notes.zip','Obsidian 笔记'],['skill.zip','AI Skill'],['cards.apkg','Anki 牌组'],['cards.tsv','TSV 闪卡'],...(sequence.some(k=>units[k].code)?[['codes.zip','三语言算例']]:[])].map(([f,t])=>`<a class="pill" download href="${f}">${t} ↓</a>`).join('')}</div>
 ${decks.map(deck=>'<h2>'+esc(deck.name)+' · '+deck.count+' 张增补卡</h2><a href="#'+deckAnchor(deck)+'">在网页上逐张练习 →</a><p>与原牌组分开。每个编号对应一张卡，可从卡背回到正文。</p><div class="bar"><a download class="pill" href="'+deck.prefix+'.apkg">Anki 增补包 ↓</a><a download class="pill" href="'+deck.prefix+'.tsv">TSV 增补卡 ↓</a></div>').join('')}
 <p>Skill 解压后按需调用 <code>$${m.skill}</code>。</p><p><a href="../../sources/">返回来源目录 →</a></p>`
}
function draw(){
 const [hash,part]=location.hash.slice(1).split('/'),[type,id]=hash.split('-')
 const mode=nav.some(([h])=>h===type)?type:'chapters'
 const current=!hash||hash==='chapters'?start:type==='chapter'&&covered.includes(id)?id:hash
 const u=deep(current)?units[current]:null
 const parent=(u?.k||byId.get(hash)?.k||c[hash]?.k||extras[hash]&&hash.split('.')[0]||ch[id]?.id||units[id]?.k||c[id]?.k||units[start].k)
 const mapKey=id||lastSection
 $('nav').innerHTML=nav.map(([h,t])=>`<a class="${h===mode?'on':''}" href="#${h==='chapters'?lastSection:h==='map'?'map-'+(u?.id||c[hash]?.i||lastSection):h}">${t}</a>`).join('')
 const q=norm(Q.value)
 if(q){($('#search').open?$('#results'):V).innerHTML=search(q);return}
 activeUnit=u?.id||null
 if(u){
   lastSection=current
   $('nav a').href='#'+current
   V.innerHTML=lesson(current)
   if(u.fig)readingFigures.draw($('#demo'),u.fig,cache[current])
   $('#done').onclick=()=>{
     const key='done-'+current
     state[key]=!state[key];save()
     $('#done').textContent=state[key]?'✓ 已学完 · 撤销':'标记已学完'
     lessonMenu(parent,current,mode)
   }
   $('#unfold').onclick=e=>{
     const blocks=V.querySelectorAll('details:not(.mobile-list details):not(.check details)')
     const open=[...blocks].some(d=>!d.open)
     blocks.forEach(d=>d.open=open)
     e.target.textContent=open?'收起细节':'展开全文'
   }
 }else if(Object.hasOwn(extras,hash))V.innerHTML=supplement(hash)
 else if(Object.hasOwn(c,hash))V.innerHTML=card(c[hash])
 else if(mode==='map')V.innerHTML=deep(mapKey)?topicGraph(mapKey):graph(Object.hasOwn(c,mapKey)?c[mapKey]:cards[0])
 else if(mode==='route')V.innerHTML=routeList()
 else if(mode==='guides')V.innerHTML='<h1>实操手册</h1>'+g.map(guide).join('')
 else if(mode==='quiz')quiz(decks.find(d=>deckAnchor(d)===hash))
 else if(mode==='downloads')V.innerHTML=downloads()
 else if(type==='test')testPage(covered.includes(id)?id:null)
 else if(type==='chapter'&&Object.hasOwn(ch,id))V.innerHTML=chapter(ch[id])
 else if(byId.has(hash))V.innerHTML=Object.hasOwn(ch,hash)?chapter(ch[hash]):reference(byId.get(hash))
 else V.innerHTML=routeList()
 // Typeset only the visible page, including folded steps so bookmarks and print work.
 if(typeof katex!=='undefined')for(const el of V.querySelectorAll('[data-tex]')){
   katex.render(el.textContent,el,{displayMode:el.dataset.tex==='block',trust:false,strict:'error',throwOnError:false})
 }
 lessonMenu(parent,mode==='map'?mapKey:current,mode)
 outline(activeUnit)
 document.title=(u?u.title+' · ':'')+m.title+' · 工程书架'
 if(part)jumpPart(part)
}
function jumpPart(part){
 const target=document.getElementById(part)
 if(!target||!V.contains(target))return
 for(let p=target;p&&p!==V;p=p.parentElement)if(p.matches('details'))p.open=true
 V.querySelectorAll('.mobile-list details').forEach(d=>d.open=false)
 target.scrollIntoView()
}
function remember(){
 if(!activeUnit)return
 const expanded=[...V.querySelectorAll('details')].map(d=>d.open)
 try{history.replaceState({expanded,y:scrollY,id:activeUnit,hash:location.hash},'')}catch{}
}
function route(){
 Q.value=''
 $('#search').close()
 drawer(false)
 draw()
 const previous=history.state
 if(previous?.id===activeUnit&&previous.hash===location.hash&&Array.isArray(previous.expanded)){
   V.querySelectorAll('details').forEach((d,i)=>d.open=!!previous.expanded[i])
   scrollTo(0,previous.y)
 }else if(!location.hash.includes('/'))scrollTo(0,0)
}
function drawer(show){
 document.body.classList.toggle('drawer',show)
 $('#drawer').setAttribute('aria-expanded',show)
 $('#shade').hidden=!show
}
function searchNow(){
 $('#results').innerHTML=norm(Q.value)?search(norm(Q.value)):'<p>可检索精读正文、补讲、导读、手册与原书节号。</p>'+jump(start)
}
function toggleFocus(){
 const flag=document.body.classList.toggle('focus')
 $('#focus').setAttribute('aria-pressed',flag)
 $('#focus').textContent=flag?'退出专注':'专注阅读'
 drawer(false)
}
$('#edition').textContent=m.title+' · '+m.pub
$('#drawer').onclick=()=>drawer(!document.body.classList.contains('drawer'))
$('#focus').onclick=toggleFocus
$('#shade').onclick=()=>drawer(false)
$('#find').onclick=()=>{$('#search').showModal();searchNow();Q.focus()}
$('#search').onclose=()=>{Q.value=''}
Q.addEventListener('input',searchNow)
V.addEventListener('input',e=>{if(e.target.type==='range')cache[activeUnit]=[...V.querySelectorAll("#demo input")].map(el=>el.value)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')drawer(false)})
document.addEventListener('click',async event=>{
 const a=event.target.closest('a[href^="#"]')
 if(a){
   $('#search').close();Q.value='';drawer(false)
   if(a.hash===location.hash){event.preventDefault();draw();if(!a.hash.includes('/'))scrollTo(0,0)}
   else remember()
 }
 if(event.target.closest('[data-pdf]'))$('#file').click()
 if(event.target.matches('[data-copy]')){
   const button=event.target
   try{await navigator.clipboard.writeText(button.nextElementSibling.textContent);button.textContent='已复制'}
   catch{const range=document.createRange();range.selectNodeContents(button.nextElementSibling);window.getSelection().removeAllRanges();window.getSelection().addRange(range);button.textContent='已选中，请复制'}
 }
})
$('#file').onchange=e=>{
 const f=e.target.files[0];if(!f)return
 if(pdf)URL.revokeObjectURL(pdf)
 pdf=URL.createObjectURL(f)
 $('#storage').textContent='已关联本机 PDF'
 document.querySelectorAll('[data-pdf]').forEach(b=>b.textContent='已关联 · 更换 PDF')
 document.querySelectorAll('main small,main .source p,main .row span').forEach(el=>{
   if(!el.querySelector('a'))el.innerHTML=el.innerHTML.replace(/PDF (\d+)/g,(_,n)=>page(n))
 })
}
let printClosed=[]
addEventListener('beforeprint',()=>{printClosed=[...V.querySelectorAll('details:not([open])')];printClosed.forEach(d=>d.open=true)})
addEventListener('afterprint',()=>printClosed.forEach(d=>d.open=false))
if('scrollRestoration' in history)history.scrollRestoration='manual'
addEventListener('hashchange',route)
draw()
