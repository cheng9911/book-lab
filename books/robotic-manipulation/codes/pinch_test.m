% Planar quasi-static box. Each column is one case.
a = 0.05; normal = 10; weight = 8; moment = 0.08;
left = weight/2 + moment/(2*a);
right = weight - left;
vy = 0.03; limit = 0.04;
for scenario = [0.5 0.47 0.5; 0.4 0.2 0.1]
    mu = scenario(1); omega = scenario(2);
    vl = vy - a*omega; vr = vy + a*omega;
    forceMargin = mu*normal - max(abs([left right]));
    speedMargin = limit - max(abs([vl vr]));
    residual = left*vl + right*vr - (weight*vy - moment*omega);
    disp([forceMargin speedMargin residual])
end
