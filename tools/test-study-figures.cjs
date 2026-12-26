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
  for(let i=0;i<=Math.round((hi-lo)/step);i++){
    const [svg,caption] = fig.display(Number((lo+i*step).toFixed(8)))
    assert(svg&&caption&&!/NaN|Infinity|undefined/.test(svg+caption),id+' step '+i)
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
  ['halfAngle',90,'0.707'],['halfAngle',180,'无定义']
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
