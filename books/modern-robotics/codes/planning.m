function [route, distance, count] = planning(R)
% Sections 10.2.2 and 10.5.2, metres. Call planning for the demo or
% [route, distance, count] = planning(0.85) for one query.
% R = robot radius + post radius. The post is centred at the origin.
% Contact and gaps <= 1e-12 m are rejected. Edges are reversible.
% Fixed PRM candidates are rechecked, without resampling or adding pairs.
P = [-2 .3; -1.1 .3; -1 1.2; 0 1; 1 1.2; 1.1 .3; 2 .3];
names = 'SXAWBY';
if nargin == 0 && nargout == 0
    % At R=.80 the four gaps are -.5, .143858, .143858 and .2 m.
    for edge = [1 7; 1 4; 4 7; 4 4].'
        fprintf('%s gap (m): %.6f\n', names(edge.'), ...
            clearance(P(edge(1),:), P(edge(2),:), .80))
    end
    fprintf('touch gap (m): %.6f\n', clearance([-1 .8], [1 .8], .80))
    % .80: 6 edges, S-X-W-Y-G, 4.407681 m.  .85: 4, S-X-A-W-B-Y-G, 5.650685 m.
    % 1.00: W touches the post. XA and BY are disconnected.
    for radius = [.80 .85 1.00]
        [route,distance,count] = planning(radius);
        fprintf('R=%.2f  edges=%d  %s  length=%.6f m\n',radius,count,route,distance)
    end
    return
elseif nargin == 0
    R = .80;
end
validateattributes(R,{'numeric'},{'scalar','real','finite','nonnegative'})
R = double(R);
n = size(P,1);
W = inf(n);
sample = 2:6;
% Two nearest samples per node before any radius filtering. Duplicates merge.
for i = sample
    others = sample(sample ~= i);
    [d,order] = sort(hypot(P(others,1)-P(i,1), P(others,2)-P(i,2)));
    for k = 1:2
        j = others(order(k));
        if clearance(P(i,:),P(j,:),R) > 1e-12
            W(i,j) = d(k); W(j,i) = d(k);
        end
    end
end
count = nnz(isfinite(W))/2;  % excludes the query edges
if clearance(P(1,:),P(n,:),R) > 1e-12
    W(1,n) = norm(P(1,:)-P(n,:)); W(n,1) = W(1,n);
end
% Attach each query endpoint to one visible sample.
for i = [1 n]
    [d,order] = sort(hypot(P(sample,1)-P(i,1), P(sample,2)-P(i,2)));
    for k = 1:numel(sample)
        j = sample(order(k));
        if clearance(P(i,:),P(j,:),R) > 1e-12
            W(i,j) = d(k); W(j,i) = d(k);
            break
        end
    end
end
% Dijkstra on seven nodes. All impossible connections have infinite cost.
cost = inf(1,n); cost(1) = 0;
parent = zeros(1,n); done = false(1,n);
for step = 1:n
    open = cost; open(done) = inf;
    [best,i] = min(open);
    if isinf(best) || i == n
        break
    end
    done(i) = true;
    alt = best + W(i,:);
    improved = alt < cost;
    cost(improved) = alt(improved);
    parent(improved) = i;
end
distance = cost(n);
route = 'NO_PATH';  % This graph only, not a proof of impossibility.
if isfinite(distance)
    path = n;
    while path(1) ~= 1
        path = [parent(path(1)) path];
    end
    route = strjoin(cellstr(names(path).'),'-');
end
end

function gap = clearance(p,q,R)
% Clamp the perpendicular projection to the segment. A zero edge is a point.
v = q-p;
h = dot(v,v);
t = 0;
if h > 0
    t = max(0,min(1,-dot(p,v)/h));
end
gap = norm(p+t*v)-R;
end
