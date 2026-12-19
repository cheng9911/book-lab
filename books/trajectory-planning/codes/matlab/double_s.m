function y = double_s(D,V,A,J,t)
% [T q v a j] = double_s(100,200,500,5000,0.25) as one row
assert(all(isfinite([D V A J t])) && min([V A J])>0 && min([D t])>=0)
r=min(A/J,sqrt(V/J)); b=r+V/(J*r); c=D/V-b;
if c<0
    c=0;
    if D>=2*A^3/J^2
        r=A/J; b=r/2+sqrt((r/2)^2+D/A);
    else
        r=(D/(2*J))^(1/3); b=2*r;
    end
end
f=max(0,b-2*r); H=[r f r c r f r]; L=J*[1 0 -1 0 -1 0 1];
q=0; v=0; a=0;
for i=1:7
    h=min(t,H(i)); j=L(i);
    q=q+v*h+a*h^2/2+j*h^3/6;
    v=v+a*h+j*h^2/2; a=a+j*h;
    if t<H(i), y=[2*b+c q v a j]; return; end
    t=t-h;
end
y=[2*b+c q v a 0];
end
