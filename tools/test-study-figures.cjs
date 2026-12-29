// Pure JavaScript checks for the parameter diagrams, independent of the reader.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const root = path.resolve(__dirname, '..')
const text = file => fs.readFileSync(path.join(root, file), 'utf8')
const figures = vm.runInNewContext(text('reading-figures.js')+'\nreadingFigures.data')
const used = new Set()
for(const dir of fs.readdirSync(path.join(root,'books'))){
  const p = 'books/'+dir+'/readings/route.json'
  if(!fs.existsSync(path.join(root,p))) continue
  for(const row of JSON.parse(text(p)).steps) if(row.fig) used.add(row.fig)
}
assert.deepEqual([...used].sort(), Object.keys(figures).sort())
for(const [id,x,y,needle] of [
  ['rmHold',10,.12,'最小余量 -0.2 N'],['rmCone',3,4,'切力合量 5 N'],['rmGrasp',10,.8,'接触合矩 -0.08'],
  ['rmSpan',0,50,'缺少方向'],['rmTilt',50,.5,'边界'],['rmFinger',.03,.4,'指尖总功率 0.208'],
  ['rmWheel',.5,0,'标记离地 2.448 mm'],['rmLatitude',60,0,'弧长 1 mm'],['rmRoll',20,40,'弧速 24 mm/s'],
  ['rmFeasible',.5,.4,'速率余量 -0.01 m/s'],
  ['rmLift',.5,10,'到达边界'],['rmBob',2,.5,'拉力 18 N'],['rmWheelMass',.1,2,'角加速度 2 rad/s²'],
  ['rmMassMap',20,0,'合计 1.6 kg'],['rmBar',1,0,'内力系数 0.2 N'],['rmRail',90,0,'缺失 0.1 m/s'],
  ['rmSpring',-.1,0,'净矩 0.11 N·m'],['rmTaut',6,.09,'没有可行偏置'],['rmCatch',1,400,'余量 -0.04 N'],
  ['rmLiftTest',1,11,'最小余量 0.3 N'],
  ['rmMirror',30,.2,'合计侧移 200 mm'],['rmAxle',30,2,'世界 y 0.1 m/s'],['rmFlow',.2,.3,'高度差 0.06'],
  ['rmLoop',.2,-.2,'有向面积 -0.04'],['rmSTLC',.4,0,'净变化 0.01'],['rmHopper',.4,.3,'净转 0.083 rad'],
  ['rmThird',.2,.2,'净变化 0.008'],['rmCarRate',45,1,'车身转速 0.5 rad/s'],['rmTiny',.2,0,'侧移 3.973 mm'],
  ['rmGoal',30,20,'单程 20 mm'],['rmArea',0,0,'单面积 0.2'],['rmBrockett',.04,1,'幅值 0.501'],
  ['rmTwoFreq',2,.4,'原序 Δp -0.1'],['rmChain',2,.8,'增量 0.1'],['rmFourier',.02,1,'近似 -0.014 rad'],
  ['rmSec',60,0,'z₃ 速率 2 /s'],['rmRitz',20,0,'代价差 0'],['rmPhase',30,.4,'相位 -0.2 rad'],
  ['rmPolygon',8,0,'双面积 0.036013'],['rmDelay',20,200,'位置差 4 mm'],['rmBase',2,.4,'弦长 13.962 mm'],
  ['rmPivot',100,.01,'横移 1 mm'],['rmScale',.1,0,'惯量比 0.00001'],
  ['rmRod',.4,5,'端点功率 4 W'],['rmWrap',359,1,'连续增量 2°'],['rmChart',30,0,'横坐标差 1'],
  ['rmDual',5,0,'关节力矩 0 N·m'],['rmExp',360,0,'位移大小 0 m'],['rmOrders',90,0,'组合终点 (0.255, 0.255)'],
  ['rmAxisSign',.4,0,'错号后的 y 速度 0.8'],['rmShear',1,0,'最短轴 0.618'],['rmVolume',.4,0,'最小半径 0 m'],
  ['rmScara',90,40,'工具点 (-300, 240)'],
  ['rmTime',.5,0,'需要 2.88 N·m'],['rmSwing',30,0,'保持力矩 1.962 N·m'],['rmInertia',90,0,'肘力矩 0.027'],
  ['rmCoriolis',-.5,1,'合功率 0.01 W'],['rmDecay',.1,0,'减半需 150 个'],['rmCross',1,0,'倾斜函数导数 -1'],
  ['rmTorque',.05,.9,'误差加速度 -0.5'],['rmArc',50,0,'偏差 0.176 m'],['rmSlot',10,.04,'肩功率 -0.2 W'],
  ['rmAudit',3,4,'电机 -0.743 W'],
  ['rmTarget',.55,180,'腕心越界'],['rmFK',90,0,'腕心 (0, 0.6)'],['rmRing',.5,0,'任意方向'],
  ['rmIK',.4,2,'肩 53.13°'],['rmLoad',3,4,'功率 1.3 W'],['rmNear',0,0,'水平速度不可达'],
  ['rmEllipse',90,0,'最短半轴 0.175'],['rmNull',.1,-.4,'竖直速度 0 m/s'],
  ['rmLink',90,1,'无装配解'],['rmLeg',.01,.1,'右腿 -0.01 m/s'],
  ['endTwist',1,-.5,'空间 (0, 0.15)'],['endTwist',1,-.5,'本体 (0.3, 0.1)'],
  ['pinOffset',.1,.1,'干涉'],['tipLoad',.1,.5,'临界平衡'],['tipLoad',-.2,.5,'超出静摩擦界'],
  ['elbowPairs',90,-90,'距目标 0 m'],['sideStep',30,.2,'侧移 0.1 m'],['turnPoint',3,.2,'功率 6 W'],
  ['cameraFrame',90,.1,'世界点 (0.3, 0.3)'],['screwFeed',360,3,'轴向推进 18.85 mm']
]) assert(figures[id].display(x,y).join(' ').includes(needle),id+' '+needle)
let n=0
for(const [id,fig] of Object.entries(figures)){
  const [,lo,hi,value,step] = fig.param || ['',0,0,0,1]
  assert(lo<=value&&value<=hi&&step>0,id)
  const [,lo2,hi2,,step2]=fig.second||['',0,0,0,1]
  for(let k=0;k<=Math.round((hi2-lo2)/step2);k++)for(let i=0;i<=Math.round((hi-lo)/step);i++){
    const j=Number((lo2+k*step2).toFixed(8))
    const [svg,caption] = fig.display(Number((lo+i*step).toFixed(8)),j)
    assert(svg&&caption&&!/NaN|Infinity|undefined/.test(svg+caption),id+' step '+i)
    if(id==='rmFinger'){
      const value=+caption.match(/总功率 ([-0-9.]+)/)[1]
      assert(Math.abs(value-(8*(lo+i*step)-.08*j))<.000501)
    }
    if(id==='rmAudit')assert(caption.includes('总输入 0.557 W'))
    if(id==='rmIK'&&lo+i*step<=Math.sqrt(.32)){
      const match=caption.match(/代回腕心 .([-0-9.]+), 0.2/)
      assert(match&&Math.abs(+match[1]-lo-i*step)<1e-8)
    }
    if(id==='shiftMoment') {
      const q=lo+i*step
      const values=[...svg.matchAll(/>(?:力项|矩项|总计) (-?[0-9.]+) W</g)].map(m=>Number(m[1]))
      assert.equal(values.length,3)
      assert(Math.abs(values[0]-30*q)<1e-8 && Math.abs(values[0]+values[1]-values[2])<1e-8)
      assert(Math.abs(values[2]-6-3*j)<1e-8)
    }
    if(id==='pencil'){
      const match=caption.match(/工具点 \(([-\d.]+), ([-\d.]+)\)/)
      const r=200*Math.cos(j*Math.PI/360),t=(lo+i*step+j/2)*Math.PI/180
      assert(match&&Math.hypot(+match[1]-r*Math.cos(t),+match[2]-r*Math.sin(t))<.001)
    }
    if(id==='torque'||id==='forwardTorque'||id==='recursion'){
      const x=lo+i*step
      // Independent checks about the base, with gravity separated.
      const expected=id==='torque'?9.81+x+2*j/3:id==='forwardTorque'?(x-j-9.81)*1.5:2*(19.62*j/100+x)
      const regex=id==='torque'?/驱动力矩 ([-\d.]+) N/:id==='forwardTorque'?/角加速度 ([-\d.]+) rad/:/合计 ([-\d.]+) N/
      const actual=caption.match(regex)
      assert(actual&&Math.abs(+actual[1]-expected)<0.000501,id+' '+x+' '+j)
    }
    if(id==='legRate'){
      const angle=(lo+i*step)*Math.PI/180,h=.00001
      const length=t=>Math.hypot(2-Math.cos(t),Math.sin(t))
      const rate=(length(angle+h)-length(angle-h))/(2*h)*j
      assert(Math.abs(+caption.match(/功率 ([-\d.]+) W/)[1]-30*rate)<.000501)
    }
    if(id==='switching'){
      const s=lo+i*step,B=.5+8*(s-.5)**2
      const speed=+caption.match(/轨迹速率 ([-\d.]+)/)[1]
      assert(speed>=0&&speed<=Math.sqrt(B)+.000501)
    }
    if(id==='doubleRun'||id==='trapezoidRun'){
      const [v,a,t]=Array.from(caption.matchAll(/ (\d+(?:\.\d+)?) /g),m=>+m[1])
      const distance=v*(v/a+(id==='doubleRun'?a/5000:0)+t)
      assert(Math.abs(distance-lo-i*step)<.0015&&v<=200&&a<=500,id+': '+distance)
    }
    n++
  }
}
// Chapter 10. Check both sides of contact boundaries and the graph state before termination.
{
  const at=(id,...x)=>figures[id].display(...x).join(' ')
  const has=(id,x,expected)=>{const out=at(id,...x);for(const t of expected)assert.ok(out.includes(t),id+' '+x+' missing '+t)}
  const half=Math.asin(1/30)*180/Math.PI
  for(const s of [-1,1]){
    has('turnSweep',[5+s*half],['不能通过'])
    has('turnSweep',[5+s*(half+.001)],['此刻分离'])
    has('turnSweep',[5+s*5],['此刻分离'])
  }
  has('turnSweep',[5],['-30 mm'])
  has('diskGate',[.81,0],['只看路标会误放行','接触或穿柱'])
  has('diskGate',[1,15],['0.144 m','净空不足'])
  has('diskGate',[1,14],['满足净空'])
  const cm=100*(2/Math.hypot(2,.7)-.8)
  has('diskGate',[1,cm],['净空不足'])
  has('astarRetry',[2,1],['暂计 6 s','B 5  ·  G 6'])
  has('astarRetry',[3,1],['A 以 2 s 重新入队','暂计 6 s'])
  has('astarRetry',[4,1],['暂计 5 s'])
  has('astarRetry',[5,1],['返回 5 s','S → B → A → G'])
  has('astarRetry',[4,0],['返回 6 s','S → A → G'])
  has('waveGrid',[0],['已标记 1 / 71 格'])
  has('waveGrid',[9],['左上角尚未到达'])
  has('waveGrid',[10],['左上角 10 步'])
  has('waveGrid',[14],['已标记 71 / 71 格','第 3 行第 3 列 14 步'])
  has('stopReach',[.5,200],['停车角 0.0625 rad','角度余量 0.1375 rad'])
  has('stopReach',[.8,160],['恰在限位停住'])
  has('stopReach',[1,200],['仍有 0.447 rad/s'])
  has('treeGrow',[2],['已插入 1 条边','-0.5 m','拒绝新边'])
  has('treeGrow',[7],['已插入 6 条边','回溯路径总长 5.507 m'])
  has('arcCheck',[45],['当前间隙 -0.1 m','弦最小 0.193 m'])
  const delta=2*Math.asin(.05)*180/Math.PI
  for(const s of [-1,1]){
    has('arcCheck',[45+s*delta],['当前碰撞'])
    has('arcCheck',[45+s*(delta+.01)],['当前分离'])
  }
  has('roadmap',[.843],['剩 6 条边','路长 4.408 m'])
  for(const r of [1.1/Math.sqrt(1.7),.844,.95])has('roadmap',[r],['剩 4 条边','路长 5.651 m'])
  has('potentialWell',[1,0],['总势 4，合力 8'])
  has('potentialWell',[2,0],['总势 1.5，合力 0','平衡'])
  has('potentialWell',[2,1],['合力 -1'])
  has('potentialWell',[1,1],['总势 0，合力 0'])
  has('pointPush',[90],['1.58、-1.58 N·m','总功率 -1.58 W'])
  has('pointPush',[0],['0、0 N·m'])
  // Virtual work test independent of the force and torque expressions.
  const U=(x,y)=>1/((Math.cos(x)+.5*Math.cos(x+y)-.5)**2+(Math.sin(x)+.5*Math.sin(x+y))**2+.25**2)
  for(const deg of [-140,-90,-35,0,20,90,140]){
    const q=deg*Math.PI/180,h=1e-6
    const power=(U(-h,q-2*h)-U(h,q+2*h))/(2*h)
    const got=Number(at('pointPush',deg).match(/总功率 (-?[\d.]+) W/)[1])
    assert.ok(Math.abs(power-got)<.00051,'pointPush virtual work '+deg)
  }
}

