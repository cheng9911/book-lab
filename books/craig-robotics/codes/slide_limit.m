% Peak speed, acceleration magnitude, force (SI)
D = 0.1;
for T = [1, 0.5, 0.6]
    a = 6*D/T^2;
    disp([1.5*D/T, a, 2*a])
end
