// Sections 10.2.2 and 10.5.2, metres. Build: g++ -std=c++17 planning.cpp -o planning
// Run the resulting program, or call planning(0.85) for one query.
// Disk robot and one post centred at the origin. R = sum of their radii.
// Contact and gaps <= 1e-12 m are rejected. All straight edges are reversible.
#include <algorithm>
#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <limits>
#include <stdexcept>
#include <string>
#include <vector>

struct Point { double x, y; };
constexpr int N = 7;
constexpr Point P[N] = {{-2,.3},{-1.1,.3},{-1,1.2},{0,1},{1,1.2},{1.1,.3},{2,.3}};
constexpr char names[] = "SXAWBY";
constexpr double INF = std::numeric_limits<double>::infinity();

double clearance(Point p, Point q, double R) {
    if (!std::isfinite(R) || R < 0) throw std::invalid_argument("Invalid radius");
    for (double a : {p.x, p.y, q.x, q.y})
        if (!std::isfinite(a)) throw std::invalid_argument("Invalid coordinate");
    const double x = q.x-p.x, y = q.y-p.y, h = x*x+y*y;
    // A zero edge is a point. Otherwise clamp the projection to the segment.
    const double t = h == 0 ? 0 : std::clamp(-(p.x*x+p.y*y)/h, 0.0, 1.0);
    return std::hypot(p.x+t*x, p.y+t*y)-R;
}

struct Result { std::string route; double length; int edges; };

Result planning(double R) {
    std::array<std::array<double,N>,N> graph;
    for (auto& row : graph) row.fill(INF);
    auto length = [](int i, int j) {
        return std::hypot(P[i].x-P[j].x, P[i].y-P[j].y);
    };
    auto connect = [&](int i, int j) {
        if (clearance(P[i],P[j],R) <= 1e-12) return false;
        graph[i][j] = graph[j][i] = length(i,j);
        return true;
    };
    auto neighbors = [&](int i) {
        std::vector<int> ids;
        for (int j=1; j<N-1; ++j) if (i!=j) ids.push_back(j);
        std::stable_sort(ids.begin(), ids.end(), [&](int a, int b) {
            return length(i,a) < length(i,b);
        });
        return ids;
    };

    // Freeze the candidate set: choose two nearest prior to radius filtering.
    // Recheck each original pair, without resampling or adding replacements.
    for (int i=1; i<N-1; ++i) {
        const auto near = neighbors(i);
        connect(i,near[0]);
        connect(i,near[1]);
    }
    int count = 0;
    for (int i=1; i<N-1; ++i)
        for (int j=i+1; j<N-1; ++j)
            if (std::isfinite(graph[i][j])) ++count;

    // Query edges do not enter the count. Attach one visible sample per end.
    connect(0,N-1);
    for (int i : {0,N-1})
        for (int j : neighbors(i)) if (connect(i,j)) break;

    // Dijkstra, with parent links for reconstructing the route.
    std::array<double,N> cost;
    cost.fill(INF);
    cost[0] = 0;
    std::array<int,N> parent{};
    std::array<bool,N> done{};
    for (int step=0; step<N; ++step) {
        int i = -1;
        for (int j=0; j<N; ++j)
            if (!done[j] && (i<0 || cost[j]<cost[i])) i = j;
        if (i<0 || !std::isfinite(cost[i]) || i==N-1) break;
        done[i] = true;
        for (int j=0; j<N; ++j) {
            const double alt = cost[i]+graph[i][j];
            if (alt < cost[j]) { cost[j]=alt; parent[j]=i; }
        }
    }
    // A disconnected graph alone cannot rule out a continuous path.
    if (!std::isfinite(cost[N-1])) return {"NO_PATH",INF,count};
    std::string route = "G";
    for (int i=N-1; i!=0; i=parent[i])
        route = std::string(1,names[parent[i]])+"-"+route;
    return {route,cost[N-1],count};
}

int main() {
    std::cout << std::fixed << std::setprecision(6);
    // Hand checks: -.5, .143858, .143858, .2, 0 (contact).
    constexpr int segments[][2] = {{0,6}, {0,3}, {3,6}, {3,3}};
    for (const auto& e : segments)
        std::cout << names[e[0]] << names[e[1]] << " gap (m): "
                  << clearance(P[e[0]],P[e[1]],.80) << '\n';
    std::cout << "touch gap (m): " << clearance({-1,.8},{1,.8},.8) << '\n';
    // .80: 6 edges, S-X-W-Y-G, 4.407681 m.  .85: 4, S-X-A-W-B-Y-G, 5.650685 m.
    // 1.00: W touches the post. Only disconnected edges XA and BY remain.
    for (double radius : {.80,.85,1.00}) {
        const Result r = planning(radius);
        std::cout << "R=" << radius << "  edges=" << r.edges << "  "
                  << r.route << "  length=" << r.length << " m\n";
    }
}
