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
 // Chapter 3. Draw in the plane with +y up. All calculations use radians.
 const ray=(o,v,col=sea)=>{
   const [x,y]=o,[dx,dy]=v,r=hypot(dx,dy)
   if(r<.5)return dot(o,col,3)
   const a=x+dx,b=y+dy,f=Math.min(.48,10/r),u=f*dx,w=f*dy
   return line(o,[a,b],col,4)+path([[a-u+w*.45,b-w-u*.45],[a,b],[a-u-w*.45,b-w+u*.45]],col,3)
 }
 const plane=(x=124,y=112)=>line([x-98,y],[x+98,y],pale,1.5)+line([x,y-90],[x,y+90],pale,1.5)+label(x+107,y+6,'x',muted)+label(x,y-96,'y',muted)
 const polar=(x,y,r,t)=>[x+r*cos(t),y-r*sin(t)]
 const vector=(x,y)=>'('+fmt(x)+', '+fmt(y)+')'
 const readout=(a,b,c)=>panel(252,40,246,45,a)+panel(252,95,246,45,b,gold)+label(375,177,c,ink,16)
 data.tableSpeed={title:'俯视转台 · 读出不同半径处的速度',param:['取样点的 x 坐标',-100,250,200,5,' mm'],display:r=>{
   const x=170+1.13*r, v=.003*r
   return [line([36,132],[473,132],pale,3)+line([170,132],[396,132],sea,8)+dot([170,132],ink,7)+dot([396,132],sea,6)+
    ray([x,132],[0,-v*135],gold)+dot([x,132],gold,5)+label(170,159,'轴心')+label(396,159,'夹具')+
    label(255,218,'沿 y 的分量  '+fmt(v)+' m/s',gold,20),'标记处速度 = 3 rad/s × '+fmt(r/1000)+' m。'+(r===0?'这里是转轴，线速度为零。':r<0?'轴另一侧的切向速度指向负 y。':'橙色箭头沿正 y，长度与速度成正比。')]}
 }
 data.offset={title:'工具原点在 (200, 100) mm · 旋转本地偏移',param:['转台角度',-180,180,90,5,'°'],display:a=>{
   const t=a*rad,p=polar(124,112,76,t),x=200+40*cos(t),y=100+40*sin(t)
   return [plane()+dot([124,112],pale,76,'none')+line([124,112],[200,112],gold,3,'4 6')+
     line([124,112],p,sea,5)+dot([124,112],ink)+dot([200,112],gold)+dot(p,sea)+
     readout('针尖 '+vector(x,y),'漏转 (240, 100)','两点相距 '+fmt(80*abs(sin(t/2)))+' mm'),
     '绿色点跟随工具旋转，橙色点只加平移。转角为零时两者重合，这一姿态查不出漏乘旋转矩阵的错误。']}
 }
 data.exposure={title:'照片相同，下一帧可能不同',param:['角速度',-3,3,1,.1,' rad/s'],display:w=>{
   const t=PI/2+w*.25,p=polar(124,112,78,t)
   return [plane()+ray([124,112],[0,-78])+ray([124,112],[p[0]-124,p[1]-112],gold)+dot([124,112],ink,4)+
     readout('此刻 90°','0.25 s 后 '+fmt(t/rad)+'°','匀速转动'),
     '以相同的朝向开始。经过 0.25 秒，角度改变 '+fmt(.25*w)+' rad。'+(w<0?'顺时针转。':w===0?'朝向保持不变。':'逆时针转。')]}
 }
 data.spinAxes={title:'同时比较转箭头和转坐标轴',param:['绕 z 的正转角',-180,180,90,5,'°'],display:a=>{
   const c=cos(a*rad),s=sin(a*rad)
   const pair=(x,d,t,color)=>plane(x,108)+ray([x,108],[76*c,-d*76*s],color)+label(x,222,t,color)
   return [pair(124,1,'箭头转 · 轴不动',sea)+pair(382,-1,'箭头不动 · 换基',gold),
    '初始箭头沿正 x。主动旋转给出 '+vector(c,s)+'。将同一支固定箭头写入转过的坐标系得到 '+vector(c,-s)+'。两图分别按各自的坐标读数绘制。']}
 }
 data.gyro={title:'同一角速度，换成工具轴读数',param:['工具安装角',-180,180,90,5,'°'],display:a=>{
   const c=cos(a*rad),s=sin(a*rad)
   return [plane()+ray([124,112],[80,0])+ray([124,112],[60*c,-60*s],gold)+ray([124,112],[-60*s,-60*c],ink)+
    label(124+78*c,118-78*s,'Xb',gold)+label(124-78*s,118-78*c,'Yb',ink)+readout('世界 (1, 0, 0)','本地 x = '+fmt(c),'本地 y = '+fmt(-s)+' rad/s'),
    '绿色箭头是世界正 x 方向的角速度，大小 1 rad/s。把它投影到两根工具轴，得到 ('+fmt(c)+', '+fmt(-s)+', 0) rad/s，模长不变。']}
 }
 data.rotLog={title:'绕正 z 转动 · 从矩阵恢复主转角',param:['实际转角',0,360,180,1,'°'],display:a=>{
   const t=a*rad,c=cos(t),s=sin(t)
   return [plane()+dot([124,112],pale,76,'none')+ray([124,112],[76*c,-76*s])+dot([124,112],ink,4)+
    readout('迹 = '+fmt(1+2*c),'主转角 '+Math.min(a,360-a)+'°','2 sin θ = '+fmt(2*s)),
    a===180?'半圈时迹为 −1，R − Rᵀ 全零。用 R + I 的非零列恢复轴，正负两向等价。':a===360||a===0?'单位旋转。主值取零，端点无法区分没转和整圈。':a>180?'主值用负 z 轴配合较小正角。若要恢复累计圈数，还需转动记录。':'主值取正 z 轴，角度位于零和半圈之间。']}
 }
 data.shift={title:'同一个 10 mm 位移，分别左乘和右乘',param:['工具绕 z 的朝向',-180,180,90,5,'°'],display:a=>{
   const c=cos(a*rad),s=sin(a*rad)
   return [plane()+ray([124,112],[80,0])+ray([124,112],[80*c,-80*s],gold)+dot([124,112],ink,4)+
    readout('左乘 (10, 0)','右乘 '+vector(10*c,10*s),'世界位移 / mm'),
    '起点相同。左乘沿世界 x 轴，右乘沿工具 x 轴。两种做法的终点相距 '+fmt(20*abs(sin(a*rad/2)))+' mm。']}
 }
 data.tangent={title:'同一转台 · 速度如何随取点改变',param:['转轴角速度',-5,5,3,.1,' rad/s'],display:w=>{
   const o=[67,110],c=[214,110]
   return [line(o,c,sea,7)+ray(c,[0,-w*16],gold)+dot(o,ink)+dot(c,sea)+label(69,140,'轴心')+
     label(140,92,'0.2 m')+readout('轴心 0 m/s','夹具 '+fmt(.2*w)+' m/s','沿世界 y 的速度'),
     '取工具与世界轴平行的瞬间。空间线速度为零，工具原点沿 y 的速度为 '+fmt(.2*w)+' m/s。把角速度改为负值，观察切向速度反向。']}
 }
 data.lift={title:'转台加上升降轴 · 观察螺距',param:['沿 z 的速度',-12,12,9,1,' mm/s'],display:v=>{
   const h=v/3
   const pts=Array.from({length:145},(_,i)=>{const t=i*PI/36;return [123+89*cos(t),113+19*sin(t)-(t-2*PI)*h*2.7]})
   return [line([123,18],[123,208],pale,2,'5 4')+path(pts)+dot(pts[0],ink)+dot(pts.at(-1),gold)+
     readout('螺距 '+fmt(h)+' mm/rad','每圈 '+fmt(2*PI*h)+' mm','固定角速度 3 rad/s'),
     '示意两个整圈，轴向已放大。竖直方向累计位移 '+fmt(4*PI*h)+' mm。横向速度不改变螺距。'+(v===0?'此时是纯转动。':'')]}
 }
 data.screw={title:'绕平行于 z 的偏心轴 · 观察原点的路径',param:['转角',0,360,90,5,'°'],display:a=>{
   const t=a*rad,x=.2*(1-cos(t)),y=-.2*sin(t),p=[124-80*cos(t),112+80*sin(t)]
   return [dot([124,112],pale,80,'none')+path(Array.from({length:91},(_,i)=>[124-80*cos(t*i/90),112+80*sin(t*i/90)]))+
     line([124,112],p,gold,3)+dot([44,112],ink)+dot([124,112],gold)+dot(p)+label(124,217,'俯视 · 橙点为轴')+
     readout('x = '+fmt(x)+' m','y = '+fmt(y)+' m','z = '+fmt(.01*t*1000)+' mm'),
     '轴线经过 (0.2, 0, 0) m，螺距 0.01 m/rad。前两项是偏心转动带来的平移，z 是沿轴进给。转满一圈后只有轴向位移保留。']}
 }
 data.wrench={title:'换取矩点 · 总功率为什么没变？',param:['取矩点距转轴',0,300,100,5,' mm'],display:a=>{
   const v=.003*a,m=2-.01*a,tr=10*v,rot=3*m
   const bars=(y,title,z,col)=>label(7,y+5,title,ink,16,'start')+
    rect(Math.min(217,217+25*z),y-11,abs(25*z),22,col)+label(502,y+5,fmt(z)+' W',col,17,'end')
   return [line([132,19],[442,19],pale,2)+line([217,28],[217,155],ink,1)+
    bars(49,'平动  f · v',tr,sea)+bars(93,'转动  m · ω',rot,gold)+bars(137,'总功率',tr+rot,ink)+
    line([55,184],[455,184],pale,4)+dot([55,184],ink,5)+dot([55+400*2/3,184],sea,5)+dot([55+400*a/300,184],gold,7)+
    label(55,213,'转轴')+label(324,213,'施力点'),
    '橙圈处，沿 y 的速度为 '+fmt(v)+' m/s，z 向力矩为 '+fmt(m)+' N·m。'+(a>200?'取点越过作用线，转动贡献为负。':'两项相加始终为 6 W。')]}
 }
 data.orbit={title:'世界系增量放在哪一侧？',param:['绕世界 z 轴的转角',0,360,90,5,'°'],display:a=>{
   const t=a*rad,c=cos(t),s=sin(t),p=polar(124,112,68,t)
   return [plane()+dot([124,112],pale,68,'none')+line([124,112],p,sea,3)+
    ray([192,112],[22*c,-22*s],gold)+dot([192,112],gold)+ray(p,[22*c,-22*s])+dot(p)+
    readout('左乘 '+vector(.2*c,.2*s),'右乘 (0.2, 0)','两中心坐标 / m'),
    '初始夹具中心在世界 x 轴上。施加同样的纯转动，绿色中心绕世界原点运动，橙色中心固定。以 3 rad/s 转过该角度需 '+fmt(t/3)+' s。']}
 }
 data.halfAngle={title:'同一个旋转，三种参数读数',param:['绕 z 的转角',0,180,90,1,'°'],display:a=>{
   const t=a*rad
   return [plane()+ray([124,112],[72*cos(t),-72*sin(t)])+ray([124,112],[55*cos(t/2),-55*sin(t/2)],gold)+
    readout('θ = '+fmt(t)+' rad','cos(θ/2) = '+fmt(cos(t/2)),a===180?'半角正切无定义':'tan(θ/2) = '+fmt(Math.tan(t/2))),
    '绿箭头为转角，橙箭头为半角。四元数标量部分使用半角余弦。'+(a===180?'半圈时半角余弦为零，不能再做除法。':'参数数值不同仍可描述同一姿态。')]}
 }
 // Forward kinematics in millimetres. The returned angles are relative joint angles.
 const posePanel=(q1,q2,L=100)=>{
   const a=q1*rad,b=(q1+q2)*rad
   const elbow=[100*cos(a),100*sin(a)]
   const p=[elbow[0]+L*cos(b),elbow[1]+L*sin(b)]
   const o=[120,115],screen=v=>[o[0]+v[0]*.47,o[1]-v[1]*.47],e=screen(elbow),end=screen(p)
   const svg=line([14,115],[226,115],pale,1)+line([120,10],[120,220],pale,1)+
     dot(o,pale,94,'none')+line(o,e,sea,8)+line(e,end,gold,8)+
     dot(o,ink,7)+dot(e,ink,6)+dot(end,gold,5)+ray(end,[15*cos(b),-15*sin(b)],ink)
   return {svg,elbow,p,e,end,a,b}
 }
 data.pencil={title:'两杆各长 100 mm · 转动肩和肘，观察工具方向',param:['肩角',-150,150,30,1,'°'],second:['相对肘角',-150,150,60,1,'°'],
 presets:[['零位',0,0],['肘在右',0,90],['肘在上',90,-90],['30° 与 60°',30,60]],
 display:(q1,q2=60)=>{
   const {svg,p,elbow}=posePanel(q1,q2)
   return [svg+readout('x = '+fmt(p[0])+' mm','y = '+fmt(p[1])+' mm','工具角 '+(q1+q2)+'°'),
   '肘点 '+vector(...elbow)+' mm，工具点 '+vector(...p)+' mm。小箭头沿工具 x 轴。切换“肘在右”和“肘在上”，比较相同落点下的不同方向。']}}
 data.axesPoint={title:'只动肘 · 转轴是否放对了位置？',param:['肘关节角度',-150,150,90,1,'°'],display:q=>{
   const {svg,p,e,end}=posePanel(0,q),wrong=polar(120,115,94,q*rad)
   return [dot(e,pale,47,'none')+svg+line(end,wrong,muted,2,'4 4')+dot(wrong,ink,5)+
   readout('正确 '+vector(...p),'漏项 '+vector(200*cos(q*rad),200*sin(q*rad)),'位置 / mm'),
   '橙点绕肘转，空心深色点错误地绕肩转。偏差为 '+fmt(200*abs(sin(q*rad/2)))+' mm。关节角为零时，错误轴也能通过位置检查。']}}
 data.fkOrder={title:'同一终点 · 比较左乘和右乘的中间位姿',param:['计算步骤',0,2,1,1,''],display:i=>{
   const a=posePanel(i===2?30:0,i?60:0),b=posePanel(i?30:0,i===2?60:0)
   return ['<g transform="translate(22,-5) scale(.88)">'+a.svg+'</g><g transform="translate(277,-5) scale(.88)">'+b.svg+'</g>'+
    label(126,217,'空间轴 · '+['零位','先转肘','再转肩'][i])+label(381,217,'本体轴 · '+['零位','先转肩','再转肘'][i]),
    '左图工具点 '+vector(...a.p)+' mm，右图 '+vector(...b.p)+' mm。'+(i===1?'两边在循环的第一步处理不同关节。中间图表示部分乘积，并非指定的运动轨迹。':i===0?'两种形式从同一个 M 开始。':'最终位置和朝向必须同时吻合。')]}}
 data.toolOffset={title:'固定工具偏移 · 为什么不能停在肘关节？',param:['肘到工具的距离',0,100,100,5,' mm'],display:L=>{
   const {svg,p,e}=posePanel(30,60,L)
   return [svg+dot([e[0],e[1]-47],sea,5,'none')+readout('工具 '+vector(...p),'距目标 '+(100-L)+' mm','本例 q = (30°, 60°)'),
    '长度单位为 mm。'+(L===0?'工具停在肘点，等于省略固定连接。':L===50?'工具错误地停在前臂中点，恰好是均匀前臂质心。':L===100?'固定偏移等于前臂全长，工具原点在杆端。':'只改变末端变换，两个关节角保持不变。')]}}
 data.height={title:'UR5 两组几何 · 按顺序替换三个尺寸',param:['已替换尺寸数',0,3,3,1,''],display:i=>{
   const pieces=[.159,.25,.3],cols=[sea,gold,ink]
   let x=61,sum=0,s=''
   pieces.forEach((v,j)=>{
    const w=v*540
    s+=rect(x,62,w-2,48,j<i?cols[j]:pale)+label(x+w/2,48,['H₁','L₂','W₂'][j])+label(x+w/2,140,'+'+v,cols[j])
    if(j<i)sum+=v
    x+=w
   })
   return [s+label(254,195,'高度  '+fmt(988+sum)+' mm',ink,22),
    '在例 4.5 的构型上，当前高度差为 '+fmt(sum)+' mm。'+(i===3?'三项合计得到 988.709 mm。':'灰色项仍用整毫米模型。只替换图中尺寸，不改角度和求解顺序。')]}}
 data.fkError={title:'一个错序程序为什么能通过单轴测试？',param:['第二关节角度',-120,120,90,5,'°'],display:q=>{
   const {svg,p,end}=posePanel(90,q),t=q*rad
   const w=[100-100*cos(t)-200*sin(t),-100*sin(t)+200*cos(t)]
   const wrong=[120+.47*w[0],115-.47*w[1]]
   const radius=0.68
   return ['<g transform="translate(120,115) scale('+radius+') translate(-120,-115)">'+svg+line(end,wrong,ink,2,'5 4')+dot(wrong,ink,6)+'</g>'+
    readout('正确 '+vector(...p),'反序 '+vector(...w),'结果 / mm'),
    '肩角固定为 90°。深色空心点先绕肩，再绕零位肘轴，位置误差 '+fmt(hypot(p[0]-w[0],p[1]-w[1]))+' mm。'+(q===0?'此时只有一个非零角，看不出次序错误。':'两种程序的姿态方向相同。')]}}
 const torqueDiagram=(P,a)=>{
   const t=9.81+P+2*a/3
   const arrow=(x,y,h,c)=>h?line([x,y],[x,y+h],c,3)+path([[x-5,y+h-Math.sign(h)*7],[x,y+h],[x+5,y+h-Math.sign(h)*7]],c,3):dot([x,y],c,3)
   return [line([30,103],[252,103],ink,9)+dot([30,103],sea,11)+dot([141,103],sea,6)+dot([252,103],gold,6)+
     arrow(141,111,58,sea)+arrow(252,P<0?94:111,Math.sign(P)*Math.min(60,23+3*abs(P)),gold)+
     label(28,78,'O')+label(141,78,'质心')+label(141,191,'19.62 N',sea)+label(252,P<0?21:191,fmt(abs(P))+' N',gold)+
     label(140,219,'杆长 1 m · 质量 2 kg',muted,15)+
     label(401,26,'关节需求 / N·m',ink,17)+panel(308,40,186,36,'自重　9.81')+
     panel(308,84,186,36,'外载　'+fmt(P),gold)+panel(308,128,186,36,'惯性　'+fmt(a*2/3))+
     label(401,202,'合计　'+fmt(t),ink,21),
    '水平瞬间，驱动力矩 '+fmt(t)+' N·m，'+(abs(t)<1e-7?'无需电机出力。':t>0?'方向逆时针。':'方向顺时针。')+
    (P<0?'环境在向上托。':'环境对杆的竖直力按向下为正。')+'加速度为零时，仍要平衡自重和外载。']
 }
 data.torque={title:'水平单杆 · 哪一项让电机多出力？',param:['杆端下压力',-12,12,3,.5,' N'],second:['角加速度',-6,6,3,.5,' rad/s²'],display:torqueDiagram,
    presets:[['空手静止',0,0],['托住负载',3,0],['向上加速',3,3],['向上托 12 N',-12,0]]}
 data.torqueArm={title:'同一载荷 · 转到竖直时还需要托举吗？',param:['与水平线的夹角',0,180,60,1,'°'],display:q=>{
   const r=q*rad,x=143+112*cos(r),y=158-112*sin(r),t=12.81*cos(r)
   return [line([25,158],[261,158],pale,1)+line([143,158],[x,158],sea,4,'3 5')+line([x,y],[x,158],pale,1)+
    line([143,158],[x,y],ink,8)+dot([143,158],sea)+line([x,y],[x,y+36],gold,3)+path([[x-5,y+29],[x,y+36],[x+5,y+29]],gold)+dot([x,y],gold,5)+
    label(143,220,'橙色箭头为杆端下压力',muted,15)+
    panel(299,36,200,45,'力臂投影 '+fmt(cos(r))+' m')+panel(299,97,200,45,fmt(t)+' N·m',gold)+label(399,179,'静止 · 下压 3 N'),
    '杆重和杆端力都竖直向下，重力臂是杆端力臂的一半。'+(q===90?'两条作用线都通过关节，保持转矩为零。':q>90?'杆端移至关节左侧，保持转矩反号。':'到竖直位置之前，保持转矩为正。')]}
 }
 data.transmit={title:'把肘端的力与力矩移回肩 · 功率怎么分配？',param:['肩到肘的有向距离',-1,1,1,.05,' m'],display:d=>{
   const x=139+105*d, t=3+3*d
   return [line([139,112],[x,112],ink,8)+dot([139,112],sea,8)+dot([x,112],gold,5)+
     line([x,100],[x,55],gold,3)+path([[x-6,62],[x,55],[x+6,62]],gold)+label(x,38,'3 N',gold)+
     label(139,141,'肩')+label(139,185,'肘端力矩 3 N·m')+panel(287,26,211,44,'肩力矩 '+fmt(t)+' N·m')+
     panel(287,86,211,44,'肘线速度 '+fmt(2*d)+' m/s',gold)+panel(287,146,211,44,'两侧 '+fmt(2*t)+' W'),
     '肩角速度 2 rad/s。肩侧 '+fmt(t)+' × 2，肘侧 3 × 2 + 3 × ('+fmt(2*d)+')，两者都为 '+fmt(2*t)+' W。']}
 }
 data.recursion={title:'回传到肩和肘 · 两根杆都水平且静止',param:['末端下压力',0,10,3,.5,' N'],second:['重力比例',0,100,100,5,'%'],display:(p,w=100)=>{
   const f=19.62*w/100,elbow=.5*f+p,shoulder=elbow+f+p+.5*f
   return [line([36,92],[255,92],sea,8)+line([255,92],[474,92],gold,8)+dot([36,92])+dot([255,92])+dot([474,92],gold)+
     label(36,68,'肩')+label(255,68,'肘')+label(468,68,'末端')+label(145,114,'1 m')+label(364,114,'1 m')+
     panel(15,137,221,45,'肩 '+fmt(shoulder)+' N·m')+panel(266,137,221,45,'肘 '+fmt(elbow)+' N·m',gold)+
     label(255,213,'每杆重 '+fmt(f)+' N · 末端下压 '+fmt(p)+' N',muted),
     '肘回传 '+fmt(elbow)+' N·m 和 '+fmt(f+p)+' N。肩还要加上回传力乘 1 m 和第一杆重力矩 '+fmt(.5*f)+' N·m，合计 '+fmt(shoulder)+' N·m。']}
 }
 data.forwardTorque={title:'把力矩变回加速度 · 水平杆此刻向哪边起动？',param:['电机给出的力矩',.81,18.81,12.81,.5,' N·m'],second:['末端下压力',0,6,3,.5,' N'],presets:[['静平衡',12.81,3],['突然卸载',12.81,0],['反查 14.81',14.81,3]],display:(t,p=3)=>{
   const a=1.5*(t-9.81-p)
   return [panel(22,30,210,47,'给定 '+fmt(t)+' N·m')+panel(278,30,210,47,'平衡需 '+fmt(9.81+p)+' N·m',gold)+
     line([42,134],[468,134],pale,2)+line([255,113],[255,155],ink,2)+line([255,134],[255+9*a,134],a<0?gold:sea,10)+
     label(42,171,'顺时针',gold,16,'start')+label(468,171,'逆时针',sea,16,'end')+label(255,202,fmt(a)+' rad/s²',ink,20),
     '净转矩 '+fmt(t-9.81-p)+' N·m 除以 2/3 kg·m²，得到角加速度 '+fmt(a)+' rad/s²。只描述水平位置这一瞬间。']}
 }
 data.gearInertia={title:'提速与减速 · 转子折算到关节有多重？',param:['减速比 N',1,150,50,1,''],display:n=>{
   const J=.0002*n*n
   return [line([45,192],[470,192],ink,2)+path(Array.from({length:151},(_,i)=>[45+2.8*i,192-.0002*i*i*36]),sea)+
     line([45,156],[470,156],gold,2,'6 5')+dot([45+n*2.8,192-J*36])+label(70,145,'负载 1',gold,15,'start')+
     label(46,35,'折算惯量 / (kg·m²)',ink,16,'start')+label(46,64,fmt(J),sea,21,'start')+label(255,218,'减速比 0 至 150',muted,15),
     '转子惯量 0.0002 kg·m²，理想固定轴传动，折到关节为 '+fmt(J)+' kg·m²。'+(J<1?'尚小于':'已超过')+'图中 1 kg·m² 的负载惯量。']}
 }
 const dart=(o,p,c=gold,w=3)=>{
   const a=atan2(p[1]-o[1],p[0]-o[0]),l=Math.min(9,hypot(p[0]-o[0],p[1]-o[1])*.42)
   const wing=s=>[p[0]-l*cos(a+s),p[1]-l*sin(a+s)]
   return l<.3?dot(p,c,3):line(o,p,c,w)+path([wing(.51),p,wing(-.51)],c,w)
 }
 function velocities(b){
    const t=b*rad,x=cos(t),y=sin(t)
    const a=[-y,1+x],c=[-y,x],tr=3+2*x,d=abs(y),hi=sqrt((tr+sqrt(Math.max(0,tr*tr-4*d*d)))/2)
    return {a,c,hi,lo:d/hi,d}
 }
 const graphDisk=(xy,scale,o=[123,113],c=sea)=>path(Array.from({length:121},(_,i)=>{
   const t=2*PI*i/120,[x,y]=xy(cos(t),sin(t))
   return [o[0]+scale*x,o[1]-scale*y]
 }),c,3)
 const axes=(x,y,w,h)=>line([x-w,y],[x+w,y],pale,1.4)+line([x,y-h],[x,y+h],pale,1.4)
 data.speedSum={title:'肩肘速度相加 · 两杆各 1 m，肩角 0°，肘角 90°',param:['肩角速度',-1,1,1,.1,' rad/s'],second:['肘角速度',-1,1,0,.1,' rad/s'],presets:[['只动肩',1,0],['只动肘',0,1],['水平抵消',1,-1]],display:(a,b=0)=>{
    const p=[127,112],e=[127-47*a,112-47*a],f=[e[0]-47*b,e[1]]
    return [axes(127,112,106,92)+dart(p,e,sea)+dart(e,f,gold)+dot(f,ink,4)+label(127,221,'笔尖速度 · x 向右，y 向上',muted,15)+
     readout('肩 '+vector(-a,a),'肘 '+vector(-b,0),'合计 '+vector(-a-b,a)+' m/s'),
     '速度相加得到 '+vector(-a-b,a)+' m/s。圆点是合速度的终点。'+(a===-b?'两根杆的相对转速抵消，工具不自转。':'工具角速度为 '+fmt(a+b)+' rad/s。')]}
 }
 data.velocityPoint={title:'同一根杆 · 速度场取在哪个点？',param:['取点离肩的距离',0,2,1,.05,' m'],display:r=>{
    const p=[25+100*r,157]
    return [line([25,157],[225,157],ink,8)+dart(p,[p[0],157-60*r])+dot([25,157],sea,7)+dot(p,gold,4)+label(27,191,'肩')+
     label(226,191,'端')+readout('空间线分量 0','取点速度 '+fmt(r)+' m/s','绕肩 1 rad/s'),
     '两杆伸直，肩关节以 1 rad/s 逆时针匀转。取点向上的瞬时速度为 '+fmt(r)+' m/s。空间旋量对固定原点取值，不能直接把它的线分量当作杆端速度。']}
 }
 data.wall={title:'给墙的力变方向 · 墙的反作用也换方向',param:['推力方向（从正 x 起）',-180,180,0,5,'°'],display:q=>{
    const x=2*cos(q*rad),y=2*sin(q*rad),o=[45,177],p=[144,78]
    return [line(o,[144,177],sea,9)+line([144,177],p,sea,9)+dot(o)+dot([144,177])+dart(p,[144+29*x,78-29*y])+dot(p,gold,5)+label(46,205,'肩')+
      label(145,205,'肘')+readout('肩 '+fmt(y-x)+' N·m','肘 '+fmt(-x)+' N·m','输出力 '+vector(x,y)+' N'),
     '橙色箭头为给环境的 2 N 点力。两个关节都要承担水平力的力矩，竖直力的作用线通过肘，只对肩增加 '+fmt(y)+' N·m。忽略重力与单向接触限制。']}
 }
 data.elbowRank={title:'从弯肘走到伸直 · 单位关节速度圆映成什么？',param:['相对肘角',0,180,90,1,'°'],presets:[['伸直',0],['直角',90],['折回',180]],display:b=>{
    const {a,c,d}=velocities(b)
    return [axes(123,111,108,100)+graphDisk((u,v)=>[a[0]*u+c[0]*v,a[1]*u+c[1]*v],42,[123,111])+label(123,226,'速度平面 · m/s',muted,15)+readout('肩列 '+vector(...a),'肘列 '+vector(...c),'位置任务秩 '+(d<1e-9?1:2)),
     '肩角固定为零。两列张出的平行四边形面积为 '+fmt(d)+'。'+(d<1e-9?'两列只提供一个方向，椭圆塌为线段。':'位置任务可在一阶近似下沿任意方向微动，速度幅值仍受限。')]}
 }
 data.manip={title:'速度与力的主轴 · 肘角改变形状，肩角只旋转图形',param:['肩角',-180,200,135,5,'°'],second:['肘角',0,180,90,1,'°'],presets:[['①',-10,20],['②',60,60],['③',135,90],['④',190,160]],display:(x,b=90)=>{
    const {a,c,hi,lo,d}=velocities(b),s=sin(x*rad),h=cos(x*rad)
    const rot=(u,v)=>[h*u-s*v,s*u+h*v]
    const vel=graphDisk((u,v)=>rot(a[0]*u+c[0]*v,a[1]*u+c[1]*v),42,[123,104])
    const force=d<.14?'':graphDisk((u,v)=>rot((c[1]*u-a[1]*v)/d,(-c[0]*u+a[0]*v)/d),6,[383,104],gold)
    return [axes(123,104,110,97)+vel+axes(383,104,110,97)+(force||label(383,108,d<1e-9?'无界条带':'长轴超出画幅',gold))+
      label(123,224,'速度 / m·s⁻¹',sea)+label(383,224,'力 / N',gold),
      '两图各用固定比例，分别限制关节速度、力矩的二范数为 1。速度半轴 '+fmt(hi)+' 与 '+fmt(lo)+' m/s。'+(d<1e-9?'失秩时没有有限力椭圆。':'比值 '+fmt(hi/lo)+'，面积除以 π 为 '+fmt(d)+'，力半轴 '+fmt(1/hi)+' 与 '+fmt(1/lo)+' N。')]}
 }
 data.rollWheel={title:'轮心、接触点与固定原点 · 同一瞬间三种速度',param:['滚动时刻',0,3,1,.05,' s'],display:t=>{
    const x=49+52*t, y=112
    return [line([18,y+52],[276,y+52],ink,2)+'<circle cx="'+x+'" cy="'+y+'" r="52" fill="none" stroke="'+sea+'" stroke-width="3"/>'+
     line([x,y],[x-52*sin(t),y+52*cos(t)],pale,3)+dot([x,y])+dart([x,y],[x+51,y])+dot([x,y+52],ink,4)+
     dart([49,164],[49,164-44*t],ink)+label(49,190,'O')+label(145,219,'半径 1 m · 无滑动',muted,15)+panel(283,42,212,43,'原点 '+vector(0,t))+panel(283,98,212,43,'轮心 (1, 0)',gold)+label(390,173,'接触点 (0, 0)'),
     '各速度单位 m/s。固定原点处的速度场为 '+vector(0,t)+'。地面本身没有运动，黑箭头是轮子速度场向原点的延拓。']}
 }
 data.branches={title:'两根 1 m 杆 · 一个夹爪位置可以有几种肘形？',param:['目标 x',0,2.2,1,.05,' m'],second:['目标 y',0,2,1,.05,' m'],presets:[['两支',1,1],['相切',2,0],['折回',0,0],['超出',2.2,0]],display:(x,y=1)=>{
   const r=hypot(x,y),o=[100,154],p=[100+x*62,154-y*62],at=(x,y)=>[o[0]+x*62,o[1]-y*62]
   let svg=axes(...o,80,64)+dot(o,ink)+label(100,229,'目标 '+vector(x,y)+' m'),h='',n=''
   if(r<1e-9){
     svg+=graphDisk((x,y)=>[x,y],62,o)
     h='肩角自由';n='两杆反向折回。所有肩角都能让末端回到原点。'
   }else if(r>2+1e-10){h='不可达';n='目标超过两杆总长。把余弦裁到 1 会给出错误的伸直解。'}
   else{
     const a=atan2(y,x),b=Math.acos(Math.min(1,r/2))
     for(const sign of (b<1e-7?[1]:[-1,1])){
       const e=at(cos(a+sign*b),sin(a+sign*b)),c=sign>0?gold:sea
       svg+=line(o,e,c,5)+line(e,p,c,5)+dot(e,c)
     }
     h=b<1e-7?'一支 · 伸直':'两支 · 肘在两侧'
     n='关节角（度） '+vector((a-b)/rad,2*b/rad)+(b<1e-7?'。':' 与 '+vector((a+b)/rad,-2*b/rad)+'。位置相同，末杆朝向不同。')
   }
   return [svg+dot(p,ink,5)+readout('距肩 '+fmt(r)+' m',h,'未筛关节限位'),n]}
 }
 data.wristTarget={title:'夹爪中心固定 · 腕心如何随工具朝向移动？',param:['工具方向',-180,180,0,5,'°'],display:q=>{
   const t=q*rad,p=[125,110],w=[125-69*cos(t),110+69*sin(t)]
   return [graphDisk((x,y)=>[x,y],69,p,pale)+dart(w,p,sea,5)+dot(w,gold,7)+dot(p,ink,5)+label(125,213,'橙点为腕心')+readout('夹爪 (1, 1) m','腕 '+vector(1-.2*cos(t),1-.2*sin(t)),'工具长 0.2 m'),
     '夹爪位置不动，补偿方向随姿态旋转。腕心为 '+vector(1-.2*cos(t),1-.2*sin(t))+' m。反转 180° 时，两种腕心位置相距 0.4 m。']}
 }
 data.calibrate={title:'杆长标定 · 首次修正消掉了多少误差？',param:['第二杆长度偏差',-20,20,10,1,' mm'],display:mm=>{
    const l=1+mm/1000,a=mm/1000,dx=1000*(cos(a)-1),dy=1000*(a-sin(a)),rem=hypot(dx,dy)
    return [label(123,47,'位置误差 / mm')+rect(19,78,Math.max(.2,10*abs(mm)),27,gold)+label(22,125,'修正前 '+abs(mm),ink,16,'start')+rect(19,141,Math.max(.2,10*rem),25,sea)+label(22,193,'修正后 '+fmt(rem),ink,16,'start')+readout('杆长 '+fmt(l)+' m','肩修正 '+fmt(-a)+' rad','肘修正 '+fmt(a)+' rad'),
     '保持第一杆 1 m，目标 (1, 1) m。更新后重新计算正解，位置残差约 '+fmt(rem)+' mm。两角反向修正，第二杆仍竖直。']}
 }
 data.blindSpot={title:'一阶模型的盲点 · 伸直后向内收 1 m',param:['肩角 a，肘角 −2a',0,90,0,1,'°'],presets:[['伸直',0],['试走一步',10],['到达',60]],display:q=>{
    const a=q*rad,x=2*cos(a),o=[24,151],e=[24+98*cos(a),151-98*sin(a)],p=[24+98*x,151]
    return [line([17,151],[229,151],pale,2)+line(o,e,sea,6)+line(e,p,gold,5)+dot(e)+dot(p,gold)+dot([122,151],ink,9,'none')+
    label(122,181,'目标 x = 1 m')+readout('末端 x = '+fmt(x)+' m','斜率 '+fmt(-2*sin(a)),'残差 '+fmt(abs(1-x))+' m'),
    q===0?'残差 1 m，斜率为零。不能除以零，伪逆给出零步也不能判成功。':abs(x-1)<1e-8?'两个投影各为 0.5 m，残差为零。':'若只走一步局部牛顿更新，肩角增量为 '+fmt((x-1)/(2*sin(a))/rad)+'°。靠近伸直时应检查步长与更新后残差。']}
 }
 data.sharing={title:'只指定向右 0.1 m/s · 谁来承担转速？',param:['肩部权重',1,10,1,1,''],display:w=>{
    const a=-.1/(w+1),b=-.1-a
    return [rect(17,91,-a*2100,41,sea)+rect(17-a*2100,91,-b*2100,41,gold)+label(122,62,'横向速度贡献')+label(122,164,'肩 + 肘 = 0.1 m/s')+readout('肩 '+fmt(a)+' rad/s','肘 '+fmt(b)+' rad/s','竖向 '+fmt(a)+' m/s'),
    '直角姿态下让肩速度平方乘 '+w+'，肘保持单位权重。水平速度等于 0.1 m/s，竖直速度 '+fmt(a)+' m/s。若要求严格水平，肩速须为零。']}
 }
 function triangleScene(angle,offset=0,mirror=false){
    const t=angle*rad,at=(r,i,a=0,dx=0)=>[122+49*(r*cos(a+i*2*PI/3)+dx),114-49*r*sin(a+i*2*PI/3)]
    const base=[0,1,2,0].map(i=>at(2,i)),top=[0,1,2,0].map(i=>at(1,i,t,offset))
    let s=path(base,pale,2)+path(top,sea,4)
    if(mirror)s+=path([0,1,2,0].map(i=>at(1,i,-t)),gold,2)
    const ls=top.slice(0,3).map(([x,y],i)=>{
       s+=line(base[i],top[i],ink,2)+dot(base[i],ink,4)+dot(top[i],sea,4)
       if(mirror)s+=line(base[i],at(1,i,-t),gold,2,'4 5')
       return hypot(x-base[i][0],y-base[i][1])/49
    })
    return {s,ls}
 }
 data.assembly={title:'三腿读数相同 · 改变装配分支',param:['转角大小',0,90,60,1,'°'],display:q=>{
    const {s,ls}=triangleScene(q,0,true)
    return [s+readout('绿色 +'+q+'°','橙色 −'+q+'°','每条腿 '+fmt(ls[0])+' m'),
     '机架与平台的外接圆半径为 2 m 和 1 m。三根腿对应的平方长度都是 '+fmt(ls[0]**2)+' m²。'+(q?'两种朝向给出同一组读数。':'两个镜像分支在这里重合。')]}
 }
 data.tripod={title:'右移台面 · 三个读数怎样分开？',param:['中心 x',-.5,.5,.5,.025,' m'],display:x=>{
    const {s,ls}=triangleScene(60,x)
    return [s+readout('① '+fmt(ls[0])+' m','② '+fmt(ls[1])+' m','③ '+fmt(ls[2])+' m'),
     '台面保持 +60°，中心 y = 0。由最右机架铰点逆时针编号。三腿长度平方为 '+ls.map(l=>fmt(l*l)).join('、')+' m²。']}
 }
 data.platformLift={title:'六腿同长 · 固定偏航 60° 后改变高度',param:['高度',0,2,1,.05,' m'],display:h=>{
   const len=sqrt(3+h*h),v=h/len
   return [line([32,190],[209,190],pale,3)+line([209,190],[209,190-h*79],ink,3)+line([32,190],[209,190-h*79],sea,6)+dot([32,190])+dot([209,190-h*79])+label(122,219,'水平投影 √3 m')+
    readout('腿长 '+fmt(len)+' m','竖向投影比 '+fmt(v),'竖直升速 1 m/s'),
    '等角对称平台，图示一条腿的竖直截面。固定姿态纯升降时，每条腿的伸速为 '+fmt(v)+' m/s。高度为零时腿横置，微小抬升的一阶读数为零。']}
 }
 data.legRate={title:'同样逆时针转动 · 哪个分支的腿会缩短？',param:['平台角',-90,90,60,1,'°'],second:['平台角速度',-.2,.2,.1,.01,' rad/s'],presets:[['正分支',60,.1],['镜像',-60,.1],['对称点',0,.1]],display:(q,w=.1)=>{
    const {s,ls}=triangleScene(q),d=2*sin(q*rad)/ls[0],v=d*w
    return [s+readout('杆长 '+fmt(ls[0])+' m','伸速 '+fmt(v)+' m/s','每腿推力 10 N'),
     '三腿的伸速相同。合转矩 '+fmt(30*d)+' N·m，功率 '+fmt(30*v)+' W。'+(q===0?'此时三个长度都对瞬时偏航不敏感。':'台面中心固定，换分支时伸速方向随之改变。')]}
 }
 data.closure={title:'四杆装配 · 两圆交点与等号边界',param:['中心距 d',0,7,4,.05,' m'],presets:[['内切',2],['两个交点',4],['外切',6],['分离',6.5]],display:d=>{
   const a=[104,113],b=[104+d*21,113],ok=d>=2&&d<=6,touch=d===2||d===6
   const x=ok?(d*d+12)/(2*d):0,y=ok?sqrt(Math.max(0,16-x*x)):0
   const dotB=sign=>dot([104+x*21,113+sign*21*y],ink,5)
   return [graphDisk((x,y)=>[x,y],84,a)+graphDisk((x,y)=>[x,y],42,b,gold)+line(a,b,pale,2)+dot(a,sea,4)+dot(b,gold,4)+(ok?dotB(1)+dotB(-1):'')+
     panel(301,44,196,43,'半径 4 与 2 m')+panel(301,105,196,43,ok?(touch?'相切 · 一解':'相交 · 两解'):'无交点',gold)+label(400,187,'2 ≤ d ≤ 6 可装配'),
     ok?'以大圆中心为原点，交点的轴向投影 '+fmt(x)+' m，法向偏移大小 '+fmt(y)+' m。':d<2?'小圆完全位于大圆内部，圆周没有公共点。':'两圆相离，没有可闭合的装配。']}
 }
 data.syncXY={title:'共用一路进度 · 先到终点的一轴怎样改变笔迹？',param:['时间进度',0,100,60,1,'%'],display:i=>{
    const u=i/100,o=[35,166],p=[35+420*u,166-126*u],w=[35+420*u,166-126*Math.min(2*u,1)]
    return [line(o,[455,40],sea,4)+path([o,[245,40],[455,40]],gold,3)+dot(w,gold,6)+dot(p,sea,6)+label(110,23,'橙色 · y 轴抢先走完',gold)+label(340,170,'绿色 · 两轴同步',sea)+label(245,210,'x 向右 100 mm · y 向上 30 mm'),
     '对照用匀速段说明几何，未模拟起停。同步位置 '+vector(100*u,30*u)+' mm，y 轴提前完成时位置 '+vector(100*u,30*Math.min(2*u,1))+' mm。']}
 }
 const frame9=(title,x='进度 s',mid=false)=>line([37,185],[488,185],pale,2)+line([37,185],[37,28],pale,2)+label(39,19,title,ink,15,'start')+label(263,220,x,muted,15)+(mid?line([262,28],[262,185],pale,1,'3 4'):'')
 const curve9=(fn,k,col)=>path(Array.from({length:241},(_,i)=>[37+450*i/240,185-k*fn(i/240)]),col,3)
 data.polyTime={title:'同样用 1 s 走 100 mm · 三次与五次时标',param:['时间',0,1,.5,.01,' s'],display:t=>{
   const v=u=>600*u*(1-u),w=u=>3000*u*u*(1-u)**2
   return [frame9('速度 / (mm/s)','时间 0 至 1 s',true)+curve9(v,.8,sea)+curve9(w,.8,gold)+dot([37+450*t,185-.8*v(t)],sea)+dot([37+450*t,185-.8*w(t)],gold)+label(78,58,'三次',sea)+label(427,58,'五次',gold),
    '三次速度 '+fmt(v(t))+' mm/s，五次速度 '+fmt(w(t))+' mm/s。橙色曲线两端斜率为零，包围的总面积仍然是 100 mm。']}
 }
 function travel(D,S){
   const J=5000,A=500,V=200
   const d0=S?100:80
   let peak=V, tj=S?.1:0
   if(D<d0){
     if(S&&D<10){tj=Math.cbrt(D/(2*J));peak=J*tj*tj}
     else peak=S?(-50+sqrt(2500+4*A*D))/2:sqrt(A*D)
   }
   const a=S?J*tj:A,ta=peak/a+tj,tv=Math.max(0,(D-d0)/V),T=2*ta+tv
   const velocity=t=>t<tj?J*t*t/2:t<ta-tj?a*(t-tj/2):t<ta?peak-J*(ta-t)**2/2:peak
   const v=u=>velocity(Math.min(u,1-u)*T)
   return [frame9('速度 / (mm/s)','时间 0 至 '+fmt(T)+' s')+line([37,39],[487,39],pale,2,'5 5')+curve9(v,.73,sea)+
    dot([37+450*ta/T,185-.73*peak],gold,5)+dot([487-450*ta/T,185-.73*peak],gold,5)+
    label(478,23,'上限 200',muted,14,'end')+label(264,135,'行程 '+D+' mm',ink,17),
    '峰速 '+fmt(peak)+' mm/s，峰值加速度 '+fmt(a)+' mm/s²，匀速 '+fmt(tv)+' s。'+(D<d0?'未达限速，按距离反求峰速。':D===d0?'橙色两点重合，刚好达到限速。':'两点之间是匀速段。')]
 }
 const distButtons=[5,10,80,100,120,150].map(x=>[x+' mm',x])
 data.trapezoidRun={title:'梯形与三角形 · 加速度上限 500 mm/s²',param:['总行程',1,180,100,1,' mm'],presets:distButtons,display:d=>travel(d,false)}
 data.doubleRun={title:'双 S · 额外限制加加速度为 5000 mm/s³',param:['总行程',1,180,100,1,' mm'],presets:distButtons,display:d=>travel(d,true)}
 data.viaExtremum={title:'两端都在 x = 0 上 · 调整到达速度',param:['末端横向速度',0,1.5,1,.05,' m/s'],display:v=>{
   const g=t=>v*t*t*(t-1)
   return [line([37,48],[487,48],pale,2)+label(37,25,'横向位置 x / m',ink,15,'start')+path(Array.from({length:151},(_,i)=>[37+3*i,48-620*g(i/150)]),sea)+dot([337,48-620*g(2/3)],gold)+
     label(251,218,'时刻 0 至 1 s')+label(340,25,'u = 2/3 s',gold,15),
     '起点速度为零。最小横坐标 '+fmt(g(2/3))+' m。'+(v?'到达时若必须沿正 x 运动，到达前那一小段必然在负侧。':'此时整段横坐标恒为零。')]}
 }
 const cap9=s=>.5+8*(s-.5)**2
 data.phaseCone={title:'两轴共用的加速度区间 · 越过边界就无法保持',param:['进度 s',0,1,.5,.01,''],second:['进度速率',0,1.6,.6,.02,' s⁻¹'],display:(s,v=.6)=>{
    const B=cap9(s),u=B-v*v
    return [frame9('进度速度 / s⁻¹')+curve9(x=>sqrt(cap9(x)),90,sea)+dot([37+450*s,185-90*v],u<0?gold:ink,6)+
     label(260,26,u<0?'没有可行加速度':'可行',u<0?gold:sea,15),
     '当前位置的速率上界 '+fmt(sqrt(B))+' s⁻¹。'+(u<0?'两个电机的允许区间不相交。':'公共加速度区间 ['+fmt(-u)+', '+fmt(u)+'] s⁻²。可行仍要检查后续能否及时刹车。')]}
 }
 data.switching={title:'两端反推 · 先制动才能通过中点',param:['进度 s',0,1,.22,.001,''],presets:[['首次制动',.219],['中间切点',.5],['末次制动',.781]],display:s=>{
    const optimal=x=>{
      const p=Math.min(x,1-x),z=p-.5
      return sqrt(Math.max(0,p<=.218834?cap9(p)-8*z+4-10.5*exp(-2*p):cap9(p)+8*z+4-4*exp(2*z)))
    }
    return [frame9('进度速度 / s⁻¹','进度 0 至 1',true)+curve9(x=>sqrt(cap9(x)),94,gold)+curve9(optimal,94,sea)+dot([37+450*s,185-94*optimal(s)],ink,5)+label(469,19,'橙 · 约束上界',gold,15,'end'),
     '绿色轨迹速率 '+fmt(optimal(s))+' s⁻¹，局部上界 '+fmt(sqrt(cap9(s)))+' s⁻¹。'+(s===.5?'此处相切，允许加速度只有零。':s<.218834||s>.5&&s<.781166?'沿上界加速。':'沿下界减速。')]}
 }
 function draw(node,name,old){
  const item=data[name],params=[item.param,item.second].filter(Boolean)
  const values=Array.isArray(old)?old:[old]
  node.innerHTML='<figcaption>'+item.title+'</figcaption><svg viewBox="0 0 510 232" role="img" aria-label="'+item.title+'"></svg>'+
   params.map((p,i)=>'<label>'+p[0]+'<output></output><input type="range" min="'+p[1]+'" max="'+p[2]+'" step="'+p[4]+'" value="'+(values[i]??p[3])+'"></label>').join('')+
   (item.presets?'<div class="bar">'+item.presets.map(a=>'<button>'+a[0]+'</button>').join('')+'</div>':'')+
   '<div class="result" aria-live="polite"></div>'
  const inputs=[...node.querySelectorAll('input')]
  function refresh(){
   const [svg,caption]=item.display(...inputs.map(el=>Number(el.value)))
   node.querySelector('svg').innerHTML=svg
   inputs.forEach((el,i)=>el.previousElementSibling.textContent=el.value+params[i][5])
   node.querySelector('.result').textContent=caption
  }
  node.querySelectorAll('button').forEach((button,j)=>button.onclick=()=>{
    inputs.forEach((el,i)=>el.value=item.presets[j][i+1])
    inputs[0].dispatchEvent(new Event('input',{bubbles:true}))
  })
  inputs.forEach(el=>el.addEventListener('input',refresh))
  refresh()
 }
 return {draw,data}
})()
