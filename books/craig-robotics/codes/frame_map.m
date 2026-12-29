% Each row: point in A, recovered point in B (mm)
R = [0 -1; 1 0];
t = [300;100];
for p = [40 20; 40 -20; 0 0].'
    P = R*p + t;
    disp([P; R.'*(P-t)].')
end
