% Signed area, counterclockwise positive.
goal = 0.04; r = sqrt(goal/(2*pi));
for n = [8 16 32 64 128]
    t = (0:n-1)*2*pi/n;
    x = r*sin(t); y = r*(1-cos(t)); j = [2:n 1];
    twice = sum(x.*y(j)-y.*x(j));
    disp([n, twice/2, twice, twice-goal])
end
