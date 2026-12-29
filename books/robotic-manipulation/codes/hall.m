% Columns are length, left child, right child.
m = 2; top = 5;
H = repmat([1 0 0],m,1);
for k = 2:top
    n = size(H,1);
    for i = 1:n
        for j = (i+1):n
            if H(i,1)+H(j,1)==k && H(j,2)<=i
                H(end+1,:) = [k i j];
            end
        end
    end
end
disp([(1:size(H,1))' H])
