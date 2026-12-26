function bound = time_window(s,v)
% 双转台的局部加速度区间，空表示状态不可行
validateattributes(s,{'double'},{'real','finite','scalar','>=',0,'<=',1});
validateattributes(v,{'double'},{'real','finite','scalar','nonnegative'});
u = 0.5+8*(s-0.5)^2-v*v;
if u<0, bound=[]; else, bound=[-u u]; end
end
