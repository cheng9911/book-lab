// C++17. Map body twist and wrench to the world. Units: m, s, N, rad.
#include <array>
#include <cmath>
#include <iostream>
#include <stdexcept>

using V = std::array<double,3>;
using Mat = std::array<V,3>; // rows
double dot(V a, V b) { return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; }
V add(V a, V b) { return {a[0]+b[0],a[1]+b[1],a[2]+b[2]}; }
V cross(V a, V b) {
    return {a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]};
}

struct Pair { V ws, vs, ms, fs; double body, world; };
Pair wrench_pair(const Mat& R, V p, V w, V v, V m, V f) {
    for (V u : {R[0],R[1],R[2],p,w,v,m,f})
        for (double x : u)
            if (!std::isfinite(x)) throw std::invalid_argument("nonfinite");
    for (int i=0; i<3; ++i)
        for (int j=0; j<3; ++j)
            if (std::abs(dot(R[i],R[j])-(i==j))>1e-9)
                throw std::invalid_argument("not orthogonal");
    if (std::abs(dot(cross(R[0],R[1]),R[2])-1)>1e-9)
        throw std::invalid_argument("not right handed");
    auto rotate = [&R](V x) -> V { return {dot(R[0],x),dot(R[1],x),dot(R[2],x)}; };
    V ws=rotate(w), fs=rotate(f);
    V vs=add(rotate(v),cross(p,ws)), ms=add(rotate(m),cross(p,fs));
    return {ws,vs,ms,fs,dot(w,m)+dot(v,f),dot(ws,ms)+dot(vs,fs)};
}

int main() {
    Mat R{{{0,-1,0},{1,0,0},{0,0,1}}};
    Pair r=wrench_pair(R,{0.2,0,0},{0,0,3},{0.6,0,0},{0,0,0},{10,0,0});
    std::cout << "world w, v, moment, force:\n";
    for (V u : {r.ws,r.vs,r.ms,r.fs})
        std::cout << u[0] << ' ' << u[1] << ' ' << u[2] << '\n';
    std::cout << "body W, world W, difference W: "
              << r.body << ' ' << r.world << ' ' << r.world-r.body << '\n';
}
