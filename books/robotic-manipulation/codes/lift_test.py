"""Vertical lifting, SI. Each finger's gravity has been compensated."""
for a, pressure in [(0.2, 10), (0.5, 10), (1, 10), (1, 11)]:
    total = 0.8 * (10 + a)
    left = (total + 0.08 / 0.05) / 2
    right = total - left
    ul, ur = left + 0.1*a, right + 0.1*a
    margin = 0.5*pressure - max(abs(left), abs(right))
    print(ul, ur, margin, ul+ur-8-a, 0.05*(right-left)+0.08)
