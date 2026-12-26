// Parameter diagrams. Dimensions in the captions belong to the example, not the drawing.
const readingFigures=(()=>{
 const sea='#00695f',gold='#b3531b',ink='#183e40',muted='#567370',pale='#b6cdc6'
 const {PI,sin,cos,sqrt,exp,abs,hypot,atan2}=Math,rad=PI/180
 const fmt=x=>Number(x.toFixed(3))
 const rect=(x,y,w,h,c='#e0eee9')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="5"/>`
 const line=(a,b,c=sea,w=4,dash='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}"/>`
 const dot=(a,c=sea,r=6,fill='white')=>`<circle cx="${a[0]}" cy="${a[1]}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="3"/>`
 const label=(x,y,t,c=ink,s=16,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${s}" fill="${c}">${t}</text>`
 const path=(pts,col=sea,w=3)=>`<polyline fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" points="${pts.join(' ')}"/>`
 function panel(x,y,w,h,t,c=sea){return rect(x,y,w,h,c===sea?'#e2f1ea':'#fff0e1')+label(x+w/2,y+h/2+6,t,c,17)}
 function arm(x,right){
   const o=[x,170],p=[x+112,58],e=right?[x+112,170]:[x,58]
   return line([x-19,170],[x+151,170],pale,1)+line([x,190],[x,22],pale,1)+line(o,[x+112,58],pale,2,'4 6')+
    line(o,e,sea,10)+line(e,p,gold,10)+dot(o,ink,8)+dot(e,ink,7)+dot(p,gold,6,'#ffcc86')+
    label(x+117,41,'笔尖',gold)+label(e[0]+(right?26:22),e[1]+(right?-9:26),'肘')+label(x+56,206,right?'0°，90°':'90°，−90°')
 }
 // Desktop and compact diagrams share the same viewBox.
 const data={
 tool:{title:'销轴向右 · 改变销长，腕心与肘点一起后移',param:['销长 L',0,60,20,1,' mm'],display:l=>{
   const O=[122,176],P=[264,34],W=[264-1.42*l,34],E=[W[0]-142,34]
   const d=hypot(l,100)
   return [line(O,[269,176],pale,1)+line(O,[122,26],pale,1)+
    path(Array.from({length:41},(_,i)=>[122-142*sin(i/55),176-142*cos(i/55)]),pale,3)+
    line(O,E,ink,3,'4 4')+line(E,W,sea,7)+line(W,P,gold,6)+dot(O,ink)+dot(E,ink)+dot(W)+dot(P,gold,4)+label(E[0],62,'肘')+
    label(W[0]-3,18,l?'腕':'腕与销尖')+(l?label(272,60,'销尖',gold):'')+label(122,202,'基座')+
    panel(308,47,188,46,'需长 '+fmt(d)+' mm',l?gold:sea)+panel(308,103,188,46,'实际 100 mm')+label(399,180,l?'无法装配':'刚好满足'),
    '虚线是所需的第一杆，浅色弧线是肘点可走的圆。'+(l?'差 '+fmt(d-100)+' mm。保持孔心和朝向不变，不能同时接上两根杆。':'肘点位于圆上。还需检查接近路径。')]
 }},
 arm:{title:'同一落点，两种肘形',display:()=>[arm(60,true)+arm(321,false)+line([255,24],[255,207],pale,1,'3 5'),'两图坐标轴平行。绿色是第一杆，橙色是第二杆。虚线只连接基座和目标点。']},
 rigid:{title:'刚体转动 · 边长保持不变',param:['板的转角',0,180,90,1,'°'],display:a=>{
   const p=[152,121],b=[152+72*cos(a*rad),121-72*sin(a*rad)],c=[152-96*sin(a*rad),121-96*cos(a*rad)]
   return [path([p,b,c,p],sea,5)+dot(p)+dot(b)+dot(c,gold)+label(168,141,'A')+label(b[0],b[1]-12,'B')+label(c[0]-17,c[1]+5,'C',gold)+panel(307,42,178,46,'AB = 60 mm')+panel(307,96,178,46,'AC = 80 mm')+panel(307,150,178,46,'BC = 100 mm',gold),'固定 A。转角为 '+a+'°，B 相对 A 的位置为 ('+fmt(60*cos(a*rad))+', '+fmt(60*sin(a*rad))+') mm。']}
 },
 chain:{title:'同一支臂，逐步加约束',param:['装配步骤',0,3,2,1,''],display:j=>{
   const a=[60,162],b=[144,73],c=j>1?b:[169,101],e=j===3?[262,73]:[c[0]+94.4,c[1]+70.8]
   return [line(a,b,sea,10)+line(c,e,gold,10)+dot(a,j?ink:sea,8)+dot(b)+dot(c,gold)+dot(e,gold)+(j?rect(35,172,50,8,muted):'')+panel(305,70,190,74,[6,4,2,1][j]+' 个自由度')+label(252,210,['两根自由杆','第一杆固定在基座铰点','增加肘部铰链','增加同步带约束'][j]),['两根杆各有两个位置坐标和一个朝向。','固定铰钉位置，保留第一杆的转动。','肘部的两点重合，消去两个平移量。','同步带使第二杆保持水平，两个角只需一个独立参数。'][j]]}},
 four:{title:'平行四边形 · 改变摆角',param:['摆角',20,160,60,1,'°'],display:a=>{
   const u=[126*cos(a*rad),-126*sin(a*rad)]
   let p=[157,179],q=[346,179],at=(x,l)=>[x[0]+l*u[0],x[1]+l*u[1]],A=at(p,1),B=at(q,1),M=at(p,.5),N=at(q,.5)
   return [line(p,q,ink,8)+path([p,A,B,q],sea,7)+line(M,N,gold,5)+[p,q,A,B].map(t=>dot(t,ink)).join('')+dot(M,gold)+dot(N,gold)+label(251,210,'固定底边 120 mm')+label(M[0]+94,M[1]-10,'120 mm',gold)+label(A[0],A[1]-14,'A')+label(B[0],B[1]-14,'B'),'摆角 '+a+'°。两侧杆均为 80 mm。橙杆两端始终位于中点，端距 '+fmt(hypot(M[0]-N[0],M[1]-N[1])/1.575)+' mm。']
 }},
 seam:{title:'相同读数，两种边界',param:['起始角',150,179,179,1,'°'],display:a=>{
   const ang=x=>[123+74*cos(x*rad),100-74*sin(x*rad)]
   return [dot([123,100],pale,74,'none')+path(Array.from({length:32},(_,i)=>ang(a+(181-a)*i/31)),gold,8)+dot(ang(a),sea,4)+dot(ang(181),gold,3)+label(123,107,'+'+(181-a)+'°',sea,22)+line([244,100],[480,100],pale,7)+line([245,100],[245+235*(180+a)/360,100],gold,6)+line([244,81],[244,119],ink,4)+line([481,81],[481,119],ink,4)+label(362,80,'−'+(179+a)+'°',gold,22)+label(248,145,'−180°')+label(473,145,'180°')+label(123,210,'整圈等价')+label(360,210,'两端有止挡'),'从 '+a+'° 到 −179°。左图走跨过接缝的短弧，右图只能沿区间反向走。']}},
 roll:{title:'交换前进和转向的次序',param:['左转角',0,180,90,1,'°'],display:a=>{
   const o=[156,165],x=[286,165],y=[156+130*cos(a*rad),165-130*sin(a*rad)]
   return [line(o,x,sea,5)+line(o,y,gold,5)+line(x,y,muted,2,'3 4')+dot(o,ink)+dot(x)+dot(y,gold)+label(150,198,'起点')+panel(317,42,177,44,'先滚动 40 mm')+panel(317,94,177,44,'先转向 '+a+'°',gold)+label(405,171,'相距 '+fmt(80*sin(a*rad/2))+' mm'),'两条路径都滚过 2 rad。绿色终点 (40, 0)，橙色终点 ('+fmt(40*cos(a*rad))+', '+fmt(40*sin(a*rad))+') mm。虚线连接两个终点。']}},
 reach:{title:'两杆各长 100 mm · 沿 x 轴选目标',param:['目标距离',0,240,140,5,' mm'],display:r=>{
   const x=125,y=113,d=.49*r,o=[x,y],p=[x+d,y],h=.49*sqrt(Math.max(0,10000-r*r/4))
   let lines=r<=200&&r>0?[1,-1].map((sg,j)=>path([o,[x+d/2,y+sg*h],p],j?gold:sea,4)).join(''):''
   return [dot(o,pale,98,'#e4f2ea')+line([12,y],[254,y],pale,1)+lines+dot(o,ink)+dot(p,gold,5)+panel(275,51,219,52,r===0?'肩角任意':r===200?'伸直 · 一支解':r>200?'超出外沿':'两种肘形')+label(384,148,'cos q₂ = '+fmt((r*r-20000)/20000)),r===0?'完全折回，不能唯一确定肩角。':r>200?'余弦超过 1，原几何方程没有实解。':'浅色圆盘为位置工作空间。肘角绝对值约 '+fmt(Math.acos((r*r-20000)/20000)/rad)+'°，未加限位和碰撞约束。']}},
 power:{title:'绕固定原点转动 · 外力 10 N',param:['偏心距离',0,400,200,10,' mm'],display:r=>{
   let x=60+r*.52
   return [line([60,154],[x,154],sea,9)+dot([60,154],ink,7)+dot([x,154],gold)+line([x,151],[x,44],gold,4)+path([[x-8,56],[x,44],[x+8,56]],gold)+label(x+24,63,'10 N',gold)+label(63,186,'转轴')+panel(310,48,185,47,fmt(.003*r)+' m/s')+panel(310,106,185,47,fmt(.01*r)+' N·m',gold),'中心速度 × 力 = 转速 × 力矩 = '+fmt(.03*r)+' W。角速度固定为 3 rad/s。']}},
 }
 function plot(xmin,xmax,ymin,ymax,series,units,marker){
   const X=x=>61+419*(x-xmin)/(xmax-xmin),Y=y=>184-150*(y-ymin)/(ymax-ymin)
   let s=''
   for(let j=0;j<=4;j++){
     let x=xmin+(xmax-xmin)*j/4,y=ymin+(ymax-ymin)*j/4
     s+=line([61,Y(y)],[480,Y(y)],pale,1)+label(52,Y(y)+5,fmt(y),muted,13,'end')+label(X(x),204,fmt(x),muted,13)
   }
   s+=label(61,21,units[1],ink,14,'start')+label(480,224,units[0],ink,15,'end')
   for(const [fn,color] of series){
     const pts=Array.from({length:241},(_,i)=>xmin+(xmax-xmin)*i/240).filter(x=>Number.isFinite(fn(x))&&fn(x)>=ymin-1e-8&&fn(x)<=ymax+1e-8).map(x=>[X(x),Y(fn(x))])
     if(pts.length)s+=path(pts,color)
   }
   if(marker!==undefined){s+=line([X(marker),34],[X(marker),184],ink,1,'4 4')
     for(const [fn,color]of series)if(fn(marker)<=ymax&&fn(marker)>=ymin)s+=dot([X(marker),Y(fn(marker))],color,4)}
   return s
 }
 data.sampling={title:'例 9.2 · 将两种相位代回去',param:['时刻',0,8,0,.05,' s'],display:t=>{
   const wave=a=>x=>2/sqrt(3)*exp(-x/2)*cos(sqrt(3)*x/2+a*rad)
   return [plot(0,8,-1,1,[[wave(150),sea],[wave(120),gold]],['时间 / s','位移 / m'],t),'绿色 150° 的位置为 '+fmt(wave(150)(t))+' m，橙色 120° 为 '+fmt(wave(120)(t))+' m。把时刻调到零，检查哪条满足初值 −1 m。']}}
 data.gear={title:'恒定力矩 · 转子与负载惯量匹配',param:['速比 n',1,60,20,1,''],display:n=>{
   const a=x=>x/(.04+.0001*x*x)
   return [plot(0,60,0,280,[[a,sea]],['减速比 n','关节加速度 / (rad/s²)'],n),'初始加速度 '+fmt(a(n))+' rad/s²。关节要达到 10 rad/s 时，电机需 '+n*10+' rad/s，'+(n>30?'超过 300 rad/s 限值。':'未超出 300 rad/s 限值。')+' 图中仅计算恒力矩理想模型。']}}
 data.hidden={title:'输出趋稳时，第二个状态如何变化？',param:['时刻',0,6,5,.1,' s'],display:t=>{
   const x=u=>1-exp(-u),y=u=>.01*exp(u)
   return [plot(0,6,0,4.4,[[x,sea],[y,gold]],['时间 / s','归一化状态'],t),'绿色输出 '+fmt(x(t))+'，橙色隐藏状态 '+fmt(y(t))+'。两条曲线的初值分别为 0 与 0.01。']}}
 data.schur={title:'对角元 4、1 · 改变耦合 b',param:['耦合项 b',-3,3,2,.1,''],display:b=>{
   const f=x=>4+2*b*x+x*x
   return [plot(-4,4,-8,24,[[f,sea],[()=>0,gold]],['第二分量 y','固定 x = 1 的二次型'], -b),'绿色曲线的最小值为 '+fmt(4-b*b)+'，在 y = '+fmt(-b)+' 处取得。橙线为零，'+(abs(b)<2?'矩阵正定。':abs(b)===2?'刚好相切，只是半正定。':'存在负方向，矩阵不定。')+' 纵轴超出部分截去。']}}
 data.cubic={title:'相同初值 · 两个方向相反的三次项',param:['无量纲时间',0,45,10,.5,''],display:t=>{
   const a=x=>.1/sqrt(1+.02*x),b=x=>.1/sqrt(1-.02*x)
   return [plot(0,48,0,.52,[[a,sea],[b,gold]],['时间 t','状态 x'],t),'初值均为 0.1。绿色负三次项给出 '+fmt(a(t))+'，橙色正三次项给出 '+fmt(b(t))+'。正号解只在 t < 50 的正向区间内有效。']}}
 data.delay={title:'过去一秒如何改变未来两秒',param:['时刻',-1,2,1,.05,' s'],display:t=>{
   const a=x=>x<0?1:x<=1?1-x:1-x+(x-1)**2/2,b=x=>x<0?1+x:x<=1?1-x*x/2:1.5-x+(x-1)**3/6
   return [plot(-1,2,-.6,1.4,[[a,sea],[b,gold]],['时间 / s','状态 x'],t),'绿色 A = '+fmt(a(t))+'，橙色 B = '+fmt(b(t))+'。'+(t<0?'这里读的是初始历史。':t<=1?'第一段解读取的是过去一秒的给定历史。':'第二段解以第一段的曲线作为延迟输入。')]}}
 function draw(node,name,old){
  const item=data[name],p=item.param
  node.innerHTML='<figcaption>'+item.title+'</figcaption><svg viewBox="0 0 510 232" role="img" aria-label="'+item.title+'"></svg>'+(p?'<label>'+p[0]+'<output></output><input type="range" min="'+p[1]+'" max="'+p[2]+'" step="'+p[4]+'" value="'+(old??p[3])+'"></label>':'')+'<div class="result" aria-live="polite"></div>'
  const input=node.querySelector('input')
  function refresh(){
   const [svg,caption]=item.display(Number(input?.value))
   node.querySelector('svg').innerHTML=svg
   if(input)node.querySelector('output').textContent=input.value+p[5]
   node.querySelector('.result').textContent=caption
  }
  if(input)input.addEventListener('input',refresh)
  refresh()
 }
 return {draw,data}
})()
