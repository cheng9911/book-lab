'use strict'
let animation=0
const fmt=x=>Number(x.toPrecision(6)).toString(),colors=['#007466','#c26a20','#405dae']
function plot(title,series,range,mark,integer=false){
 const [begin,end]=range
 const data=series.flatMap(s=>s.data.map(a=>a[1]))
 const low=Math.min(...data,0),high=Math.max(...data,0)||1
 const X=x=>69+417*(x-begin)/(end-begin),Y=y=>104-88*(y-low)/(high-low)
 const axis=(x,y,t,anchor='end')=>`<text x="${x}" y="${y}" fill="#546762" text-anchor="${anchor}">${t}</text>`
 const n=x=>Number(x.toPrecision(4))
 return `<div class="plot"><b>${title}</b><svg viewBox="0 0 501 134" role="img" aria-label="${title}">
 ${[low,(low+high)/2,high].map(v=>`<path d="M69 ${Y(v)}H486" stroke="#dce7e1"/>${axis(63,Y(v)+4,n(v))}`).join('')}
 <path d="M69 ${Y(0)}H486" stroke="#afc9c0"/>
 ${[begin,(begin+end)/2,end].map((v,i)=>axis(X(v),126,n(v),['start','middle','end'][i])).join('')}
 ${series.map(({data,color,dash},i)=>integer?data.map(([x,y])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${colors[0]}"/>`).join(''):`<polyline fill="none" points="${data.map(([x,y])=>X(x).toFixed(2)+','+Y(y).toFixed(2)).join(' ')}" stroke="${color||colors[i]}" stroke-width="2.1" stroke-linejoin="round" ${dash?'stroke-dasharray="5 4"':''}/>`).join('')}
 <line class="cursor" x1="${X(mark)}" x2="${X(mark)}" y1="9" y2="108" stroke="#a74c1c" stroke-width="1.3"/></svg></div>`
}
function experiment(id,L){
 cancelAnimationFrame(animation)
 const lab=document.getElementById('lab'),$=s=>lab.querySelector(s),p=L.lab
 const isS=id==='3.4',isZ=id==='7.4.2'
 const fields=p?[[p.x,p.min,p.max,p.step,p.value]]:isS?
 [['行程 mm',0,500,1,100],['限速 mm/s',5,500,5,200],['限加速度 mm/s²',10,2000,10,500],['限 jerk mm/s³',10,20000,10,5000]]:
 isZ?[['设计频率 Hz',1,40,.1,8],['阻尼比',0,.45,.01,.05],['实际 / 设计频率',.6,1.4,.01,1.1]]:
 [['位移 mm',-300,300,1,100],['时长 s',.1,4,.01,1.2]]
 const presets=isS?{'临界达速':[100,200,500,5000],'原书例 3.13':[10,10,20,30],'极短行程':[5,200,500,5000],'加速度临界':[10,200,500,5000],'短程有平顶':[50,200,500,5000],'低限速':[10,20,500,5000],'长程巡航':[150,200,500,5000]}:isZ?{'无失配':[8,.05,1],'高 10%':[8,.05,1.1],'低 10%':[8,.05,.9]}:{}
 lab.innerHTML=`<div class="fields">${fields.map(([s,l,h,k,v],i)=>`<label>${s}<input aria-label="${s} 数值" type="number" min="${l}" max="${h}" step="${k}" value="${v}" id="v${i}"><input type="range" aria-label="${s}" min="${l}" max="${h}" step="${k}" value="${v}" id="r${i}"></label>`).join('')}</div>
 <div class="toolbar">${Object.keys(presets).map(k=>`<button data-key="${k}">${k}</button>`).join('')}</div>
 <div class="toolbar">${p?'':'<button class="solid" id="play">播放动画</button><button id="pause">暂停</button>'}<button id="reset">重置</button>${p||isZ?'':`<label><input type="checkbox" id="compare">对比${isS?'梯形速度':'三次运动律'}</label>`}</div>
 <div id="stats" class="stats" aria-live="polite"></div><div id="scrub"></div><div id="curves"></div><div id="spectrum"></div>`
 const values=()=>fields.map((_,i)=>Number($('#r'+i).value))
 let duration=0,atTime,progress=.5,active=true
 function halt(){cancelAnimationFrame(animation);if(!p)$('#play').textContent='播放动画'}
 function reset(vals){vals.forEach((v,i)=>{$('#v'+i).value=$('#r'+i).value=v});progress=.5;refresh()}
 function move(s){
  progress=s
  const t=s*duration
  $('#seek').value=s*1000
  $('#data').textContent='t = '+fmt(t)+' s　'+atTime(t)
  lab.querySelectorAll('#curves .cursor').forEach(x=>{x.setAttribute('x1',69+s*417);x.setAttribute('x2',69+s*417)})
 }
 function refresh(){
  halt();active=true
  const v=values()
  if(p){
   const x=v[0],i=Math.round((x-p.min)/p.step)
   $('#stats').innerHTML=`<b>${p.x} = ${x}　→　${p.y} = ${fmt(p.samples[i])}</b>`
   $('#curves').innerHTML=plot(p.y+'　/　横轴为'+p.x,[{data:p.samples.map((y,i)=>[p.min+i*p.step,y])}],[p.min,p.max],x,p.integer)
   return
  }
  const obj=isS?trajectory('s',v):isZ?shape(v):poly(5,v)
  const ref=!isZ&&$('#compare').checked?(isS?trajectory('trap',v):poly(3,v)):null
  duration=obj.T
  let summary='',names=['位置 mm','速度 mm/s','加速度 mm/s²','加加速度 mm/s³']
  if(isS){
   const speed=obj.H[3]>0?'达到限速，有巡航段':Math.abs(obj.vp-v[1])<1e-8?'刚好达到限速，无巡航段':'未达限速，无巡航段'
   const accel=obj.H[1]>1e-10?'达到加速度上限，有恒加速平台':Math.abs(obj.ap-v[2])<1e-8?'刚好触及加速度上限，无恒加速平台':'未达加速度上限，无恒加速平台'
   summary=`<b>总时长 ${fmt(duration)} s　峰速 ${fmt(obj.vp)} mm/s　峰加速度 ${fmt(obj.ap)} mm/s²</b><br>七段时长（s）　${obj.H.map(fmt).join(' / ')}<br>${duration===0?'零行程，维持静止。':speed+'。<br>'+accel+'。'}`
  }else if(isZ){
   const {a,b,d,R,at}=obj
   summary=`<b>残振　ZV ${fmt(100*R)}%　ZVD ${fmt(100*R*R)}%</b><br>延迟 ${fmt(d*1000)} / ${fmt(d*2000)} ms<br>ZV 权重　${[a,b].map(fmt).join(' / ')}<br>ZVD 权重　${[a*a,2*a*b,b*b].map(fmt).join(' / ')}<br>灰虚线为原响应，绿线为 ZV，橙线为 ZVD。`
   $('#spectrum').innerHTML=plot('残振 %　/　实际频率 ÷ 设计频率',[1,2].map(j=>({data:Array.from({length:201},(_,i)=>{const x=.6+.004*i;return [x,100*at(x)**j]})})),[.6,1.4],v[2])
  }else{
   let [D,T]=v;D=Math.abs(D)
   summary=`<b>峰速 ${fmt(1.875*D/T)}　峰加速度 ${fmt(10*D/Math.sqrt(3)/T**2)}　峰 jerk ${fmt(60*D/T**3)}</b>`
  }
  if(ref)summary+=`<br>橙色虚线为${isS?'梯形（耗时 '+fmt(ref.T)+' s，未画切换处的冲激 jerk）':'三次曲线（端点为段内单侧值）'}。`
  $('#stats').innerHTML=summary
  $('#scrub').innerHTML='<label>查看时刻<input id="seek" type="range" min="0" max="1000" step="1"></label><output id="data"></output>'
  $('#seek').oninput=e=>{halt();move(+e.target.value/1000)}
  const grid=Array.from({length:301},(_,i)=>duration*i/300)
  for(const o of [obj,ref])if(o?.H){let t=0;for(const h of o.H){t+=h;if(t>0&&t<=duration)grid.push(t-1e-10,t)}}
  grid.sort((a,b)=>a-b)
  const data=(o,i)=>grid.map(t=>[t,o.state(t)[i]])
  atTime=t=>obj.state(t).map((y,i)=>(isZ?['原','ZV','ZVD']:['q','v','a','j'])[i]+' '+fmt(y)).join('　')
  $('#curves').innerHTML=isZ?plot('单位阶跃响应　/　时间 s',[{data:data(obj,0),color:'#778483',dash:true},{data:data(obj,1),color:colors[0]},{data:data(obj,2),color:colors[1]}],[0,duration],0):
    duration?names.map((s,i)=>plot(s+'　/　时间 s',[{data:data(obj,i)},...((ref&&(!isS||i!==3))?[{data:data(ref,i),dash:true}]:[])],[0,duration],0)).join(''):''
  move(progress)
 }
 fields.forEach(([,l,h,k],i)=>{
  const r=$('#r'+i),n=$('#v'+i)
  r.oninput=()=>{n.value=r.value;refresh()}
  n.oninput=()=>{
   if(n.value===''||!n.validity.valid){active=false;halt();$('#stats').textContent='请输入 '+l+' 至 '+h+' 之间的值，步长 '+k+'。';$('#curves').innerHTML=$('#spectrum').innerHTML=$('#scrub').innerHTML='';return}
   r.value=n.value;refresh()
  }
  n.onchange=()=>{if(!active){n.value=r.value;refresh()}}
 })
 $('#reset').onclick=()=>{if($('#compare'))$('#compare').checked=false;reset(fields.map(t=>t[4]))}
 if($('#compare'))$('#compare').onchange=refresh
 lab.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>reset(presets[b.dataset.key]))
 if(!p){
  $('#pause').onclick=()=>{halt();$('#play').textContent='继续播放'}
  $('#play').onclick=()=>{
   if(!active||duration===0)return
   const from=$('#play').textContent==='继续播放'&&progress<1?progress:0
   halt();let start=performance.now()
   function frame(now){let s=Math.min(1,from+(now-start)/6000);move(s);if(s<1)animation=requestAnimationFrame(frame);else halt()}
   animation=requestAnimationFrame(frame)
  }
 }
 refresh()
}
