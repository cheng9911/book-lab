a=0.3; b=0.2; q=[0;pi/2]; h=1e-5;
p=@(q) a*[cos(q(1));sin(q(1))]+b*[cos(sum(q));sin(sum(q))];
e=@(u) [-sin(u);cos(u)];
J=[a*e(q(1))+b*e(sum(q)), b*e(sum(q))];
for i=1:2
    d=zeros(2,1); d(i)=h;
    disp([J(:,i), (p(q+d)-p(q-d))/(2*h)])
end
