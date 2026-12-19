'use strict'
const pathInfo=course.pathway,steps=pathInfo?.steps||[]
const tasks={read:'先看懂',derive:'看推导',try:'动手验证',source:'原书定位'}
const partTitle=p=>p.title.replace(/^\d+ /,'')
function studyRoute(){
 if(!steps.length)return ''
 return `<div class="path-card"><small>入门路线　/　已学 ${steps.filter(s=>completed[s.id]).length} / ${steps.length}</small>
 <h2>${pathInfo.name}</h2><p>沿着同一台滑台的 100 mm 行程，解释为什么轴刚到限速就要刹车。先读每节开头，再独立回答自检题。需要计算时再展开推导。</p>
 <ol>${steps.map(({id})=>`<li><a href="#${id}" data-path><b>§${id}　${units[id].title}${completed[id]?' ✓':''}</b>${units[id].guide.question}</a></li>`).join('')}</ol>
 <a class="pill solid" data-path href="#${steps.find(s=>!completed[s.id])?.id||steps[0].id}">${steps.some(s=>completed[s.id])?'继续学习':'从第一步开始'} →</a></div>`
}
function partFor(doc,pos){
 if(!doc?.parts)return
 return doc.parts.find((p,i)=>p.key===pos||String(p.legacy??i)===String(pos))
}
function address(id,pos){
 const doc=units[id]||chap[id.split('-')[1]]
 const part=partFor(doc,pos)
 return '#'+id+(part?'/'+(part.key??pos):'')
}
function blockLink(k,label){
 return `<a href="${address(current,k)}">${label}</a>`
}
function introPanel(g){
 const prereqs=g.prereqs.map(([id,label,why])=>`<details class="term"><summary>${label}</summary>
 <p>${why}</p><a href="#${id}" data-revisit>查看 §${id} ${units[id].title} →</a><button data-resume>继续本段</button></details>`).join('')
 return `<div id="sec0" class="lead" data-part="intro"><h2>${esc(g.question)}</h2>
 ${content(unit.parts[0]).replace(/^<p><strong>.+?<\/strong><\/p>\s*/,'')}
 ${prereqs?'<div class="prereqs"><small>需要补一下？点开术语</small>'+prereqs+'</div>':''}</div>`
}
function routeNext(g){
 const next=steps[g.index+1]
 return `<div class="next"><small>${pathInfo.name}　/　${g.index+1} / ${steps.length}</small>
 ${next?`<a data-path href="#${next.id}">路线下一步　§${next.id} ${units[next.id].title} →</a><p>${units[next.id].guide.question}</p>`:
 '<a href="#route">回到学习路线 →</a><p>验收时请合上答案，解释 100 mm 为何能达速却不能巡航，再独立判断 120 mm 要巡航多久。</p>'}</div>`
}
function sourceTable(){
 const [,start,file]=refs.sections[current]
 return `<p>${refs.edition}</p><p><b>小节起点</b>　§${current} · 书页 ${start} · ${pdfLink(file)}</p>
 <b>原书论据 · 已逐页核对本版</b><ul>${refs.checkedClaims[current].map(([s,p,why])=>`<li>${why}　书页 ${s} · ${pdfLink(p)}</li>`).join('')}</ul>
 <button onclick="downloads()">关联本机 PDF</button>`
}
function layerArticle(g){
 const byKey=k=>partFor(unit,k)
 const graphic=['3.2','3.4','3.4.3'].includes(current)?`<figure><img src="figures/area-${current}.svg" width="512" height="224" alt="${({'3.2':'两块三角形各 40 mm，0.4 秒时碰到限速','3.4':'加速和减速各 50 mm，中点达到 200 mm/s','3.4.3':'两侧各 2.5 mm，峰速约 31.50 mm/s'})[current]}">
 <figcaption>自编算例　·　${({'3.2':'80 mm 临界行程，理想梯形退化为三角形','3.4':'100 mm 双 S，峰顶没有水平线段','3.4.3':'5 mm 双 S，图中纵轴按实际峰速缩放'})[current]}</figcaption></figure>`:''
 function section(k){
  const part=byKey(k)
  const links=current==='3.4'&&['stages','lab','example','derive'].includes(k)?
   '<div class="links">'+Object.entries({stages:'七段时序表',derive:'四步推导',example:'100 mm 算例',lab:'调参看图'}).filter(([id])=>id!==k).map(([id,label])=>blockLink(id,label)).join('')+'</div>':''
  if(k==='lab'||k==='code')return `<details class="on-demand" id="sec${part.legacy}" data-part="${k}"><summary>${labels[k]}　<small>${k==='lab'?'调节参数，观察曲线':'Python、MATLAB、C++'}</small></summary>${links}${content(part)}</details>`
  return `<section id="sec${part.legacy}" data-part="${k}">${k==='derive'?'<small>本站推导</small>':''}<h2>${labels[k]||partTitle(part)}</h2>${k==='sources'?sourceTable():''}${links}${content(part)}</section>`
 }
 const labels={stages:current==='3.4'?'七段时序表':'物理意义',derive:'逐步推导',lab:'交互实验',example:'数值算例',sources:'原书与本站内容'}
 const links=Object.entries(tasks).map(([layer,title])=>`<div class="task"><b>${title}</b>${pathInfo.layers[layer].map(k=>{
  const p=byKey(k)
  return `<a data-pos="${p.legacy}" href="#${current}/${k}">${({intro:'问题与答案',intuition:'读图与自检'})[k]||labels[k]||partTitle(p)}</a>`
 }).join('')}</div>`).join('')
 const details=['derive','try','source'].map(layer=>`<details class="layer" id="layer-${layer}">
 <summary>${tasks[layer]} <small>${({derive:'符号、计算步骤与适用边界',try:'算例、实验、代码与练习',source:'核对书页、PDF 页与本站补充'})[layer]}</small></summary>
 ${pathInfo.layers[layer].map(section).join('')}</details>`).join('')
 const body=`${introPanel(g)}
 <div class="readby"><b>先看懂</b><button id="all">展开全文</button><button class="mobile" id="mini">本页目录</button></div>
 <div id="sec1" data-part="intuition">${graphic}${content(byKey('intuition'))}
 <div class="self"><strong>就地自检</strong><p>${g.check[0]}</p><details><summary>展开答案</summary><p>${g.check[1]}</p></details></div></div>
 ${details}${routeNext(g)}`
 return {body,links}
}
function syncLayers(){
 const layers=[...document.querySelectorAll('.layer,.on-demand')]
 if(el('all'))el('all').textContent=layers.every(d=>d.open)?'收起全文':'展开全文'
}
function setupReading(){
 const root=el('text')
 root.querySelectorAll('.layer,.on-demand').forEach(d=>d.ontoggle=()=>{
  syncLayers()
  if(!d.open&&(d.id==='layer-try'||d.dataset.part==='lab'))el('pause')?.click()
 })
 el('all').onclick=()=>{
  const open=el('all').textContent==='展开全文'
  root.querySelectorAll('.layer,.on-demand').forEach(d=>d.open=open)
  syncLayers()
 }
 root.querySelectorAll('[data-resume]').forEach(b=>b.onclick=()=>{
  const d=b.closest('details')
  d.open=false;d.querySelector('summary').focus({preventScroll:true})
 })
 el('fold').setAttribute('aria-expanded',!document.body.classList.contains('focused'))
 el('fold').onclick=()=>{
  document.body.classList.toggle('focused')
  el('fold').setAttribute('aria-expanded',!document.body.classList.contains('focused'))
 }
}
let printState
addEventListener('beforeprint',()=>{
 printState=[...document.querySelectorAll('#text details:not([open])')]
 for(const d of printState)d.open=true
})
addEventListener('afterprint',()=>{for(const d of printState||[])d.open=false;printState=null})