// Chapter 11. Closed-loop poles, torque limits, inertia coupling, force balance, and SI units.
{
  const at=(id,...args)=>figures[id].display(...args).join(' ')
  const has=(id,args,expected)=>{
    const out=at(id,...args)
    for(const s of expected)assert.ok(out.includes(s),id+' '+args+' missing '+s)
  }
  const near=(a,b,tol=5.1e-4)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b)
  has('pidWindow',[0],['二阶 PD','0.40832 rad'])
  has('pidWindow',[.686],['三阶稳定','-2.8','-0.7'])
  has('pidWindow',[9.26],['三阶稳定'])
  has('pidWindow',[9.261],['等幅振荡','−4.2','±2.1i'])
  has('pidWindow',[9.262],['不稳定'])
  // Recover the real pole from the label, then independently check its polynomial.
  for(const k of [.001,.1,.686,1,5,9.261,12]){
    const s=+at('pidWindow',k).match(/根值 \/ s⁻¹<\/text><text[^>]*>(-?[\d.]+)/)[1]
    near(.5*s**3+2.1*s*s+2.205*s+k,0,.0001)
  }
  has('computedTorque',[1.301,10],['请求可送达','实际角加速度 0.6 rad/s²'])
  has('computedTorque',[1.201,10],['请求被限幅','限幅贡献 0.2 rad/s²','实际角加速度 0.4 rad/s²'])
  has('computedTorque',[1.801,8],['模型请求 1.1048 N·m','实际角加速度 0.2076 rad/s²'])
  has('computedTorque',[1.001,8],['实际角加速度 0 rad/s²','模型贡献 0.3924','限幅贡献 0.2076'])
  has('massCross',[90,4],['肩加速度 1 rad/s²','肘相对加速度 -1 rad/s²'])
  has('massCross',[0,4],['肘相对加速度 -2.667 rad/s²'])
  has('massCross',[180,4],['交叉惯量恰好为零'])
  for(const t of [-4,0,4])for(let deg=0;deg<=180;deg+=5){
    const [,a,b]=at('massCross',deg,t).match(/肩加速度 ([-\d.]+) rad\/s²，肘相对加速度 ([-\d.]+)/).map(Number)
    const c=Math.cos(deg*Math.PI/180)
    near((5+2*c)*a+(1+c)*b,t,.00451)
    near((1+c)*a+b,0,.00151)
  }
  has('forceLoop',[.25,12],['衰减率 4 s⁻¹','误差 0.3679 N','积分 0.158 N·s'])
  has('forceLoop',[1,0],['误差保持 1 N','积分 1 N·s'])
  for(const k of [0,1,12,24])for(const t of [0,.1,.25,.52,1]){
    const [,e,z]=at('forceLoop',t,k).match(/当前误差 ([\d.]+) N，积分 ([\d.]+)/).map(Number)
    near(3*e+k*z,3,.00136)
    near(e,Math.exp(-k*t/3),.000051)
  }
  has('forceSplit',[2,3],['运动作用 (2, 1) N','对轨作用 (1, -1) N','1 m/s²'])
  has('forceSplit',[1,3],['运动作用 (1.5, 1.5) N','此时可平分'])
  for(const m of [.5,.7,1,1.8,2,5])for(const F of [1,3,4]){
    const [,px,py,qx,qy]=at('forceSplit',m,F).match(/运动作用 \(([\d.]+), ([\d.]+)\) N 和橙色对轨作用 \(([\d.]+), ([-\d.]+)\)/).map(Number)
    near(px+qx,F,.00101);near(py+qy,0);near(px/m,py,.00151);near(qx+qy,0)
  }
  has('handSpring',[0,0],['加速度 2 m/s²','惯性项 4 N'])
  has('handSpring',[.746,0],['峰值 132.676 mm'])
  has('handSpring',[.746,1],['临界阻尼下单调'])
  for(const crit of [0,1]){
    let last=0
    for(let j=0;j<=30;j++){
      const [,mm,kx,bv,ma]=at('handSpring',j/10,crit).match(/当前位移 ([\d.]+) mm，弹簧项 ([-\d.]+) N，阻尼项 ([-\d.]+) N，惯性项 ([-\d.]+) N/).map(Number)
      near(kx+bv+ma,4,.00016);near(kx,.04*mm,.00008)
      if(crit)assert(mm>=last&&mm<=100)
      last=mm
    }
  }
  has('jointCurrent',[2,0],['恰好送达','负载得到 10 N·m'])
  has('jointCurrent',[2,1],['负载得到 9 N·m','达到目标需 2.2 A'])
  has('jointCurrent',[2.2,1],['恰好送达'])
  has('jointCurrent',[2.2,2],['不足 1 N·m'])
}

