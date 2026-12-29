// C++11. One-based indices with a sentinel at zero.
#include <vector>
#include <iostream>
struct Word { int len, left, right; };
int main() {
    const int m = 2, order = 5;
    std::vector<Word> h(m+1, Word{1,0,0});
    for(int k=2; k<=order; ++k) {
        int n = static_cast<int>(h.size());
        for(int i=1; i<n; ++i)
            for(int j=i+1; j<n; ++j)
                if(h[i].len+h[j].len==k && h[j].left<=i)
                    h.push_back({k,i,j});
    }
    for(int i=1; i<static_cast<int>(h.size()); ++i)
        std::cout << i << ' ' << h[i].len << ' ' << h[i].left
                  << ' ' << h[i].right << '\n';
}
