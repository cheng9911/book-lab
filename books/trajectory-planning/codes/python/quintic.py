from math import isfinite
def quintic(D, T, t):
    if not all(map(isfinite,(D,T,t))) or T<=0 or not 0<=t<=T:
        raise ValueError("require T>0 and 0<=t<=T")
    u=t/T
    return (D*u**3*(10-15*u+6*u*u), 30*D*u*u*(1-u)**2/T,
            60*D*u*(1-u)*(1-2*u)/T**2,60*D*(1-6*u+6*u*u)/T**3)
if __name__ == '__main__':
    print(quintic(100,1.2,0.6))
