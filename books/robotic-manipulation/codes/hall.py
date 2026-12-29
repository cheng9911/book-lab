"""Hall words with 1-based indices. Row zero is a sentinel."""
m, order = 2, 5
h = [(0, 0, 0)] + [(1, 0, 0)] * m
for k in range(2, order+1):
    stop = len(h)
    for i in range(1, stop):
        for j in range(i+1, stop):
            if h[i][0]+h[j][0] == k and h[j][1] <= i:
                h.append((k, i, j))
for idx, row in enumerate(h[1:], 1):
    print(idx, *row)
