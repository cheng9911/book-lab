'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const book=path.resolve(__dirname,'../books/trajectory-planning')
const read=f=>fs.readFileSync(path.join(book,f),'utf8')
const {trajectory,poly,shape}=require(path.join(book,'simulations/labs.js'))
const data=JSON.parse(read('lessons.js').split('const course = ')[1].trim().slice(0,-1))
const cards=JSON.parse(read('data.js').split('const bookData = ')[1].trim().slice(0,-1))
const {lessons:L,chapters:C,refs}=data
const near=(x,y,t=1e-7)=>assert.ok(Math.abs(x-y)<=t*Math.max(1,Math.abs(y)),x+' vs '+y)
const ex=trajectory('s',[10,10,20,30])
near(ex.vp,9.085602964)
near(ex.ap,16.509636244)
near(ex.vp*ex.T/2,10)
near(ex.state(ex.T/4)[2],ex.ap)
near(ex.state(ex.T/2)[1],ex.vp)

for(const [k,a] of Object.entries(C)){
 assert.deepEqual(a.lessons,cards.ch[k].c)
 for(const [i,r] of Object.entries(cards.ch[k].toc))assert.deepEqual(refs.sections[i],r)
}
for(const [id,l] of Object.entries(L)){
 assert.equal(l.parts.length,15)
 assert.ok(l.parts[6].html.includes('{{lab}}')&&l.parts[9].html.includes('{{code}}')&&l.parts[13].html.includes('{{exercise}}'))
 assert.ok(l.parts.some(p=>p.html.includes('katex')))
 assert.deepEqual(l.related,cards.c[id].l)
 assert.deepEqual(refs.evidence[id],[cards.c[id].b,cards.c[id].p])
 for(const [lang,f] of Object.entries(l.paths))assert.equal(read(f),l.code[lang])
 if(l.lab)assert(l.lab.samples.every(Number.isFinite))
}
for(const [d,v,a,j] of [[0,200,500,5000],[1,200,500,5000],[5,200,500,5000],[10,200,500,5000],[50,200,500,5000],[100,200,500,5000],[150,200,500,5000],[10,20,500,5000],[10,50,500,5000]]){
 const o=trajectory('s',[d,v,a,j])
 assert.ok(o.H.every(h=>h>=0));near(o.H.reduce((u,y)=>u+y,0),o.T)
 let q=0,w=0,z=0
 for(let i=0;i<7;i++){
  let h=o.H[i],u=[1,0,-1,0,-1,0,1][i]*j
  q+=w*h+z*h*h/2+u*h*h*h/6;w+=z*h+u*h*h/2;z+=u*h
  assert.ok(w<=v+1e-7&&Math.abs(z)<=a+1e-7)
 }
 near(q,d);near(w,0);near(z,0)
}
near(trajectory('s',[100,200,500,5000]).T,1)
near(trajectory('trap',[100,200,500,5000]).T,.9)
near(poly(5,[100,1.2]).state(.6)[1],156.25)
near(shape([8,.05,1]).R,0);near(shape([8,.05,1.1]).R,.14320946)
assert.throws(()=>poly(5,[0,0]));assert.throws(()=>trajectory('s',[1,0,2,3]));assert.throws(()=>shape([2,1,1]))
assert.deepEqual(data.pathway.steps.map(s=>s.id),['1.1','1.6','3.2','3.4','3.4.3'])
assert.equal(data.route.length,9)
for(const {id} of data.pathway.steps){
 const u=L[id]
 assert.ok(u.guide.caption && fs.existsSync(path.join(book,'figures',u.guide.graphic)))
 assert.ok(u.guide.question.endsWith('？')&&u.guide.answer&&refs.checkedClaims[id].length)
 assert.deepEqual(u.parts.map(p=>p.key).sort(),Object.values(data.pathway.layers).flat().sort())
 u.parts.forEach((p,i)=>assert.ok(p.legacy===i&&p.origin&&p.layer))
}
for(const [D,cruise,peak] of [[5,0,5000*Math.cbrt(5/10000)**2],[100,0,200],[120,.1,200],[150,.25,200]]){
 const plan=trajectory('s',[D,200,500,5000])
 near(plan.vp,peak);near(plan.H[3],cruise)
 near(plan.state((plan.T-cruise)/2)[0],(D-peak*cruise)/2)
 near((plan.T+cruise)/2*peak,D)
}
// Equal zero-duration segments can correspond to different active bounds.
for(const [D,V,vp,ap,flat,cruise] of [
 [5,200,31.498026247,396.850262992,0,0],
 [10,200,50,500,0,0],
 [50,200,135.078105936,500,.17015621187,0],
 [10,20,20,Math.sqrt(20*5000),0,.5-2*Math.sqrt(20/5000)],
 [10,50,50,500,0,0],
 [15,50,50,500,0,.1]
]){
 const p=trajectory('s',[D,V,500,5000])
 near(p.vp,vp);near(p.ap,ap);near(p.H[1],flat);near(p.H[5],flat);near(p.H[3],cruise)
 near(p.state(p.H[0])[2],ap);near(p.state(p.T/2)[1],vp);near(p.state(p.T/2)[0],D/2)
}
const boundary=trajectory('s',[100,200,500,5000])
near(boundary.state(.1)[1],25)
near(boundary.state(.4)[1],175)
for(let k=0;k<=50;k++)near(boundary.state(k/100)[1]+boundary.state(.5-k/100)[1],200)
near(trajectory('trap',[80,200,500,5000]).state(.4)[0],40)
console.log(Object.keys(L).length,'lessons,',Object.keys(refs.sections).length,'headings,',Object.keys(C).length,'chapters and appendices. Lab checks passed.')
