// Two paired examples for the start of the double-S route. Coordinates scale with the printed axes.
const fs=require('node:fs'),path=require('node:path')
module.exports=function writeIntro(base){
 for(const ramp of [false,true]){
  const yMax=ramp?500:100, xMax=ramp ? 0.2 : 2
  const x=t=>58+408*t/xMax, y=v=>176-122*v/yMax
  const a=t=>ramp?Math.min(yMax,t*5000):50*t
  const b=t=>ramp?t*2500:25*t*t
  const line=f=>Array.from({length:81},(_,i)=>{
   const t=xMax*i/80
   return x(t).toFixed(2)+','+y(f(t)).toFixed(2)
  }).join(' ')
  const axis=(px,py,text,anchor='middle')=>`<text x="${px}" y="${py}" text-anchor="${anchor}">${text}</text>`
  const mid=xMax/2
  const title=ramp?'同样达到 500 mm/s²，用时 0.1 s 和 0.2 s，前者斜率是后者的两倍。':'同一路径的两种时钟。第 1 秒时匀速方案到 50 mm，持续加速的方案到 25 mm。'
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 224" font-family="system-ui, sans-serif" fill="#173e3c" font-size="16">
<title>${title}</title>
<rect width="512" height="224" rx="12" fill="#f5f9f7"/>
${axis(16,25,ramp?'加速度 mm/s²':'位置 mm','start')}
<path d="M166 20h34" stroke="#007468" stroke-width="3"/>${axis(207,25,ramp?'0.1 s 升满':'匀速','start')}
<path d="M334 20h34" stroke="#ae5011" stroke-width="3" stroke-dasharray="6 3"/>${axis(375,25,ramp?'0.2 s 升满':'逐渐加快','start')}
<path d="M58 54H466 M262 45V176 M58 ${y(yMax/2)}H466" stroke="#a9beb7" fill="none" stroke-dasharray="4 4"/>
<path d="M58 40V176H478" stroke="#72958b" fill="none"/>
${axis(50,59,yMax,'end')}${axis(50,120,yMax/2,'end')}${axis(58,198,'0')}${axis(262,198,mid)}${axis(466,198,xMax)}${axis(478,218,'时间 s','end')}
<polyline fill="none" points="${line(a)}" stroke="#007468" stroke-width="3"/>
<polyline fill="none" points="${line(b)}" stroke="#ae5011" stroke-width="3" stroke-dasharray="7 4"/>
<g fill="#006554"><circle cx="262" cy="${y(a(mid))}" r="5"/>${axis(248,y(a(mid))-8,a(mid),'end')}</g>
<g fill="#a14910"><circle cx="262" cy="${y(b(mid))}" r="5"/>${axis(276,y(b(mid))+18,b(mid),'start')}</g>
</svg>\n`
  fs.writeFileSync(path.join(base,'figures',ramp?'intro-1.6.svg':'intro-1.1.svg'),svg)
 }
}
