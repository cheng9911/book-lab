#include <iostream>
int main() {
    const double points[][2] = {{40,20},{40,-20},{0,0}};
    for (const auto& p : points) {
        double X=300-p[1], Y=100+p[0];
        std::cout << X << " " << Y << " " << Y-100 << " " << 300-X << "\n";
    }
}
