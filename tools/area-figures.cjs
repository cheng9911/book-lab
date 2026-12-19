// Static speed diagrams. Keep the two axes in physical units.
const fs=require('node:fs'),path=require('node:path')
module.exports=function areas(base){
 const {trajectory}=require(path.join(base,'simulations/labs.js'))
 for(const [id,mode,D] of [['3.2','trap',80],['3.4','s',100],['3.4.3','s',5]]){
  const o=trajectory(mode,[D,200,500,5000])
  const f=x=>Number(x.toPrecision(4))
  const curve=(a,b)=>Array.from({length:101},(_,i)=>{
   const t=a+(b-a)*i/100
   return (58+408*t).toFixed(2)+','+(176-130*o.state(t*o.T)[1]/o.vp).toFixed(2)
  }).join(' ')
  const left=curve(0,.5),right=curve(.5,1)
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 224" font-family="system-ui, sans-serif" fill="#173e3c" font-size="16" text-anchor="middle">
 <title>速度随时间变化。加速和减速各走 ${D/2} mm，在 ${f(o.T/2)} s 达到峰速，没有匀速区间。</title>
 <rect width="512" height="224" rx="12" fill="#f5f9f7"/>
 <text x="16" y="25" text-anchor="start" font-size="14">速度 mm/s</text>
 <path d="M58 46H466M262 46V176" fill="none" stroke="#93aea9" stroke-dasharray="4 4"/>
 <polygon points="58,176 ${left} 262,176" fill="#c1e8dc"/>
 <polygon points="262,176 ${right} 466,176" fill="#ffe0b5"/>
 <path d="M58 36V176H480" fill="none" stroke="#76928c"/>
 <polyline points="${left}" fill="none" stroke="#007468" stroke-width="3"/>
 <polyline points="${right}" fill="none" stroke="#b25614" stroke-width="3"/>
 <circle cx="262" cy="46" r="5" fill="#123e3b"/>
 <text x="262" y="28" font-weight="600">${D===5?'未达限速':'刚好达速'} · ${f(o.vp)} mm/s</text>
 <g font-size="15"><text x="45" y="51" text-anchor="end">${f(o.vp)}</text><text x="58" y="198">0</text><text x="262" y="198">${f(o.T/2)}</text><text x="466" y="198">${f(o.T)}</text><text x="449" y="219">时间 s</text></g>
 <g font-weight="600"><text x="198" y="125">加速</text><text x="198" y="151">${D/2} mm</text><text x="326" y="125">减速</text><text x="326" y="151">${D/2} mm</text></g>
</svg>\n`
  fs.writeFileSync(path.join(base,'figures/area-'+id+'.svg'),svg)
 }
}
