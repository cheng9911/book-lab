'use strict'
// SI time. Position units follow the entered displacement. Values are one-sided at switches.
function trajectory(mode,[D,V,A,J]){
 if(![D,V,A,J].every(Number.isFinite)||D<0||Math.min(V,A,J)<=0)throw Error('行程不能为负，所有限值必须为正数')
 let r=Math.min(A/J,Math.sqrt(V/J)),b=r+V/(J*r),c=D/V-b
 if(c<0){
  c=0
  if(D>=2*A**3/J**2){r=A/J;b=r/2+Math.sqrt(r*r/4+D/A)}
  else{r=Math.cbrt(D/(2*J));b=2*r}
 }
 if(mode==='trap'){r=0;b=Math.min(V/A,Math.sqrt(D/A));c=Math.max(0,D/V-b)}
 if(c<1e-12)c=0
 const f=Math.max(0,b-2*r),H=[r,f,r,c,r,f,r],T=2*b+c
 const jp=[J,0,-J,0,-J,0,J],ap=Math.min(A,J*r)
 const state=t=>{
  if(t>=T)return [D,0,0,0]
  if(t<0)return [0,0,0,0]
  let q=0,v=0,a=0
  for(let i=0;i<7;i++){
   if(mode==='trap')a=[0,A,0,0,0,-A,0][i]
   let h=Math.min(H[i],t),j=jp[i]
   q+=v*h+a*h*h/2+j*h*h*h/6
   v+=a*h+j*h*h/2;a+=j*h
   if(t<H[i])return [q,v,a,j]
   t-=h
  }
  return [q,v,a,0]
 }
 return {T,H,state,ap:mode==='trap'?A:ap,vp:(mode==='trap'?A:ap)*(b-r)}
}
function poly(order,[D,T]){
 if(!Number.isFinite(D)||!Number.isFinite(T)||T<=0)throw Error('时长必须为正')
 return {T,state(t){
  if(t>T)return [D,0,0,0]
  const u=t/T
  return order===5?[D*u**3*(10-15*u+6*u*u),30*D*u*u*(1-u)**2/T,60*D*u*(1-u)*(1-2*u)/T**2,60*D*(1-6*u+6*u*u)/T**3]:
  [D*u*u*(3-2*u),6*D*u*(1-u)/T,6*D*(1-2*u)/T**2,-12*D/T**3]
 }}
}
function shape([f,z,r]){
 if(![f,z,r].every(Number.isFinite)||f<=0||r<=0||z<0||z>=1)throw Error('仅支持正频率、欠阻尼')
 const w=2*Math.PI*f,k=Math.sqrt(1-z*z),d=Math.PI/(w*k),K=Math.exp(-w*d*z),a=1/(1+K),b=1-a
 const at=x=>{
  const h=a*Math.exp(-w*d*z*x)
  return Math.hypot(h*Math.cos(Math.PI*x)+b,h*Math.sin(Math.PI*x))
 }
 const step=t=>t<0?0:1-Math.exp(-z*w*r*t)*(Math.cos(w*k*r*t)+z/k*Math.sin(w*k*r*t))
 return {T:6*d,d,a,b,at,R:at(r),state(t){let u=step(t),v=step(t-d),w2=step(t-2*d);return [u,a*u+b*v,a*a*u+2*a*b*v+b*b*w2]}}
}
if(typeof module!=='undefined')module.exports={trajectory,poly,shape}