// Contact boundaries and two independent balance equations.
{
 const at=(id,...x)=>figures[id].display(...x).join(' ')
 const has=(id,x,s)=>assert(at(id,...x).includes(s),id+' '+x+' '+s)
 has('pushOnly',[45],'需要拉力')
 has('pushOnly',[225],'两者均可提供')
 for(const [x,y,name] of [[2,-1,'无相对点速'],[0,-1,'滑动'],[0,0,'分离'],[2,-2,'穿透']])has('pointMode',[x,y],name)
 has('contactSlice',[1,1],'全部非负')
 has('contactSlice',[.5,1],'穿透')
 has('pins',[0],'可以向下滑')
 has('pins',[1],'正权')
 has('graspQuality',[25],'4.714 N')
 has('graspQuality',[75],'10 N')
 has('dryFriction',[5,.5],'在边界上')
 has('frictionDiamond',[45,4],'仅真锥允许')
 has('lineMoment',[.5],'2.5 N·m')
 has('supports',[100],'刚好卸载')
 has('supports',[-110],'负反力')
 has('pinchAngle',[30],'未达平面力封闭')
 has('pinchAngle',[31],'满足平面力封闭')
 has('pinchBudget',[.4,.6],'恰好用尽')
 has('pinchBudget',[-.5,.6],'超过容量')
 for(let i=-80;i<=140;i++)for(let j=0;j<=20;j++){
   const u=i/20,mu=j/10,out=at('dynamicHold',u,mu)
   const h=Number(out.match(/下指切力 (-?[0-9.]+)/)[1]),p=Number(out.match(/上指推力 (-?[0-9.]+)/)[1])
   assert(Math.abs(h-p+u)<1e-8&&Math.abs(h+p-3)<1e-8)
   assert.equal(/边界平衡|两点保持相容/.test(out),p>=0&&Math.abs(h)<=mu)
 }
}
// Chapter 13. Frame rotation, passive rollers, wheel constraints and actuator saturation.
{
  const at=(id,...args)=>figures[id].display(...args).join(' ')
  const has=(id,args,values)=>{
    const s=at(id,...args)
    for(const v of values)assert.ok(s.includes(v),id+' '+args+' missing '+v)
  }
  const near=(a,b,tol=.000501)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b)
  has('bodyHeading',[90,1],['地图速度 (0, 1) m/s'])
  has('bodyHeading',[-90,.5],['地图速度 (0, -0.5) m/s'])
  for(let a=-180;a<=180;a+=5){
    const [,x,y]=at('bodyHeading',a,.8).match(/地图速度 \(([-\d.]+), ([-\d.]+)\)/).map(Number)
    near(x*Math.cos(a*Math.PI/180)+y*Math.sin(a*Math.PI/180),.8,.00072)
    near(-x*Math.sin(a*Math.PI/180)+y*Math.cos(a*Math.PI/180),0,.00072)
  }
  for(const [a,u] of [[-45,2],[0,6],[45,10]])has('rollerSpeed',[a,.2],['电机角速度 '+u+' rad/s'])
  for(let a=-45;a<=45;a+=15)for(const b of [-.2,-.1,0,.1,.2]){
    const s=at('rollerSpeed',a,b)
    const [,x,y]=s.match(/自由分量 \(([-\d.]+), ([-\d.]+)\)/).map(Number)
    const u=+s.match(/电机角速度 ([-\d.]+)/)[1]
    near(x+.05*u,.3,.00054);near(y,b)
    near(x*Math.cos(a*Math.PI/180)+y*Math.sin(a*Math.PI/180),0)
  }
  has('mecanumBudget',[.5,.2],['请求 (-2, 14, 6, 6)','同比缩放后 (-1.429, 10, 4.286, 4.286)','相容差','-4 rad/s'])
  has('mecanumBudget',[.5,0],['峰值 10 rad/s','原命令可用'])
  for(let i=-20;i<=20;i++)for(let j=-6;j<=6;j++){
    const w=i/20,y=j/20,out=at('mecanumBudget',w,y)
    const u=out.match(/同比缩放后 \(([^)]+)/)[1].split(', ').map(Number)
    const [u1,u2,u3,u4]=u,scale=Math.min(1,.5/(.3+Math.abs(y)+.4*Math.abs(w)))
    assert.ok(Math.max(...u.map(Math.abs))<=10)
    near(u1+u2-u3-u4,0,.00201)
    near(.05*(-u1+u2+u3-u4)/1.6,w*scale,.00007)
    near(.05*(u1+u2+u3+u4)/4,.3*scale,.00003)
    near(.05*(-u1+u2-u3+u4)/4,y*scale,.00003)
  }
  has('baseTracking',[.5,2],['无需限速','实际落后 36.788 mm'])
  has('baseTracking',[.5,4],['限速持续 0.25 s','实际落后 18.394 mm','不限速预测为 13.534 mm'])
  has('baseTracking',[0,4],['请求 0.7 m/s','实现 0.5 m/s','实际落后 100 mm'])
  for(const k of [1,2,3,4,5,6]){
    let prev=100
    for(let i=0;i<=100;i++){
      const s=at('baseTracking',i/100,k)
      const e=+s.match(/实际落后 ([\d.]+) mm/)[1]
      const v=+s.match(/实现 ([\d.]+) m\/s/)[1]
      assert.ok(e<=prev&&prev-e<=2.001&&e>=0)
      near(v,Math.min(.5,.3+k*e/1000),.000504)
      prev=e
    }
  }
}
// Chapter 13. Check signs, controllability windows and wheel-speed limits as well as regular cases.
{
  const at=(id,...args)=>figures[id].display(...args).join(' ')
  const has=(id,args,expected)=>{
    const out=at(id,...args)
    for(const s of expected)assert.ok(out.includes(s),id+' '+args+' missing '+s)
  }
  const near=(a,b,tol=5.1e-5)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b)
  has('diffArc',[2,4],['v = 0.3 m/s','ω = 0.5 rad/s','R = 0.6 m'])
  has('diffArc',[3,3],['直线','(0.3, 0) m'])
  has('diffArc',[-2,2],['原地转动','(0, 0) m'])
  has('diffArc',[0,0],['静止'])
  has('diffArc',[-2,-4],['ω = -0.5 rad/s','R = 0.6 m'])
  has('ackermann',[0],['无有限瞬心','ω = 0 rad/s'])
  has('ackermann',[30],['左轮 35.56°','右轮 25.83°','1.0392 m'])
  has('ackermann',[-30],['左轮 -25.83°','右轮 -35.56°','ω = -0.2887 rad/s'])
  for(const t of [10,15,20,25,30]){
    const vals=Array.from(at('ackermann',t).matchAll(/(?:左轮|右轮) ([\d.]+)°/g),m=>+m[1])
    assert.equal(vals.length,2)
    const center=deg=>.6/Math.tan(deg*Math.PI/180)
    near(center(vals[0])+.2,center(t),.0025)
    near(center(vals[1])-.2,center(t),.0025)
  }
  has('cameraSpeed',[.2,.05],['-0.75 rad/s','1.25 rad/s','v = 0.025 m/s'])
  has('cameraSpeed',[.05,0],['刚好限速','4 rad/s'])
  has('cameraSpeed',[.02,0],['超出轮速','10 rad/s'])
  has('cameraSpeed',[0,.05],['横向无解'])
  has('cameraSpeed',[-.2,0],['ω = -0.5 rad/s'])
  has('localReach',[0],['仅有起点'])
  has('localReach',[.05],['[0, 0.05] m','[-0.05, 0.05] m'])
  has('localReach',[1],['[-0.4, 0.4] m','空间窗口限制'])
  has('bracketLoop',[.1,.1],['Δx = 0.4996','Δy = -9.9833'])
  has('bracketLoop',[.05,.05],['Δx = 0.0625','Δy = -2.499'])
  has('bracketLoop',[.1,-.1],['Δy = 9.9833'])
  has('bracketLoop',[.1,0],['Δx = 0','Δy = 0'])
  has('routeClock',[1,0],['LFR 5.10316 s','FRB 4.74889 s','FRB 更快','10.219 rad/s'])
  has('routeClock',[1,.5],['LFR 更快','FRB 5.24889 s'])
  has('routeClock',[10.21,0],['FRB 更快'])
  has('routeClock',[10.22,0],['LFR 更快'])
  has('routeClock',[10.218704460426936,0],['两者等时'])
  has('odomArc',[90,0],['(0.63662, 0.63662) m','左 0.6858','右 1.3142'])
  has('odomArc',[90,90],['(-0.63662, 0.63662) m'])
  has('odomArc',[-90,0],['(0.63662, -0.63662) m'])
  has('odomArc',[0,0],['(1, 0) m'])
  // A circular chord points along the mean heading, with a signed arc angle.
  for(const a of [-180,-90,-5,0,5,90,180])for(const h of [-90,0,60,165]){
    const [,x,y]=at('odomArc',a,h).match(/世界系终点 \(([-\d.]+), ([-\d.]+)\)/)
    const r=a*Math.PI/360,angle=(h+a/2)*Math.PI/180,len=a?Math.sin(r)/r:1
    near(+x,len*Math.cos(angle),.0000051)
    near(+y,len*Math.sin(angle),.0000051)
  }
  has('mobileTip',[.2,0],['0.005','底盘 0.35','臂 -0.25','(-1, 1) rad/s','关节速率 -0.5'])
  has('mobileTip',[.2,90],['底盘 0.1','臂 0','合计 0.1'])
  has('mobileTip',[0,90],['秩 2','无解'])
  has('mobileTip',[-.2,45],['-0.005','(1, -1) rad/s'])
  has('mobileTip',[.02,0],['(-10, 10) rad/s','超限'])
}
// Independent checks for frame origin, signed rotations and constrained optima.
{
 const show=(name,u)=>figures[name].display(u).join(' ')
 const has=(name,u,s)=>assert(show(name,u).includes(s),name+' '+u+' '+s)
 for(let i=-20;i<=40;i++)has('refMoment',i/100,'合计 8 W')
 has('zyxChart',90,'>0°<')
 has('zyxChart',-90,'>60°<')
 has('doubleQuat',360,'w = -1')
 has('doubleQuat',720,'w = 1')
 has('halfTurn',90,'r_z = 1')
 has('halfTurn',180,'无有限参数')
 has('dhFrame',90,'z = 0.1 m')
 has('dhFrame',-90,'z = -0.1 m')
 for(let i=-30;i<=30;i++){
   const c=i/20,z=show('projectCost',c)
   const [,x,y]=z.match(/最小点 \(([-\d.]+), ([-\d.]+)\)/).map(Number)
   const lambda=Number(z.match(/λ = ([-\d.]+)</)[1])
   assert(Math.max(Math.abs(x+y-1),Math.abs(x+c+lambda),Math.abs(y+lambda))<1e-9)
 }
}
const checks = [
  ['lmiPlotRate',.6,'慢工况残差 -0.2 s⁻¹'],
  ['lmiPlotCoupling',1,'舒尔补 1 无量纲'],
  ['lmiPlotBarrier',1,'障碍值 0 无量纲'],
  ['lmiPlotCondition',1,'条件数 2 倍'],
  ['lmiPlotBalance',.5,'二范数 2 倍'],
  ['lmiPlotCompletion',.64,'行列式 0.13 无量纲'],
  ['lmiPlotSwitch',.5,'末态 0.135 无量纲'],
  ['lmiPlotSector',.8,'瞬时系数 -0.36 s⁻¹'],
  ['lmiPlotPeak',1,'第一分量 1.472 无量纲'],
  ['lmiPlotRadius',1,'最坏衰减率 1 s⁻¹'],
  ['lmiPlotReturn',.7,'外包半径 0.997 无量纲'],
  ['lmiPlotEnergy',1,'半径上界 0.5 归一值'],
  ['lmiPlotInitial',2,'输出能量 9 归一值'],
  ['lmiPlotGain',0,'幅值 1.5 倍'],
  ['lmiPlotFeedback',-4,'闭环极点 -1 s⁻¹'],
  ['lmiPlotLimit',1.5,'输入幅值 3 归一值'],
  ['lmiPlotCost',2,'总代价 0.5 归一值'],
  ['lmiPlotClosed',-3,'峰值增益 0.5 倍'],
  ['lmiPlotSaturate',2,'输出 1 归一值'],
  ['lmiPlotIntegral',2,'积分余额 1.75 归一值'],
  ['lmiPlotNoise',.7,'二阶矩倍率 1.13 倍'],
  ['lmiPlotStochastic',-.6,'二阶矩倍率 0.72 倍'],
  ['lmiPlotDelay',1,'最大特征值 -1 归一值'],
  ['lmiPlotRoundoff',2,'输出噪声方差 0.04 归一值'],
  ['robustPlotWorst',1,'峰值 1 倍'],
  ['robustPlotDirection',45,'输出长度 3 倍'],
  ['robustPlotMinimum',.8,'最小特征值 0.2 无量纲'],
  ['robustPlotZero',90,'响应长度 1 倍'],
  ['robustPlotGramian',2,'平方范数 31.25 归一值'],
  ['robustPlotHamilton',1.5,'特征值平方 0 s⁻²'],
  ['robustPlotDirect',.49,'回差系数 0.02 无量纲'],
  ['robustPlotSensitivity',2,'灵敏度 0.111 倍'],
  ['robustPlotBudget',1.6,'联合长度 1.131 倍'],
  ['robustPlotWeight',10,'容许误差 0.894 倍'],
  ['robustPlotPhase',10,'额外滞后 53.13 °'],
  ['robustPlotGram',.5,'两量之差 0 归一值'],
  ['robustPlotSmall',1.98,'闭环极点 -0.02 s⁻¹'],
  ['robustPlotRobust',.6,'最坏增益 1.375 倍'],
  ['robustPlotLower',1,'闭合增益 26 倍'],
  ['robustPlotRepeat',0,'实际增益 1 倍'],
  ['robustPlotStructured',.25,'范数上界 2 倍'],
  ['robustPlotFit',.4,'频点上界 0.72 倍'],
  ['robustPlotYoula',-3,'控制器极点 2 s⁻¹'],
  ['robustPlotRiccati',3,'代数残差 0 归一值'],
  ['robustPlotFactor',.25,'直流剩余 0.022 平方值'],
  ['robustPlotLqr',2,'最优代价 12 归一值'],
  ['robustPlotMargin',.99,'常数项 -0.002 s⁻²'],
  ['robustPlotCouple',2,'耦合比 0.333 倍'],
  ['robustPlotEntropy',1.9,'密度 9.312 归一值'],
  ['robustPlotTracking',99,'直流灵敏度 0.01 倍'],
  ['robustPlotFilter',.5,'最坏增益 0.707 倍'],
  ['robustPlotReduction',.15,'性能上界 0.847 倍'],
  ['robustPlotCoprime',2,'互质裕量 0.8 倍'],
  ['robustPlotCrossover',10,'额外滞后 90 °'],
  ['robustPlotWinding',0,'逐频距离 0.1 倍'],
  ['robustPlotChord',3,'弦距离 0.141 倍'],
  ['robustPlotAngle',.1,'剩余角 12.724 °'],
  ['robustPlotToeplitz',.7,'矩阵行列式 -0.23 归一值'],
  ['robustPlotMixed',.5,'回差模 1.414 倍'],
  ['siGraphTurn',60,'水平投影 50 mm'],
  ['siGraphPole',90,'正弦绝对值 1 倍'],
  ['siGraphTrace',120,'矩阵迹 0 无量纲'],
  ['siGraphHalf',180,'标量部 0 无量纲'],
  ['siGraphFold',90,'半径 360.555 mm'],
  ['siGraphElbow',300,'肘角 109.471 °'],
  ['siGraphSingular',90,'行列式绝对值 0.06 m²'],
  ['siGraphNull',-3,'第二轴总速 5 mm/s'],
  ['siGraphDamp',0.03,'所需轴速 1 归一化'],
  ['siGraphIter',0.2,'下步误差 0.8 mm'],
  ['siGraphOrient',170,'叉乘误差 0.174 无量纲'],
  ['siGraphOffset',100,'腕部力矩 2 N·m'],
  ['siGraphProgress',150,'位置 18.75 mm'],
  ['siGraphQuintic',300,'速度 375 mm/s'],
  ['siGraphNormal',200,'法向加速度 1000 mm/s²'],
  ['siGraphMotor',200,'可用转矩 0.2 N·m'],
  ['siGraphPwm',75,'平均电压 12 V'],
  ['siGraphBus',2,'终电压 52 V'],
  ['siGraphCurrent',2,'电流 3.793 A'],
  ['siGraphMatch',10,'电机转矩 0.2 N·m'],
  ['siGraphCount',10,'一格对应速度 0.1 rad/s'],
  ['siGraphEcho',6,'单程距离 1.029 m'],
  ['siGraphAge',40,'目标移动 6 mm'],
  ['siGraphBudget',300,'周期余量 -70 μs'],
  ['siGraphGravity',60,'保持力矩 3.924 N·m'],
  ['siGraphCoupling',90,'交叉惯量 0.08 kg·m²'],
  ['siGraphLever',4,'驱动矩 9.2 N·m'],
  ['siGraphScale',0.5,'所需转矩 9 N·m'],
  ['siGraphEffective',0.4,'等效质量 1.25 kg'],
  ['siGraphDamping',0.5,'阻尼比 0.8 无量纲'],
  ['siGraphFeed',50,'前馈缺口 1.428 N·m'],
  ['siGraphClip',2.2,'实际角加速度 0.4 rad/s²'],
  ['siGraphBound',0.6,'储能导数上界 -0.6 归一化'],
  ['siGraphWall',80,'平衡压力 16 N'],
  ['siGraphElastic',0.4,'端移 8 mm'],
  ['siGraphImpedance',2,'临界阻尼 126.491 N·s/m'],
  ['siGraphPress',0.01,'新力差 2 N'],
  ['siGraphForceDecay',200,'力差 3.679 N'],
  ['siGraphLeak',5,'切向泄漏 0.872 N'],
  ['siGraphImage',0.05,'横向像速 -80 px/s'],
  ['siGraphStereo',40,'深度 2 m'],
  ['siGraphEstimate',2,'更新后残差 -4 px'],
  ['siGraphHybrid',0.6,'前进速度 0.243 m/s'],
  ['siGraphBicycle',30,'最小半径 2.078 m'],
  ['siGraphLane',3,'最大曲率 0.667 1/m'],
  ['siGraphPark',120,'距离变化率 0.1 m/s'],
  ['siGraphOdom',0.3,'侧移 48.967 mm'],
  ['siGraphWidth',30,'占宽 0.846 m'],
  ['siGraphMiss',100,'漏采率 36.603 %'],
  ['siGraphRepulse',0.5,'斥力 4 归一化'],
  ['siGraphPinv',0,'平方和 5 归一化'],
  ['siGraphEnergy',3,'机械功 5.886 J'],
  ['siGraphLoop',3,'单位阶跃静差 0.25 无量纲'],
  ['siGraphBracket',0.1,'侧移 0.01 归一化'],
  ['siGraphPriority',3,'A与B估价差 1 代价'],
  ['siDelay',75,'落后 6 mm'],['siBase',90,'(400, 500)'],['siReach',60,'不可达'],['siReach',400,'75.522°'],['siReach',500,'两支合并'],
  ['siWheel',6,'角速度 0.5 rad/s'],['siWheel',2,'直行'],['siWheel',-2,'原地转向'],['siBatch',90,'用时相同'],['siAge',150,'2.5 mm'],
  ['siCompare',1,'估计差 -6 mm'],['siLoad',90,'0.64 N·m'],['siTime',.6,'加速度 2000 mm/s²'],['siTime',.4,'4500 mm/s²'],
  ['siPush',3,'658 ms'],['siPlane',500,'平移 20 mm'],['siPlane',1000,'平移 40 mm'],
  ['crRadius',.25,'8 rad/s²'],['crSpring',.1,'-0.1 m/s²'],['crPair',1,'肘加速度 0 rad/s²'],['crLag',10,'0.4 N·m'],['crIdentify',.2,'无法分辨'],
  ['crSurface',-.2,'14 N'],['crSurface',.6,'存在间隙'],['crFit',.04,'0.0566 mm'],['crSlope',30,'17.321, 10'],['crForceLoop',1000,'阻尼比 0.632'],['crSelect',2,'(3, 6, -2)'],
  ['crCycle',3,'27 s'],['crApproach',90,'42.426 mm'],['crEntry',80,'120 mm/s'],['crCost',125,'持平'],['crWrist',80,'第六轴 20°'],['crWait',10,'平均需 10 次'],['crLayout',3,'最快为乙'],
  ['crHalf',90,'端点距离 5'],['crTurn',90,'夹角为 90°'],['crAtan',.5,'30° 与 150°'],['crAtan',1,'两支合并'],
  ['crArc',.5,'87.868 mm'],['crCubic',1,'56.25 °/s'],['crHole',60,'160 mm'],['crHole',100,'折叠奇异'],['crBound',2,'轴一 8 N·m'],
  ['crPayload',200,'6.3765 N·m'],['crGear',10,'125 rad/s²'],['crFlex',100,'5.5 mm'],['crTicks',4000,'0.0785 mm'],
  ['crSign',102,'-0.3 A'],['crModel',1.6,'阻尼比 0.894'],['crOffset',.4,'12.5 mm'],['crHold',1,'第八拍位置 0，速度 1'],
  ['crTangent',.1,'水平偏差 1.499 mm'],['crSpin',90,'地面速度 (-0.5, 0.05)'],
  ['crRates',-1,'尖端速度 (0, 0.3)'],['crSingular',0,'无法生成非零 x'],['crMoment',2,'肩力矩 -0.2 N·m'],
  ['crShift',50,'平移 3 W'],['crLift',4,'合计 6.606 N·m'],['crCoriolis',.05,'横向净力 0.6 N'],
  ['crInertia',300,'质点惯量 0.18'],['crNE',2,'肩 8.528 N·m，肘 2.162 N·m'],['crDynamic',2,'肩力矩 5.526 N·m'],
  ['crMass',30,'等效质量 5 kg'],['crMass',0,'奇异'],['crDrag',3,'半差 0.8 N·m'],['crStep',10,'位移 0.0002 rad'],
  ['crReach',-90,'腕距 580 mm'],['crAnnulus',100,'1 支位置解'],['crAnnulus',80,'0 支位置解'],
  ['crBranch',1,'超出腕限'],['crSphere',90,'腕心 (320, 100, 300)'],['crResidual',-90,'位置差 70.711 mm'],
  ['crTeach',2,'回放偏差 0 mm'],['crWrap',180,'角差 -358°'],['crWrap',181,'角差 2°'],
  ['crBias',-5,'±2 mm 内有 3 件'],['crYield',65,'382.2 件'],['crForce',.5,'峰力 4.8 N'],
  ['crMap',90,'(280, 140)'],['crOrder',90,'相距 42.426 mm'],['crTool',60,'(280, 80)'],
  ['crPitch',90,'首尾角不能分开'],['crOps',3,'持平'],['crArm',180,'(100, 0)'],
  ['crTwist',90,'(300, -40, 0)'],['crAbs',30,'(459.808, 150)'],['crCylinder',80,'无法闭合'],
  ['crCylinder',500,'内角 90°'],['crWhere',90,'离孔 0 mm'],['crWhere',0,'(-10, -30)'],
  ['crError',.1,'上界 0.611 mm'],
  ['rmHalfAngle',360,'q₀ = -1'],['rmHalfAngle',720,'q₀ = 1'],
  ['chordSpeed',.01,'差分模 0.6'],
  ['decayBand',.1,'36.788'],['decayBand',.391,'仍在带外'],['decayBand',.392,'持续在带内'],
  ['dampingThree',.4,'9.158%'],['dampingThree',.363,'-16.303%'],['rampError',.1,'36.788 mrad'],
  ['poseArc',50,'0.707, 0.293'],['poseArc',0,'无穷'],['speedParts',20,'1.5 rad/s'],['penContact',2,'实际 4 N'],
  ['passColumn',0,'1.222 m'],['passColumn',31,'分离'],['passColumn',32,'重叠'],
  ['passColumn',50,'-0.5 m'],['passColumn',100,'1.222 m'],['cornerCut',1,'-150 mm'],
  ['cornerCut',1.3,'刚好接触'],['cornerCut',1.4,'50 mm'],['cornerCut',1.5,'100 mm'],
  ['tool',20,'1.98'],['chain',3,'1 个自由度'],['four',45,'120 mm'],['seam',179,'−358'],
  ['reach',200,'一支解'],['reach',210,'没有实解'],['reach',0,'肩角任意'],['power',200,'6 W'],
  ['gear',20,'250 rad'],['roll',90,'56.569'],['schur',2,'半正定'],['delay',2,'-0.333'],
  ['tableSpeed',200,'0.6 m/s'],['tableSpeed',-100,'-0.3 m/s'],['offset',90,'(200, 140)'],
  ['exposure',0,'保持不变'],['spinAxes',90,'(0, -1)'],['gyro',90,'(0, -1, 0)'],
  ['rotLog',180,'−1'],['rotLog',270,'主转角 90°'],['shift',90,'(0, 10)'],
  ['tangent',3,'0.6 m/s'],['lift',9,'3 mm/rad'],['screw',90,'15.708 mm'],
  ['screw',360,'62.832 mm'],['wrench',300,'-3 W'],['orbit',90,'(0, 0.2)'],
  ['halfAngle',90,'0.707'],['halfAngle',180,'无定义'],
  ['pencil',30,'(86.603, 150)'],['axesPoint',90,'141.421'],['fkOrder',2,'(86.603, 150)'],
  ['toolOffset',50,'质心'],['height',3,'988.709'],['fkError',90,'200 mm'],
  ['torqueArm',90,'0 N·m'],['torqueArm',180,'-12.81 N·m'],
  ['transmit',1,'12 W'],['transmit',-.5,'3 W'],['recursion',3,'45.24 N·m'],
  ['forwardTorque',14.81,'3 rad/s²'],['gearInertia',50,'0.5 kg·m²'],
  ['speedSum',1,'(-1, 1)'],['wall',0,'肩 -2 N·m'],['elbowRank',0,'秩 1'],
  ['manip',135,'比值 2.618'],['rollWheel',1,'(0, 1)'],['calibrate',10,'0.05 mm'],
  ['branches',1,'(0, 90)'],['blindSpot',0,'残差 1 m'],['sharing',4,'-0.02'],
  ['assembly',60,'1.732 m'],['tripod',.5,'1.75、3.25、4.75'],['platformLift',1,'0.5 m/s'],
  ['legRate',-60,'-3 W'],['closure',2,'一解'],['closure',4,'两解'],['closure',6.5,'无交点'],
  ['syncXY',60,'(60, 18)'],['polyTime',.5,'187.5 mm/s'],['trapezoidRun',100,'匀速 0.1 s'],
  ['doubleRun',100,'匀速 0 s'],['doubleRun',5,'峰速 31.498'],['viaExtremum',1,'-0.148 m'],
  ['phaseCone',.5,'[-0.14, 0.14]'],['switching',.5,'0.707 s⁻¹']
]
for(const [id,value,needle] of checks){
  const result=figures[id].display(value).join(' ')
  assert(result.includes(needle),id+' at '+value+' expected '+needle)
}
for(let mm=0;mm<=300;mm+=5){
  const svg=figures.wrench.display(mm)[0]
  const power=[...svg.matchAll(/>(-?[\d.]+) W<\/text>/g)].map(x=>Number(x[1]))
  assert.equal(power.length,3)
  assert(Math.abs(power[0]-mm*3/100)<1e-9)
  assert(Math.abs(power[0]+power[1]-6)<1e-9)
  assert.equal(power[2],6)
}
console.log(Object.keys(figures).length,'figures,',n,'settings,',checks.length,'spot checks, 61 power balances')
