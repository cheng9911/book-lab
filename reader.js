'use strict'
const {meta:m,ch,c,g}=bookData, $=s=>document.querySelector(s), V=$('#view'), Q=$('#q')
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cards=Object.values(c), chapters=Object.values(ch), key='jcsun-review-'+m.slug
let pdf='', marked={}, cursor=0
try { marked=JSON.parse(localStorage.getItem(key)||'{}')||{} } catch {}
const tags=ids=>'<div class="bar">'+ids.map(x=>`<a class="pill" href="#${x}">${x}　${esc(c[x].t)}</a>`).join('')+'</div>'
const page=n=>pdf?`<a href="${pdf}#page=${n}" target="_blank" rel="noopener">PDF ${n} ↗</a>`:'PDF '+n
const src=v=>`<small>§${v.i}　${esc(v.en)}　·　书页 ${v.b}　·　${page(v.p)}</small>`
const answer=v=>`<p>${esc(v.a)}</p><div class="tip"><b>复核　</b>${esc(v.w)}</div>${src(v)}`
const card=v=>`<article><small>${esc(ch[v.k].t)}　/　${esc(v.t)}</small><h2>${esc(v.q)}</h2>${answer(v)}<h3>关联阅读</h3>${tags(v.l)}<div class="bar"><a href="#map-${v.i}">查看关系图 →</a>　<a href="#chapter-${v.k}">回到本章</a></div></article>`
const nav=[['chapters','章节'],['map','知识图谱'],['guides','实操手册'],['quiz','闪卡自测'],['downloads','下载']]
const idx=chapters.map(a=>Object.entries(a.toc).map(([id,[t,b,p]])=>({id,t,b,p,k:a.id}))).flat()
$('#hero').innerHTML=`<small>${esc(m.field)}　/　${chapters.length} 个章节与附录　·　${cards.length} 张卡片</small><h1>${esc(m.title)}</h1><div>${esc(m.original)}</div><div class="sub">${esc(m.authors)}　·　${esc(m.pub)}　·　PDF ${m.pages} 页</div>`
const reviewed=typeof bookChecks==='undefined'?null:bookChecks[m.slug]
if(reviewed) $('#hero').insertAdjacentHTML('beforeend',`<div class="bar"><a class="pill" href="../../checks/#${m.slug}">交互复算 · ${reviewed.items.length} 个专题 →</a><small>导读版　·　原书核查 ${reviewed.checked} / ${reviewed.total} 项</small></div>`)
const extras=Object.fromEntries(chapters.flatMap(a=>Object.entries(a.supplements||{})))
function supplement(id){
 const [q,body]=extras[id], k=id.split('.')[0], [title,b,p]=ch[k].toc[id]
 return `<article><small>本站补讲 · §${id}　${esc(title)} · 起页 ${b} / ${page(p)}</small><h2>${esc(q)}</h2><p>${esc(body)}</p><a href="#chapter-${k}">回到本章 →</a></article>`
}
function additions(a){
 const refs=(reviewed?.items||[]).filter(r=>r[1]===a.id)
 const more=refs.map(([id,k,q,ref,tip])=>`<article><small>交互复算 · ${esc(ref)}</small><h2><a href="../../checks/${id}.html">${esc(q)} →</a></h2><p>${esc(tip)}</p></article>`).join('')
 return more+Object.keys(a.supplements||{}).map(supplement).join('')
}
function menu(k){
 return '<aside>'+chapters.map(a=>`<a class="${a.id===k?'active':''}" href="#chapter-${a.id}">${a.id}　${esc(a.t)} <small> / ${a.c.length}</small></a>`).join('')+'</aside>'
}
const row=x=>`<div class="row"><span>书页 ${x.b} · ${page(x.p)}</span><a href="#${c[x.id]||extras[x.id]?x.id:'chapter-'+x.k}">${x.id}　${esc(x.t)}${extras[x.id]?'<br>'+esc(extras[x.id][0]):''}</a></div>`
function chapter(a){
 return `<div class="cols">${menu(a.id)}<div><article><small>${a.id} / ${esc(a.t)}　·　${page(a.toc[a.id][2])}</small><h2>${esc(a.q)}</h2><p>${esc(a.a)}</p>${tags(a.c)}<div class="tip">自查　${esc(a.x)}</div></article><details><summary>本章小节与页码</summary>${idx.filter(x=>x.k===a.id).map(row).join('')}</details>${additions(a)}${a.c.map(i=>`<details><summary>${esc(c[i].t)}　·　${esc(c[i].q)}</summary>${answer(c[i])}${tags(c[i].l)}<a href="#map-${i}">探索关联 →</a></details>`).join('')}</div></div>`
}
function graph(v){
 const nodes=v.l.map((id,i)=>({id,x:200+122*Math.sin(i*2*Math.PI/v.l.length),y:152-112*Math.cos(i*2*Math.PI/v.l.length)}))
 const node=({id,x,y},center=false)=>`<a href="#${center?'':'map-'}${id}"><rect x="${x-65}" y="${y-18}" width="130" height="36" rx="10" fill="${center?'#00695b':'#e2efe9'}"/><text x="${x}" y="${y+4}" font-size="${Math.min(13,117/c[id].t.length)}" fill="${center?'white':'#114b42'}" text-anchor="middle">${esc(c[id].t)}</text></a>`
 return `<div class="cols">${menu(v.k).replaceAll(/#chapter-([0-9A-Z]+)/g,(_,k)=>'#map-'+ch[k].c[0])}<div><div class="box"><small>点击外围概念切换中心。连线表示同章、同一实操或连续阅读。</small><div class="graph"><svg viewBox="0 0 400 305" aria-label="概念关系">${nodes.map(u=>`<line x1="200" y1="152" x2="${u.x}" y2="${u.y}" stroke="#88b6a7"/>`).join('')}${nodes.map(u=>node(u)).join('')}${node({id:v.i,x:200,y:152},true)}</svg></div></div>${card(v)}</div></div>`
}
const guide=(a,i)=>`<article><small>实操　/　0${i+1}</small><h2>${esc(a.t)}</h2>${a.a.map((t,j)=>`<p>${j+1}.　${esc(t)}</p>`).join('')}${tags(a.l)}</article>`
function quiz(){
 let v=cards[cursor], n=cards.filter(x=>marked[x.i]).length
 V.innerHTML=`<article class="quiz"><small>第 ${cursor+1} / ${cards.length} 张　·　已掌握 ${n} 张</small><progress value="${n}" max="${cards.length}"></progress><h2>${esc(v.q)}</h2><button id="flip" class="primary">显示答案</button><div hidden id="back">${answer(v)}<div class="bar"><button id="again">再练一次</button><button id="ok" class="primary">已掌握</button></div></div><div class="bar"><button id="next">下一张 →</button><button id="weak">跳到未掌握</button></div></article>`
 $('#flip').onclick=()=>{$('#back').hidden=false;$('#flip').hidden=true}
 const advance=(grade,weak=false)=>{
  if(grade!==null)marked[v.i]=grade
  try{localStorage.setItem(key,JSON.stringify(marked))}catch{$('#hint').textContent='无法写入浏览器存储，本次进度仅在此页有效。'}
  for(let i=0;i<cards.length;i++){cursor=(cursor+1)%cards.length;if(!weak||!marked[cards[cursor].i])break}
  quiz()
 }
 $('#next').onclick=()=>advance(null);$('#weak').onclick=()=>advance(null,true)
 $('#ok').onclick=()=>advance(true);$('#again').onclick=()=>advance(false)
}
function draw(){
 const hash=location.hash.slice(1),[type,id]=hash.split('-'),v=c[hash],a=ch[id]||chapters[0]
 const mode=nav.some(([h])=>h===type)?type:'chapters'
 $('nav').innerHTML=nav.map(([h,t])=>`<a class="${h===mode?'on':''}" href="#${h}">${t}</a>`).join('')
 const norm=s=>s.toLowerCase().replace(/\s/g,'')
 const q=norm(Q.value).replace(/^§/,'')
 if(q){
  let hits=cards.filter(x=>[x.t,x.en,x.i,x.a,x.w,x.q].some(y=>norm(y).includes(q)))
  const sections=idx.filter(x=>norm(x.id+x.t+(extras[x.id]||[]).join('')).includes(q))
  const tools=(reviewed?.items||[]).filter(r=>norm(r.slice(2).join('')).includes(q))
  V.innerHTML=`<div class="box">${tools.map(([id,k,t])=>`<p><a href="../../checks/${id}.html">交互复算 · ${esc(t)} →</a></p>`).join('')}${hits.length} 张概念卡 · ${sections.length} 个目录匹配${tags(hits.map(x=>x.i))}${sections.map(row).join('')}</div>`+g.map((a,i)=>norm(JSON.stringify(a)).includes(q)?guide(a,i):'').join('')
 }else if(Object.hasOwn(extras,hash))V.innerHTML=supplement(hash)
 else if(Object.hasOwn(c,hash))V.innerHTML=card(v)
 else if(mode==='map')V.innerHTML=graph(Object.hasOwn(c,id)?c[id]:cards[0])
 else if(mode==='guides')V.innerHTML=g.map(guide).join('')
 else if(mode==='quiz')quiz()
 else if(mode==='downloads')V.innerHTML=`<article><h2>带走这本书的笔记</h2><p>${esc(m.summary)}</p><div class="bar">${[['skill.zip','AI Skill'],['notes.zip','Obsidian 笔记'],['cards.apkg','Anki 牌组'],['cards.tsv','TSV 闪卡']].map(([f,t])=>`<a class="pill" download href="${f}">${t} ↓</a>`).join('')}</div><p>闪卡任选一种导入。Skill 解压后按需调用 <code>$${m.skill}</code>。</p></article>`
 else V.innerHTML=chapter(Object.hasOwn(ch,id)?a:chapters[0])
 const active=$('aside .active')
 if(active)active.parentElement.scrollTop=active.offsetTop-active.parentElement.offsetTop
}
function route(){Q.value='';draw();if(scrollY>$('#hero').offsetHeight)$('nav').scrollIntoView()}
addEventListener('hashchange',route)
document.addEventListener('click',event=>{let a=event.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash)route()})
Q.addEventListener('input',draw)
$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;if(pdf)URL.revokeObjectURL(pdf);pdf=URL.createObjectURL(f);$('#hint').textContent='已在本机关联「'+f.name+'」。点击 PDF 页码打开。请核对版本与总页数。';draw()}
draw()
