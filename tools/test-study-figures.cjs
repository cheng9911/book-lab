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
let n=0
for(const [id,fig] of Object.entries(figures)){
  const [,lo,hi,value,step] = fig.param || ['',0,0,0,1]
  assert(lo<=value&&value<=hi&&step>0,id)
  const [,lo2,hi2,,step2]=fig.second||['',0,0,0,1]
  for(let j=lo2;j<=hi2;j+=step2)for(let i=0;i<=Math.round((hi-lo)/step);i++){
    const [svg,caption] = fig.display(Number((lo+i*step).toFixed(8)),j)
    assert(svg&&caption&&!/NaN|Infinity|undefined/.test(svg+caption),id+' step '+i)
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
const checks = [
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
