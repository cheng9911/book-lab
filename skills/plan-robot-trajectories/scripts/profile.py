"""Offline rest-to-rest scalar profiles. Python 3.9+. Units: one length or angle unit and seconds."""
import argparse, csv, json, math
from pathlib import Path

def plan(q0,q1,V,A,J,kind='s'):
    if not all(map(math.isfinite,(q0,q1,V,A,J,q1-q0))) or min(V,A,J)<=0:
        raise ValueError('finite positions and positive finite V,A,J required')
    L=abs(q1-q0)
    if kind not in ('s','quintic','trap'): raise ValueError(kind)
    m=dict(kind=kind,q0=q0,q1=q1,T=0.,peak_v=0.,peak_a=0.,peak_j=0.,phases=[])
    if not L: return m
    if kind=='quintic':
        T=max(1.875*L/V,math.sqrt(10*L/math.sqrt(3)/A),(60*L/J)**(1/3))
        m.update(T=T,peak_v=1.875*L/T,peak_a=10*L/math.sqrt(3)/T**2,peak_j=60*L/T**3)
    elif kind=='trap':
        v=min(V,math.sqrt(A*L))
        t=v/A
        c=max(0.,L/v-t) if v==V else 0.
        m.update(T=2*t+c,peak_v=v,peak_a=A,peak_j=None,phases=[t,c,t],warning='Acceleration steps. J ignored. Ideal jerk unbounded.')
    else:
        b=min(A/J,math.sqrt(V/J))
        ta=max(2*b,b+V/A)
        c=L/V-ta
        if c<0:
            c=0.
            if L>=2*A**3/J**2:
                b=A/J
                ta=b/2+math.sqrt((b/2)**2+L/A)
            else:
                b=(L/(2*J))**(1/3)
                ta=2*b
        d=max(0.,ta-2*b)
        m.update(T=2*ta+c,peak_v=(ta-b)*J*b,peak_a=J*b,peak_j=J,phases=[b,d,b,c,b,d,b])
    if not math.isfinite(m['T']) or m['T']<=0: raise ValueError('rescale units')
    return m

def state(m,t):
    """q,v,a,j. Right-hand segment at switches, rest outside, trapezoid impulses omitted."""
    T=m['T']
    if t<0 or t>=T: return (m['q0'] if t<0 else m['q1'],0.,0.,0.)
    h=m['q1']-m['q0']
    if m['kind']=='quintic':
        u=t/T
        return (m['q0']+h*u**3*(10+u*(-15+6*u)),30*h*u**2*(1-u)**2/T,
                60*h*u*(1-u)*(1-2*u)/T**2,60*h*(1-6*u+6*u**2)/T**3)
    trap=m['kind']=='trap'
    q,v,a=m['q0'],0.,0.
    elapsed=0.
    for dt,k in zip(m['phases'],[1,0,-1] if trap else [1,0,-1,0,-1,0,1]):
        if not dt: continue
        j=0. if trap else k*math.copysign(m['peak_j'],h)
        if trap: a=k*math.copysign(m['peak_a'],h)
        x=min(dt,t-elapsed)
        q,v,a=q+x*(v+x*(a/2+x*j/6)),v+x*(a+x*j/2),a+x*j
        elapsed+=dt
        if t<elapsed: break
    return q,v,a,j

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    for key in ('q0','q1','V','A','J'): p.add_argument(key,type=float)
    p.add_argument('--kind',choices=['s','quintic','trap'],default='s')
    p.add_argument('--dt',type=float,default=.001)
    p.add_argument('--csv',type=Path)
    a=p.parse_args()
    m=plan(a.q0,a.q1,a.V,a.A,a.J,a.kind)
    print(json.dumps(m,indent=2,allow_nan=False))
    if a.csv:
        if not math.isfinite(a.dt) or a.dt<=0: p.error('dt must be finite and positive')
        with a.csv.open('x',newline='',encoding='utf8') as f:
            w=csv.writer(f)
            w.writerow(['t','q','v','a','j_regular'])
            for i in range(math.ceil(m['T']/a.dt)):
                t=i*a.dt
                if t<m['T']: w.writerow([t,*state(m,t)])
            w.writerow([m['T'],*state(m,m['T'])])
