// Produce diagrams for Markdown readers without a JavaScript runtime.
const path=require('path'),fs=require('fs')
const base=path.resolve(__dirname,'../books/trajectory-planning')
const {trajectory,poly,shape}=require(path.join(base,'simulations/labs.js'))
const {lessons}=JSON.parse(fs.readFileSync(path.join(base,'lessons.js'),'utf8').slice('const course = '.length).trim().slice(0,-1))
const gap=158,style='font-family="sans-serif" font-size="13"'
function curve(title,ranges,series,points=false){
 const [xl,xr]=ranges, ys=series.flatMap(k=>k.d.map(r=>r[1]))
 const lo=Math.min(0,...ys),hi=Math.max(0,...ys)||1
 const X=x=>80+500*(x-xl)/(xr-xl),Y=y=>122-88*(y-lo)/(hi-lo)
 const n=v=>Number(v.toPrecision(4))
 let svg=`<text x="12" y="17" fill="#0d6154" font-weight="bold">${title}</text>`
 for(let d of [0,.5,1]){
  let y=lo+(hi-lo)*d,x=xl+(xr-xl)*d
  svg+=`<path d="M80 ${Y(y)}H580" stroke="#d2e1dc"/><text x="73" y="${Y(y)+5}" text-anchor="end">${n(y)}</text><text x="${X(x)}" y="143" text-anchor="middle">${n(x)}</text>`
 }
 for(const a of series){
  if(points)svg+=a.d.map(([x,y])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="#00695c"/>`).join('')
  else svg+=`<polyline stroke="${a.color||'#00695c'}" stroke-width="2.5" fill="none" points="${a.d.map(([x,y])=>X(x).toFixed(2)+','+Y(y).toFixed(2)).join(' ')}"/>`
 }
 return svg
}
fs.mkdirSync(path.join(base,'figures'),{recursive:true})
for(const [id,lesson] of Object.entries(lessons)){
 let charts=[]
 if(lesson.lab){
  const l=lesson.lab
  charts.push(curve(l.y+'　/　'+l.x,[l.min,l.max],[{d:l.samples.map((y,i)=>[l.min+i*l.step,y])}],l.integer))
 }else if(id==='7.4.2'){
  const m=shape([8,.05,1.1])
  charts.push(curve('残振倍率与频率比　·　绿色 ZV，橙色 ZVD',[.6,1.4],[1,2].map(j=>({color:j===1?'#00695c':'#c5681e',d:Array.from({length:161},(_,i)=>[.6+i/200,m.at(.6+i/200)**j])}))))
 }else{
  const o=id==='3.4'?trajectory('s',[100,200,500,5000]):poly(5,[100,1.2])
  for(const [j,t] of ['位置 mm','速度 mm/s','加速度 mm/s²','加加速度 mm/s³'].entries()){
   let times=Array.from({length:121},(_,i)=>o.T*(i/120))
   if(o.H){let u=0;for(const h of o.H){u+=h;times.push(u-1e-8,u)}times.sort((a,b)=>a-b)}
   charts.push(curve(t+'　/　时间 s',[0,o.T],[{d:times.map(t=>[t,o.state(t)[j]])}]))
  }
 }
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 630 ${charts.length*gap}" width="630" height="${charts.length*gap}" ${style} fill="#1d3c3b"><rect width="100%" height="100%" fill="#f5f9f7"/>${charts.map((c,i)=>`<g transform="translate(0 ${i*gap})">${c}</g>`).join('')}</svg>\n`
 fs.writeFileSync(path.join(base,'figures',id+'.svg'),svg)
}

require('./area-figures.cjs')(base)
require('./intro-figures.cjs')(base)
