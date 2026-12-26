// C++17. Planar 2R, no stops or collisions. Lengths in mm.
#include <algorithm>
#include <cmath>
#include <iostream>
#include <stdexcept>
#include <vector>

struct Row { double q1, q2, error_mm; };
struct Result { const char* status; std::vector<Row> rows; };

Result two_link(double x, double y, double a=100, double b=100) {
    using namespace std;
    if (!isfinite(x) || !isfinite(y) || !isfinite(a) || !isfinite(b)
            || min(a,b) <= 0)
        throw invalid_argument("Finite inputs and positive lengths required");
    const double r = hypot(x,y);
    if (r == 0 && a == b) return {"q1 arbitrary, q2 = pi", {}};
    const double lo = abs(a-b), hi = a+b;
    if (r < lo-1e-12*hi || r > hi+1e-12*hi) return {"unreachable", {}};
    const double d = clamp(r, lo, hi);
    const double c = clamp((d*d-a*a-b*b)/(2*a*b), -1.0, 1.0);
    const double h = sqrt((hi-d)*(hi+d)*(d-lo)*(d+lo))/(2*a*b);
    Result result{"discrete", {}};
    for (double s : {h, -h}) {
        const double q2 = atan2(s,c);
        const double q1 = atan2(y,x)-atan2(b*s,a+b*c);
        const double dx = a*cos(q1)+b*cos(q1+q2)-x;
        const double dy = a*sin(q1)+b*sin(q1+q2)-y;
        result.rows.push_back({q1,q2,hypot(dx,dy)});
        if (h == 0) break;
    }
    return result;
}

int main() {
    const Result result = two_link(100,100);
    std::cout << result.status << '\n';
    for (const auto& row : result.rows)
        std::cout << row.q1 << ' ' << row.q2 << ' ' << row.error_mm << '\n';
}
