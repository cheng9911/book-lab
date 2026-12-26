// 平面串联均匀杆。q 为逆时针相对角。输入 m, kg, rad, s, N，返回 N·m。
// 示例 planar_rnea({1,1}, {2,2}, {0,0}, {0,0}, {0,0}, 3)
#include <cmath>
#include <stdexcept>
#include <vector>

using Vec = std::vector<double>;
Vec planar_rnea(const Vec& L,const Vec& m,const Vec& q,
                const Vec& dq,const Vec& ddq,double P,double g=9.81) {
    const auto n = q.size();
    if (!n || !std::isfinite(P) || !std::isfinite(g) || g<0)
        throw std::invalid_argument("invalid load, gravity or size");
    for (const auto* v : {&L,&m,&q,&dq,&ddq}) {
        if (v->size()!=n) throw std::invalid_argument("size");
        for (double x : *v)
            if (!std::isfinite(x)) throw std::invalid_argument("non-finite");
    }
    struct Row { double x,y,bx,by,spin; };
    std::vector<Row> rows;
    double th=0, w=0, alpha=0, ax=0, ay=g;
    for (std::size_t i=0; i<n; ++i) {
        if (L[i]<=0 || m[i]<=0) throw std::invalid_argument("length or mass");
        th+=q[i]; w+=dq[i]; alpha+=ddq[i];
        const double x=L[i]*std::cos(th), y=L[i]*std::sin(th);
        const double dx=-alpha*y-w*w*x, dy=alpha*x-w*w*y;
        rows.push_back({x,y,m[i]*(ax+dx/2),m[i]*(ay+dy/2),m[i]*L[i]*L[i]*alpha/12});
        ax+=dx; ay+=dy;
    }
    // 世界坐标，P 正值表示环境向下压，需求向上
    Vec tau(n);
    double fx=0, fy=P, moment=0;
    for (std::size_t i=n; i-- > 0;) {
        const auto& b=rows[i];
        moment+=b.x*fy-b.y*fx+(b.x*b.by-b.y*b.bx)/2+b.spin;
        fx+=b.bx; fy+=b.by;
        tau[i]=moment;
    }
    return tau;
}
