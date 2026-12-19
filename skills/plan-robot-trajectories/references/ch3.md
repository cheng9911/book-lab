# 第3章 分段运动与限幅

书页 59–150 · PDF 67–158

## 哪些阶段真正存在

从速度曲线面积恢复位移，从加速度曲线面积恢复速度增量。先假定平台存在，再用剩余距离检验。平台消失时解另一组方程。

§3.1–3.3 直线和不同过渡形式。§3.4 分离位移符号、端速、在线计算和指定时长问题，图 3.18 给出一般流程。§3.5–3.6 提高连续性或改变分段次数。§3.7–3.11 按速度或加速度形状组合过渡。

## 思考与复算

把位移逐步降到零，记录匀速段与恒加速段的消失顺序。降低 V 到 A²/J 以下再试，观察长程也达不到 A 的情形。

## 原书小节定位

- §3.1　Linear Trajectory with Circular Blends · 书页 59 · PDF 67
- §3.2　Linear Trajectory with Parabolic Blends (Trapezoidal) · 书页 62 · PDF 70
- §3.2.1　Trajectory with preassigned acceleration · 书页 65 · PDF 73
- §3.2.2　Trajectory with preassigned acceleration and velocity · 书页 65 · PDF 73
- §3.2.3　Synchronization of several trapezoidal trajectories · 书页 66 · PDF 74
- §3.2.4　Trajectory through a sequence of points · 书页 67 · PDF 75
- §3.2.5　Displacement time of a trapezoidal trajectory · 书页 69 · PDF 77
- §3.2.6　Trajectory with assigned durations T and Ta · 书页 69 · PDF 77
- §3.2.7　Trajectory with non-null initial and final velocities · 书页 70 · PDF 78
- §3.3　Linear Trajectory with Polynomial Blends · 书页 76 · PDF 84
- §3.4　Trajectory with Double S Velocity Profile · 书页 79 · PDF 87
- §3.4.1　Computation of the trajectory for q1 > q0 · 书页 88 · PDF 96
- §3.4.2　Computation of the trajectory for q1 < q0 · 书页 90 · PDF 98
- §3.4.3　Double S with null initial and final velocities · 书页 90 · PDF 98
- §3.4.4　On-line computation of the double S trajectory · 书页 93 · PDF 101
- §3.4.5　Displacement time of a double S trajectory · 书页 101 · PDF 109
- §3.4.6　Double S trajectory with assigned duration of the different phases · 书页 102 · PDF 110
- §3.5　Fifteen Segments Trajectory · 书页 107 · PDF 115
- §3.6　Piecewise Polynomial Trajectory · 书页 117 · PDF 125
- §3.7　Modified Trapezoidal Trajectory · 书页 119 · PDF 127
- §3.8　Modified Sinusoidal Trajectory · 书页 124 · PDF 132
- §3.9　Modified Cycloidal Trajectory · 书页 127 · PDF 135
- §3.10　Constant Velocity/Acceleration Trajectories with Cycloidal or Harmonic Blends · 书页 133 · PDF 141
- §3.10.1　Constraints on the velocity profile · 书页 133 · PDF 141
- §3.10.2　Constraints on the acceleration profile · 书页 135 · PDF 143
- §3.10.3　Minimum-time trajectories · 书页 140 · PDF 148
- §3.11　Trajectories with Constant Acceleration and Cycloidal/Cubic Blends · 书页 144 · PDF 152

## 梯形与三角形 · trapezoidal

§3.2 · 书页 62 · PDF 70

**短行程怎么判断能否达到限速 V？**

对称、零端速且加速度幅值 A 时，加减速所需总距离 V²/A。距离 L 小于它，峰速只能到 √(AL)。

短程 T=2√(L/A)，长程 T=L/V+V/A。等号处匀速段为零。理想梯形不满足有限 jerk。

## 非零端速 · non-null initial

§3.2.7 · 书页 70 · PDF 78

**为什么不能直接套用静止起停的梯形公式？**

沿正向以 A 加速再减速、无匀速段时，峰速平方为 AL+(v₀²+v₁²)/2。

先验同向端速不超 V 且 L≥abs(v₁²−v₀²)/(2A)。不足时单调运动不可行。反向或受 jerk 限制须重算。

## 双 S 曲线 · double S

§3.4 · 书页 79 · PDF 87

**七段式 S 曲线的七段如何记？**

对称零端速情形，jerk 依次为 +J、0、−J、0、−J、0、+J。积分得分段线性加速度和连续速度。

中间的零对应匀速，两侧的零对应恒加速度。允许某些段时长为零，不能把负时长简单截为零。

## 反向运动 · negative displacement

§3.4.2 · 书页 90 · PDF 98

**如何把负位移转成正行程问题？**

取 σ=sign(q₁−q₀)，改用 x=σ(q−q₀)。速度、加速度和 jerk 都随 σ 变号，解出后逆变换。

不对称限值也要变换并交换上下界。零位移应单独处理，还要看初始运动状态。

## 短程双 S · double S

§3.4.3 · 书页 92 · PDF 100

**双 S 在未达限速时怎样判断能否达到 A？**

零端速、零端加速度、对称约束。若 L≥2A³/J² 可达 A，否则单个 jerk 上升段 tⱼ=(L/(2J))^(1/3)。

先用 V 判断有没有匀速段。低限速 V<A²/J 时，即使行程很长也达不到 A。

## 在线双 S · on-line computation

§3.4.4 · 书页 93 · PDF 101

**在线改目标时为何需要保留当前加速度？**

受 jerk 限制时加速度不能瞬时重置。下一周期的可达速度和所需制动距离都依赖当前加速度。

保存 q、v、a 和采样时间，先判能否刹停。已越过可行边界要报告超调或重新规划需求。

## 十五段运动律 · fifteen segments

§3.5 · 书页 107 · PDF 115

**怎样把双 S 再提高一阶连续性？**

用分段恒定的 snap 改变 jerk，让 jerk 逐渐建立和消退。典型完整形态有十五段。

新的时间参数会挤占原有平台。逐段积分并重验位移，尤其检查短行程的退化。

## 4-3-4 拼接 · piecewise polynomial

§3.6 · 书页 117 · PDF 125

**两段四次夹一段三次，共有多少系数？**

5+4+5=14。可用六个段端位置条件、首尾各两个导数条件和两个接头各两项导数连续条件闭合。

这是一个 C² 约束计数方案。各段时长先固定为正，再检查方程秩和接头残差。

## 修正型运动律 · modified trapezoidal

§3.7 · 书页 119 · PDF 127

**修正梯形、修正正弦和修正摆线有什么共同设计思路？**

把加速度的建立、保持、过零和回落拆开设计，以不同过渡段改变峰值与频谱。

与普通梯形比较时同时列出总时间、峰加速度、RMS 和接头连续阶。曲线更圆滑仍可能需要更高峰值。
