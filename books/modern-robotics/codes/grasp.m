function grasp()
% Section 12.3. Run grasp in MATLAB. N and m. u = -ax/g.
% Contact feasibility for sticking, no actuator limits. No dynamics integration.
for u = [-4 0 1 2 3 5 6]
    check_hold(u,1,10,0.01);
end
check_hold(2,0.5,10,0.01);
end

function check_hold(u,mu,W,ell)
assert(all(isfinite([u mu W ell])) && mu>=0 && W>0 && ell>0);
% Bottom force [H,N] at [-3*ell,-ell]; upper [-P,0] at [ell,ell].
N = W;
H = (3-u)*W/2;
P = (3+u)*W/2;
res = [H-P+u*W, N-W, ell*(-3*N+H+P)];
margin = min(mu*N-abs(H), P);
if margin < -1e-10*W
    state = 'outside';
elseif margin <= 1e-10*W
    state = 'boundary';
else
    state = 'inside';
end
fprintf('u=%g mu=%g H,N,P=[%g %g %g] res=[%g %g %g] margin=%g %s\n', ...
    u,mu,H,N,P,res(1),res(2),res(3),margin,state);
end
