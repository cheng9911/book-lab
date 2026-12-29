% Vertical lifting, SI. Finger gravity compensated.
for pair = [0.2 0.5 1 1; 10 10 10 11]
    a = pair(1); pressure = pair(2);
    total = 0.8 * (10 + a);
    left = (total + 0.08 / 0.05) / 2;
    right = total - left;
    ul = left + 0.1*a; ur = right + 0.1*a;
    margin = 0.5*pressure - max(abs([left right]));
    disp([ul, ur, margin, ul+ur-8-a, 0.05*(right-left)+0.08])
end
