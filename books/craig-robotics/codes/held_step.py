for h in (0.5,1.0):
    y,v=0,1
    for i in range(9):
        print(h,i,y,v)
        a=-y-2*v
        y,v=y+h*v+h*h*a/2,v+h*a
