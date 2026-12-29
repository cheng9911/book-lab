# Peak speed, acceleration magnitude, force for a 2 kg slide
for T in (1.0, 0.5, 0.6):
    D = 0.1
    a = 6 * D / T**2
    print(1.5 * D / T, a, 2 * a)
