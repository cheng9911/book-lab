// C++11. All columns dimensionless.
#include <iostream>
#include <initializer_list>
int main() {
    for(double s : {1., 0.5, 0.1, 0.01})
        std::cout << s << ' ' << s*s << ' ' << s*s*s << ' '
                  << s*s*s*s << ' ' << s*s*s*s*s << '\n';
}
