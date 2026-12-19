// Static publication. Sources are reviewed Markdown and JSON kept next to the book.
const fs=require('fs'),path=require('path'),{marked}=require('marked'),katex=require('katex')
const slug=process.argv[2]||'trajectory-planning'
if(!/^[a-z0-9-]+$/.test(slug))throw Error('invalid slug')
const base=path.resolve(__dirname,'../books',slug)
const read=f=>fs.readFileSync(path.join(base,f),'utf8').replace(/\r/g,'')
const json=f=>JSON.parse(read(f))
function write(f,v){const file=path.join(base,f);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,v)}
const graph=json('knowledge-graph.json'),refs=json('references.json'),review=json('exercises/review.json')
const params=json('simulations/parameters.json'),cards=JSON.parse(read('data.js').split(/^const bookData = /)[1].trim().replace(/;$/,'')).c
const math=(s,displayMode)=>katex.renderToString(s,{displayMode,throwOnError:true,trust:false,strict:'error'})
function compile(s){
 let m=[]
 s=s.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$/g,(_,b,i)=>'MATHMARKER'+(m.push(math((b||i).trim(),!!b))-1)+'END')
 return marked.parse(s).replace(/MATHMARKER(\d+)END/g,(_,i)=>m[+i])
}
function doc(f){
 const text=read(f)
 if(!text.startsWith('# ')||/<(?:script|iframe)|javascript:/i.test(text)) throw Error(f)
 return text.trim().split('\n## ').slice(1).map(s=>{
  const ix=s.indexOf('\n'),title=s.slice(0,ix)
  let raw=s.slice(ix+1).trim()
  return {title,html:/^\{\{\w+\}\}$/.test(raw)?raw:compile(raw),text:raw.replace(/\$\$[\s\S]+?\$\$/g,'').replace(/\*\*/g,'').replace(/\{\{\w+\}\}/g,'').replace(/\[[^\]]+\]\([^)]+\)/g,'').trim()}
 })
}
function demo(id,p){
 let expr=p.expression
 if(!/^[\w+\-*/.,() ]+$/.test(expr)||/[a-zA-Z_]/.test(expr.replace(/\b(x|sin|cos|pow|abs|min|exp|sqrt|pi)\b/g,'')))throw Error(id)
 const fn=new Function('x','const {sin,cos,pow,abs,min,exp,sqrt,PI:pi}=Math;return '+expr)
 const n=Math.round((p.max-p.min)/p.step)
 if(n<1||n>10000)throw Error('range '+id)
 p.samples=Array.from({length:n+1},(_,i)=>{let y=fn(p.min+i*p.step);if(!Number.isFinite(y))throw Error(id);return +y.toPrecision(12)})
 const cpp=expr.replace(/\bmin\((\d+),/g,'min($1.0,')
 const ml=expr.replace(/pow\(/g,'power(')
 return {
 python:`from math import pi, sqrt, sin, cos, exp
x = ${p.value}  # ${p.x}
y = ${expr}
print(y)  # ${p.y}
`,
 matlab:`% ${p.x} -> ${p.y}
x = ${p.value};
y = ${ml};
disp(y)
`,
 cpp:`#include <algorithm>
#include <cmath>
#include <iostream>
int main(){
    using namespace std;
    const double pi=acos(-1.), x=${p.value};
    double y=${cpp};
    cout.precision(15);
    cout << y << endl;
}
`}
}
const main={'2.1.5':'quintic','3.4':'double_s','7.4.2':'shaper'}
const all=new Set()
for(const [id,v] of Object.entries(graph.chapters)){
 v.parts=doc(v.file)
 if(!v.test||!v.lessons.length)throw Error(id)
 for(const k of v.parts.slice(1)){
  let i=k.title.split(' ')[0]
  if(!refs.sections[i]||all.has(i)||i.split('.')[0]!==id)throw Error(i)
  all.add(i)
 }
}
if(all.size!==Object.keys(refs.sections).length)throw Error('incomplete references')
let min=Infinity
for(const [id,c] of Object.entries(cards)){
 const v=graph.lessons[id]
 if(!v||!refs.sections[id]||!review[id]?.[1]||!graph.chapters[v.chapter].lessons.includes(id)||v.related.some(i=>!graph.lessons[i]))throw Error(id)
 v.parts=doc(v.file)
 if(v.parts.length!==15||v.parts.some((x,i)=>parseInt(x.title)!==i+1||!x.html)) throw Error('missing teaching section '+id)
 v.exercise=review[id];v.code={};v.paths={}
 let d=params[id]?demo(id,params[id]):null
 for(const [lang,ext] of [['python','py'],['matlab','m'],['cpp','cpp']]){
  let f='codes/'+lang+'/'+(main[id]||'lab_'+id.replaceAll('.','_'))+'.'+ext
  if(d)write(f,d[lang])
  v.paths[lang]=f;v.code[lang]=read(f)
 }
 if(d)v.lab=params[id]
 const chars=v.parts.map(t=>t.text).concat(v.exercise).join('').replace(/\s/g,'').length
 if(chars<(main[id]?1900:480))throw Error('content review needed '+id+' '+chars)
 min=Math.min(min,chars)
}
require('./reading.cjs')(graph,refs)
const cssdir=path.resolve(__dirname,'node_modules/katex')
const css=fs.readFileSync(cssdir+'/dist/katex.min.css','utf8').replace(/,url\(fonts\/[^)]*\.(woff|ttf)\) format\("[^"]+"\)/g,'')
write('math/katex.min.css',css)
write('math/LICENSE.txt',fs.readFileSync(cssdir+'/LICENSE'))
for(const font of fs.readdirSync(cssdir+'/dist/fonts'))if(font.endsWith('.woff2'))write('math/fonts/'+font,fs.readFileSync(cssdir+'/dist/fonts/'+font))
write('lessons.js','const course = '+JSON.stringify({...graph,refs})+';\n')
console.log('sections',all.size,'lessons',Object.keys(cards).length,'shortest',min)
