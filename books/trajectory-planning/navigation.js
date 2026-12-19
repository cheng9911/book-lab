'use strict'
// Keep reading state on the history entry. No PDF, search or code contents are stored.
let seenURL='',restoring=false
history.scrollRestoration='manual'
function remember(){
 if(restoring||seenURL!==location.href||!current)return
 const d=el('text'),origin=history.state||{}
 const anchor=[...d.querySelectorAll('[data-part],.layer')].reverse().find(x=>x.getClientRects().length&&x.getBoundingClientRect().top<=150)
 const place=anchor?{id:anchor.id,offset:anchor.getBoundingClientRect().top}:null
 const state={...origin,lesson:current,y:scrollY,place,
  open:[...d.querySelectorAll('details')].flatMap((x,i)=>x.open?[i]:[]),
  lab:[...d.querySelectorAll('#lab input[type=range]')].map(x=>[x.id,x.value]),
  compare:el('compare')?.checked,lang:d.querySelector('[data-lang].active')?.dataset.lang}
 history.replaceState(state,'')
}
function restorePage(state){
 const d=el('text')
 d.querySelectorAll('details').forEach((x,i)=>x.open=state.open.includes(i))
 syncLayers()
 if(state.lang)language(state.lang)
 if(el('compare'))el('compare').checked=state.compare
 for(const [id,value] of state.lab){
  const input=el(id)
  if(input){input.value=value;input.dispatchEvent(new Event('input'))}
 }
 const anchor=state.place&&el(state.place.id)
 window.scrollTo(0,anchor?.getClientRects().length?window.scrollY+anchor.getBoundingClientRect().top-state.place.offset:state.y)
}
function showPage(back=false){
 seenURL=location.href
 const state=history.state
 restoring=true
 render(true)
 if(unit?.guide&&state?.from){
  const a=document.createElement('button')
  a.className='return';a.textContent='← 返回 §'+state.from+' 原段落';a.onclick=()=>history.go(-(history.state.depth||1))
  el('text').prepend(a)
 }
 if(back&&state?.lesson===current&&state.open)restorePage(state)
 restoring=false
}
function visit(hash,options={}){
 const [id,pos]=hash.slice(1).split('/')
 remember()
 const same=id===current
 if(hash!==location.hash){
  const state=same?{...history.state,open:null,depth:(history.state?.depth||1)+1}:{route:options.path?'double-s':options.from?history.state?.route:undefined,from:options.from}
  history.pushState(state,'',hash)
 }
 seenURL=location.href
 if(same){
  if(pos===undefined)window.scrollTo(0,0)
  else within(pos)
 }else showPage()
}
function bindReader(){
 el('drawer').onclick=()=>el('chapters').classList.toggle('open')
 el('text').onclick=()=>el('chapters').classList.remove('open')
 el('live').onclick=()=>jump('lab');el('program').onclick=()=>jump('code')
 el('ask').onclick=search;el('get').onclick=downloads;el('close').onclick=hide
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]')
  if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
  e.preventDefault();hide();el('chapters').classList.remove('open')
  visit(a.getAttribute('href'),{path:a.hasAttribute('data-path'),from:a.hasAttribute('data-revisit')?current:undefined})
 })
 addEventListener('popstate',()=>showPage(true))
 addEventListener('hashchange',()=>{if(seenURL!==location.href)showPage(true)})
 // Preserve changes made before a browser Back / Forward action as well.
 let timer
 function queueSave(){clearTimeout(timer);timer=setTimeout(remember,120)}
 for(const type of ['scroll','input','click','toggle'])addEventListener(type,queueSave,true)
 addEventListener('pagehide',remember)
 showPage(true)
}
