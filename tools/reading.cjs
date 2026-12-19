// Only reviewed pathway lessons opt into layered reading.
const keys=['intro','intuition','terms','stages','model','derive','lab','algorithm','example','code','practice','errors','compare','exercise','sources']
const layers={
 read:['intro','intuition'],
 derive:['terms','stages','model','derive','algorithm','practice','errors','compare'],
 try:['example','lab','code','exercise'],source:['sources']
}
function prepare(graph,refs){
 const path=graph.pathway
 if(!path)return
 path.layers=layers
 for(const [index,step] of path.steps.entries()){
  const lesson=graph.lessons[step.id],claims=refs.checkedClaims[step.id]
  if(!claims.length||step.prereqs.length>2||step.prereqs.some(([i])=>!path.steps.slice(0,index).some(s=>s.id===i)))throw Error(step.id)
  const lead=lesson.parts[0].html.match(/^<p><strong>([^<]+)<\/strong><\/p>\s*(<p>.+?<\/p>)/)
  if(!lead)throw Error('Need question and direct answer '+step.id)
  lesson.guide={...step,index,question:lead[1],answer:lead[2].slice(3,-4)}
  lesson.parts.forEach((p,i)=>{
   p.key=keys[i];p.legacy=i
   p.layer=Object.keys(layers).find(k=>layers[k].includes(p.key))
   p.origin=({sources:'原书定位',derive:'本站推导',example:'自编算例',exercise:'自编练习',lab:'本站实验',code:'本站示例'})[p.key]||'本站讲解'
  })
 }
}
module.exports=prepare
