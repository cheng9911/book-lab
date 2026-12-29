# Calibrated +90 deg frame. Millimetres.
for x, y in [(40,20), (40,-20), (0,0)]:
    X, Y = 300-y, 100+x
    print(X, Y, Y-100, 300-X)
