'use strict'
const {chapters:chap,lessons:units,refs,route}=course
const el=id=>document.getElementById(id),ids=Object.keys(units),allCh=Object.keys(chap)
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='booklab.trajectory.course.v2'
let completed={},pdf='',current,chapter,unit,observe,saveOK=true
try{completed=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{saveOK=false}
function save(){try{localStorage.setItem(key,JSON.stringify(completed))}catch{saveOK=false}}
const chapterLabel=k=>/^\d+$/.test(k)?'第 '+k+' 章':'附录 '+k
const totals=()=>ids.filter(i=>completed[i]).length
const chip=i=>`<a class="pill" href="#${i}">${i} ${units[i].title}</a>`
const pdfLink=p=>pdf?`<a href="${pdf}#page=${p}" target="_blank" rel="noopener">PDF ${p} ↗</a>`:'PDF '+p
function toc(){
 let left=el('chapters'),scroll=left.scrollTop
 left.innerHTML=`<small>BOOK LAB　/　01</small><h3>自动机械与机器人<br>轨迹规划</h3>
 <button onclick="search()">⌕　搜索教材与公式</button>
 <div class="group">学习进度　${totals()} / ${ids.length} 节</div><progress value="${totals()}" max="${ids.length}"></progress>
 ${steps.length?'<a class="begin" href="#route">从零理解双 S · 5 步 →</a>':''}
 <a href="#route">学习路线与章节测试 →</a><a href="../../checks/corner.html">§8.11 转角过渡复算 →</a>${saveOK?'':'<small>仅本页暂存进度</small>'}<hr>`+
 allCh.map(k=>`<details ${k===chapter?'open':''}><summary>${k}　${chap[k].title}</summary>
 <a class="${k===chapter&&!unit?'chosen':''}" href="#ch-${k}">本章导读与全部小节</a>
 ${chap[k].lessons.map(i=>`<a class="${current===i?'chosen':''}" href="#${i}">${completed[i]?'✓ ':''}${i}　${units[i].title}</a>`).join('')}
 <a href="#test-${k}">${completed['test-'+k]?'✓ ':''}章节测试</a></details>`).join('')+
 '<hr><small>Biagiotti & Melchiorri<br>Springer · 2008</small>'
 left.scrollTop=scroll
 const row=left.querySelector('.chosen')
 if(row&&(row.offsetTop-left.scrollTop>left.clientHeight-100||row.offsetTop<left.scrollTop))left.scrollTop=Math.max(0,row.offsetTop-220)
}
function hide(){el('panel').close()}
function panel(html){el('body').innerHTML=html;el('panel').showModal();el('panel').scrollTop=0}
function downloads(){
 panel(`<h2>学习资料</h2><p>全书 9 章与 4 个附录，含 69 个知识点和 148 个编号小节。</p>
 <div class="toolbar">${[['notes.zip','完整笔记'],['skill.zip','AI Skill'],['codes.zip','三语言代码'],['cards.apkg','Anki'],['cards.tsv','TSV']].map(([f,t])=>`<a class="pill" download href="${f}">${t} ↓</a>`).join('')}</div>
 <p>笔记解压后可在 Obsidian 打开。闪卡任选一种导入，教材阅读进度与闪卡掌握记录独立保存。</p><hr>
 <p>选择 513 页原书，可从各节定位原文。文件仅在本页使用，不上传。</p><input id="file" type="file" accept="application/pdf"><p class="sub">${refs.edition}</p><a href="https://github.com/cheng9911/book-lab/tree/main/books/trajectory-planning">查看教材源码 ↗</a>`)
 el('file').onchange=e=>{let f=e.target.files[0];if(!f)return;if(pdf)URL.revokeObjectURL(pdf);pdf=URL.createObjectURL(f);hide();remember();showPage(true)}
}
function search(){
 panel(`<h2>检索问答</h2><input type="search" id="query" placeholder="例如 短行程为什么达不到限速" aria-label="检索教材">
 <div class="toolbar">${['五次峰速','短行程','ZVD','恒定进给','7.4.2'].map(t=>`<button data-term="${t}">${t}</button>`).join('')}</div>
 <small>仅检索这本书的课程、算例与练习。下方显示教材原段落及来源，未调用外部模型。</small><div id="matches"></div>`)
 const clean=s=>s.toLowerCase().replace(/\s+/g,'')
 const list=[]
 for(const [id,v] of Object.entries(units)){
  const c=bookData.c[id]
  v.parts.forEach((x,j)=>{
   const type=x.key||legacyType(j)
   if(type==='sources')return
   const text=readable(x.html)
   if(text)list.push([id,j,id+' '+v.title+' '+c.en+' '+x.title,text,id])
   if(type==='exercise')list.push([id,j,v.exercise[0],v.exercise[0],id])
   if(type==='intuition'&&v.guide)list.push([id,j,v.guide.check[0],v.guide.check[0],id])
  })
 }
 for(const [k,v] of Object.entries(chap))v.parts.slice(1).forEach((x,j)=>{
  let i=x.title.split(' ')[0];if(!units[i])list.push(['ch-'+k,j+1,x.title+' '+refs.sections[i][0],x.text.split('>')[0],i])
 })
 function find(){
  const q=clean(el('query').value.trim().replace(/[？?]/g,''))
  if(!q){el('matches').innerHTML='';return}
  const words=q.match(/[a-z]+|[0-9]+(?:\.[0-9]+)*|[\u4e00-\u9fa5]+/g)||[]
  const parts=[...new Set(words.flatMap(t=>/^[\u4e00-\u9fa5]{3,}$/.test(t)?[...t].slice(1).map((_,i)=>t.slice(i,i+2)):[t]))]
  const scored=list.map(([id,j,t,b,sec])=>{
   let a=clean(t),txt=clean(b)
   let score=(a.includes(q)?45:0)+(txt.includes(q)?25:0)+(sec===q?45:0)+parts.reduce((s,w)=>s+(a.includes(w)?6:0)+(txt.includes(w)?4:0),0)
   return {id,j,t,b,sec,score}
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score)
  let seen=new Set()
  el('matches').innerHTML=scored.filter(x=>{if(seen.has(x.sec))return false;seen.add(x.sec);return true}).slice(0,10).map(x=>{
   let v=units[x.id],ref=refs.sections[x.sec]
   return `<article><a href="${address(x.id,x.j)}">${esc(v?x.sec+' '+v.title+' · '+v.parts[x.j].title:x.t)} →</a><p>${esc(excerpt(x.b,q))}</p><small>原书 §${x.sec} 起始页　书页 ${ref[1]} · PDF ${ref[2]}</small></article>`
  }).join('')||'<p>没有找到相关段落。请试用术语、英文名或节号。</p>'
 }
 el('query').oninput=find;el('query').focus()
 el('body').querySelectorAll('[data-term]').forEach(x=>x.onclick=()=>{el('query').value=x.dataset.term;find()})
}
function codeBox(){
 const names={python:'Python',matlab:'MATLAB',cpp:'C++'}
 return `<p class="sub">${unit.lab?'复算本节图中默认点。代码只演示图中的标量关系。':'本节算法的独立实现。示例输入见代码。'}</p>
 <div class="toolbar">${Object.entries(names).map(([k,v])=>`<button data-lang="${k}">${v}</button>`).join('')}<button id="copy">复制代码</button><a download id="fileCode">下载文件 ↓</a></div><pre><code id="src"></code></pre>`
}
let codeURL
function language(lang){
 for(const b of document.querySelectorAll('[data-lang]'))b.classList.toggle('active',b.dataset.lang===lang)
 if(codeURL)URL.revokeObjectURL(codeURL)
 codeURL=URL.createObjectURL(new Blob([unit.code[lang]],{type:'text/plain;charset=utf-8'}))
 el('src').textContent=unit.code[lang]
 el('fileCode').download=unit.paths[lang].split('/').pop()
 el('fileCode').href=codeURL
 el('copy').textContent='复制代码'
}
function content(part){
 if(part.html.includes('<p>{{'))return part.html.replace(/<p>(\{\{\w+\}\})<\/p>/g,(_,html)=>content({html}))
 if(part.html==='{{lab}}')return '<div id="lab"></div>'
 if(part.html==='{{code}}')return codeBox()
 if(part.html==='{{exercise}}')return `<p>${esc(unit.exercise[0])}</p><details class="review"><summary>展开解题过程</summary>${esc(unit.exercise[1])}</details>`
 return pdf?part.html.replace(/PDF (\d+)(?![\d–])/g,(_,p)=>pdfLink(p)):part.html
}
const legacyType=j=>({6:'lab',9:'code',13:'exercise',14:'sources'})[j]
function readable(html){
 const template=document.createElement('template')
 template.innerHTML=html
 for(const node of template.content.querySelectorAll('.katex')){
  const math=node.querySelector('annotation')?.textContent||''
  node.replaceWith(' '+math.replace(/\\(qquad|quad|left|right|begin|end|,)/g,' ').replace(/\\(frac|tfrac)\{([^{}]+)\}\{([^{}]+)\}/g,'($2)/($3)').replace(/\\sqrt/g,'√').replace(/\\(approx|times|ge|le)/g,(_,k)=>({approx:'≈',times:'×',ge:'≥',le:'≤'})[k]).replace(/[\\{}]/g,'')+' ')
 }
 return template.content.textContent.replace(/\{\{\w+\}\}/g,'').replace(/\s+/g,' ').trim()
}
function excerpt(text,q){
 const start=Math.max(0,text.toLowerCase().indexOf(q)-58)
 return (start?'…':'')+text.slice(start,start+176)+(start+176<text.length?'…':'')
}
function within(pos){
 const doc=unit||chap[chapter]
 const p=partFor(doc,pos)
 if(!p)return
 const target=el('sec'+doc.parts.indexOf(p))
 if(!target)return
 const layer=target.closest('.layer')
 if(layer)layer.open=true
 if(target.matches('details'))target.open=true
 syncLayers()
 target.scrollIntoView({block:'start'})
}
function jump(type){
 const h=unit?current:chapter?chap[chapter].lessons[0]:'3.4'
 const i=units[h].parts.findIndex((p,j)=>(p.key||legacyType(j))===type)
 if(i!==-1)visit(address(h,i))
}
function routePage(){
 el('text').innerHTML=`<div class="crumb">轨迹规划　/　学习管理</div><h1>从单轴到空间路径</h1>
 ${studyRoute()}<p><a href="../../checks/corner.html">§8.11 交互复算 · 速度连续，过弯时加速度为何突变？ →</a></p><h2>全书主线 · 九节</h2><p>先按下列九个问题走完主线，再从每章目录回到其他推导。每一节可单独标记，章节测试按提交结果记录。</p>
 <div class="toolbar">${route.map(chip).join('')}</div>${allCh.map(k=>`<section><h2><a href="#ch-${k}">${chapterLabel(k)}　${chap[k].title}</a></h2>
 <p>${bookData.ch[k].q}</p><small>已学 ${chap[k].lessons.filter(i=>completed[i]).length} / ${chap[k].lessons.length}</small>
 <div class="toolbar">${chap[k].lessons.map(chip).join('')}</div><a href="#test-${k}">${completed['test-'+k]?'✓ 已通过，重新测试':'开始章节测试'} →</a></section>`).join('')}`
 el('outline').innerHTML=`<h3>章节测试</h3>${allCh.map(k=>`<a href="#test-${k}">${completed['test-'+k]?'✓ ':''}${chap[k].title}</a>`).join('')}`
}
function testPage(k){
 const [q,y,why]=chap[k].test
 el('text').innerHTML=`<a href="#ch-${k}">← ${chap[k].title}</a><h1>${chapterLabel(k)} · 章节测试</h1>
 <p>${esc(q)}</p><form id="test"><input aria-label="答案" type="number" required step="any" placeholder="输入数值"><button class="solid">提交答案</button></form>
 <div id="verdict" role="status"></div><h3>本章练习与答案</h3>${chap[k].lessons.map(i=>`<details class="review"><summary>${i}　${esc(units[i].exercise[0])}</summary><p>${esc(units[i].exercise[1])}</p><a href="#${i}">回看推导 →</a></details>`).join('')}`
 el('test').onsubmit=e=>{
  e.preventDefault()
  let ok=Math.abs(el('test').elements[0].valueAsNumber-Number(y))<1e-7
  if(ok){completed['test-'+k]=true;save();toc()}
  el('verdict').innerHTML=`<div class="result"><b>${ok?'回答正确':'再核算一次'}</b>　${esc(why)} <a href="#route">学习路线</a></div>`
 }
 el('outline').innerHTML='<h3>相关小节</h3>'+chap[k].lessons.map(i=>chip(i)).join('')
}
function render(scroll=true){
 cancelAnimationFrame(animation);observe?.disconnect()
 el('chapters').classList.remove('open')
 let [h,pos]=location.hash.slice(1).split('/')
 if(['lab','search','quiz','guide','map'].includes(h)){location.replace('atlas.html#'+h);return}
 if(!Object.hasOwn(units,h)&&!/^((ch|test)-[1-9A-D]|route)$/.test(h)){
  if(Object.hasOwn(refs.sections,h)){let k=h.split('.')[0];pos=chap[k].parts.findIndex(p=>p.title.startsWith(h+' '));h='ch-'+k}
  else h='3.4'
 }
 current=h;unit=units[h];chapter=unit?unit.chapter:h.split('-')[1]
 document.body.classList.toggle('guided',!!unit?.guide)
 toc()
 el('atlas').href='atlas.html#'+(unit?h:chap[chapter]?.lessons[0]||'3.4')
 el('reading').href=unit?'#'+h:'#1.1'
 if(scroll)window.scrollTo(0,0)
 if(h==='route'){document.title='学习路线 · 轨迹规划';return routePage()}
 if(h.startsWith('test-')){document.title='章节测试 · '+chap[chapter].title;return testPage(chapter)}
 let doc=unit||chap[chapter],section=refs.sections[h],ch=chap[chapter],k=chapter
 let title=unit?doc.title:ch.title
 document.title=title+' · 轨迹规划 · 工程书架'
 const related=unit?[...new Set([...unit.related,...ids.filter(i=>units[i].related.includes(h))])]:ch.lessons
 const index=ids.indexOf(h)
 const guided=unit?.guide&&layerArticle(unit.guide)
 const article=guided?.body||doc.parts.map((x,i)=>{
  let t=x.title.split(' '),num=unit||i?t.shift():''
  return `<section id="sec${i}"><h2><span class="num">${num}</span>${esc(t.join(' '))}</h2>${content(x)}</section>`
 }).join('')
 const source=unit?`原书 §${h}　·　书页 ${section[1]}　·　${pdfLink(section[2])}${refs.evidence[h][1]!==section[2]?'　·　详见 '+pdfLink(refs.evidence[h][1]):''}`:'按书中顺序　·　'+(doc.parts.length-1)+' 个编号小节'
 el('text').innerHTML=`<div class="crumb"><a href="#route">学习路线</a> / <a href="#ch-${k}">${chapterLabel(k)}　${ch.title}</a> ${unit?' / '+h:''}</div>
 <h1>${esc(title)}</h1>${current==="8.11"?'<a href="../../checks/corner.html">比较四次与五次 Bézier 转角过渡 →</a>':""}${guided?'<div class="stepline"><a href="#route">从零理解双 S　·　第 '+(unit.guide.index+1)+' / '+steps.length+' 步</a></div>':`<div class="sub">${source}　<button class="mobile" id="mini">本页目录</button></div>
 <div class="jump">${unit?'<b>本节实验</b>'+[['lab','调参看图'],['code','查看代码'],['exercise','练习']].map(([key,title])=>blockLink(doc.parts.findIndex((_,i)=>legacyType(i)===key),title+' ↘')).join(''):'<b>进入本章教程</b>'+ch.lessons.map(chip).join('')}</div>`}
 ${article}<footer><h3>${unit?'关联知识':'本章教程'}</h3><div class="toolbar">${related.map(chip).join('')}</div>
 <div class="toolbar">${unit?'<button class="solid" id="finish">'+(completed[h]?'已学完 · 撤销':'标记学完')+'</button>':''}<a class="pill" href="#test-${k}">章节测试</a><button onclick="downloads()">下载资料</button></div>
 ${guided?'<h3>按原书顺序阅读</h3>':''}
 ${unit&&index>0?'<a href="#'+ids[index-1]+'">← 上一节　'+units[ids[index-1]].title+'</a>':''}
 ${unit&&index+1<ids.length?'<a href="#'+ids[index+1]+'">下一节　'+units[ids[index+1]].title+' →</a>':''}</footer>`
 const menu=guided?.links||doc.parts.map((x,i)=>`<a data-pos="${i}" href="#${h}/${i}">${esc(x.title)}</a>`).join('')
 el('outline').innerHTML=`${guided?'<button id="fold" aria-expanded="true" aria-label="切换本页目录"><span>收起目录 →</span><b>目录</b></button>':''}<h3>本页目录</h3>${menu}<hr><h3>${unit?'关联知识':'本章教程'}</h3>${related.map(i=>`<a href="#${i}">${i}　${units[i].title}</a>`).join('')}<hr><div class="sub">${source}</div><button onclick="downloads()">关联本机 PDF</button>`
 el('mini').onclick=()=>panel('<h2>本页目录</h2>'+menu.replaceAll('</a>','</a><br>'))
 if(guided)setupReading()
 if(unit){
  experiment(h,unit);language('python')
  for(const b of document.querySelectorAll('[data-lang]'))b.onclick=()=>language(b.dataset.lang)
  el('copy').onclick=async()=>{try{await navigator.clipboard.writeText(el('src').textContent);el('copy').textContent='已复制'}catch{el('copy').textContent='请手动选取代码'}}
  el('finish').onclick=()=>{completed[h]=!completed[h];save();toc();el('finish').textContent=completed[h]?'已学完 · 撤销':'标记学完'}
 }
 observe=new IntersectionObserver(entries=>{
  for(let r of entries)if(r.isIntersecting)for(let a of el('outline').querySelectorAll('a[data-pos]'))a.classList.toggle('chosen',r.target.id==='sec'+a.dataset.pos)
 },{rootMargin:'-12% 0px -65%'})
 el('text').querySelectorAll('section,[data-part]').forEach(t=>observe.observe(t))
 if(scroll&&pos!==undefined)within(pos)
}
bindReader()
