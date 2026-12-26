"""§11.4.2、§11.4.2.2、练习 11.9/11.11。Python 3：python control.py
平面 2R，x 向右、y 向上，逆时针为正，肘角相对上臂。SI，角用 rad。
刚性、无摩擦、无接触、未限幅。只算一个瞬间，不把算例当作实机指令。
"""
from math import cos, sin, pi, isfinite


def dynamics(q, v, mass_scale=1.0):
    """M(q) ddq + h(q,v) = tau。M 只存对称阵三项 (M11,M12,M22)。"""
    q1, q2 = q
    v1, v2 = v
    if not all(map(isfinite, (q1, q2, v1, v2, mass_scale))) or mass_scale <= 0:
        raise ValueError("Finite state and positive mass scale required")
    m1, m2 = 3 * mass_scale, 2 * mass_scale
    L1, r1, r2, g = 1., .5, .5, 9.81
    # I1, I2 已绕近端关节轴给出。只改质量，暂不改题给惯量。
    I1, I2 = 2., 1.
    if I1 <= m1*r1*r1 or I2 <= m2*r2*r2:
        raise ValueError("Link inertia about its mass centre must be positive")
    a = m2 * L1 * r2
    c, s = a * cos(q2), a * sin(q2)
    M = I1 + I2 + m2*L1*L1 + 2*c, I2 + c, I2
    # 第二杆绝对角是 q1+q2。速度项和重力项都随质量估计改变。
    b1, b2 = -s*(2*v1*v2 + v2*v2), s*v1*v1
    g2 = g * m2*r2*cos(q1+q2)
    g1 = g * (m1*r1 + m2*L1)*cos(q1) + g2
    return M, (b1+g1, b2+g2)


def torque(M, h, a):
    """给定关节加速度，返回两个请求转矩，N m。h=(0,0) 时给净转矩。"""
    A, B, D = M
    return A*a[0] + B*a[1] + h[0], B*a[0] + D*a[1] + h[1]


def acceleration(M, h, tau):
    """由真实驱动力矩恢复角加速度。消去第二行的第一个未知量。"""
    A, B, D = M
    if not (A > 0 and D > 0 and D - B*B/A > 1e-12*D):
        raise ValueError("Ill-conditioned or indefinite inertia")
    u1, u2 = tau[0]-h[0], tau[1]-h[1]
    a2 = (u2 - B*u1/A) / (D - B*B/A)
    return (u1 - B*a2)/A, a2


def control(q, v, qd, vd, ad, mass_scale=1.0):
    """式 11.37，Kp = 4/s²，Kd = 4/s，Ki = 0。在实际状态上求估计模型。"""
    if not all(map(isfinite, (*qd, *vd, *ad))) or any(len(x) != 2 for x in (qd, vd, ad)):
        raise ValueError("Three finite two-joint reference vectors required")
    ac = tuple(ad[i] + 4*(qd[i]-q[i]) + 4*(vd[i]-v[i]) for i in range(2))
    Mhat, hhat = dynamics(q, v, mass_scale)
    return ac, torque(Mhat, hhat, ac)


def show(name, values):
    print(name, " ".join(f"{x: .6f}" for x in values))


if __name__ == "__main__":
    # §11.4.2，初速零，重力已补偿。净转矩 (4,0) 不等于电机总转矩。
    # q2 = 0, 90, 180 度时 ddq 分别为 (4/3,-8/3)、(1,-1)、(4/3,0)。
    for angle in (0, pi/2, pi):
        M, _ = dynamics((0, angle), (0, 0))
        show("q2 | M11 M12 M22", (angle, *M))
        show("net for ddq=(1,0)", torque(M, (0, 0), (1, 0)))
        show("ddq for net=(4,0)", acceleration(M, (0, 0), (4, 0)))
    # §11.4.2.2，位置误差 (.1,0)，速度误差为零，参考加速度 (.6,0)。
    q, v = (0, pi/2), (.2, -.1)
    M, h = dynamics(q, v)  # 两次试验中真实对象保持不变。
    show("true h", h)       # (34.365, .04) N m
    for scale in (1., 1.2):
        ac, tau = control(q, v, (.1, pi/2), v, (.6, 0), scale)
        actual = acceleration(M, h, tau)
        show("model scale | ac", (scale, *ac))
        show("tau (N m)", tau)
        show("actual ddq (rad/s^2)", actual)
        show("actual - ac (rad/s^2)", (actual[0]-ac[0], actual[1]-ac[1]))
        back = torque(M, h, actual)
        show("balance residual (N m)", (back[0]-tau[0], back[1]-tau[1]))
    # 手算核对：模型准确时 tau=(39.365,1.04)，ddq=(1,0)。
    # 只把估计质量提高 20% 时 tau=(46.638,1.048)，ddq=(2.81625,-1.80825)。
    # 两次动力学回代残差都应接近零。后者仍有加速度偏差，不能混淆两种检查。
