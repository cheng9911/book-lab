# 分段运动与限幅

## 哪些阶段真正存在

从速度曲线面积恢复位移，从加速度曲线面积恢复速度增量。先假定平台存在，再用剩余距离检验。平台消失时解另一组方程。

§3.1–3.3 直线和不同过渡形式。§3.4 分离位移符号、端速、在线计算和指定时长问题，图 3.18 给出一般流程。§3.5–3.6 提高连续性或改变分段次数。§3.7–3.11 按速度或加速度形状组合过渡。

**本章任务**　把位移逐步降到零，记录匀速段与恒加速段的消失顺序。降低 V 到 A²/J 以下再试，观察长程也达不到 A 的情形。

## 3.1 直线段与圆形过渡

在时间与位移图上，以圆形过渡连接两条不同斜率的直线，使接点斜率匹配。图上的两轴量纲不同，构造时的尺度会影响过渡参数。应回到时间变量检查加速度，而不能把这里的圆直接当作刀具圆弧。

> 书页 59 · PDF 67 · Linear Trajectory with Circular Blends

## 3.2 梯形与三角形

静止起停、加减速幅值相同且允许瞬时切换。加速与刹车各占一个面积为 V²/(2A) 的三角形。V 为 200 mm/s、A 为 500 mm/s² 时，两侧各走 40 mm。 走 80 mm 刚好达速，走 100 mm 可以匀速 0.1 s。走 20 mm 时峰速只能到 √(AD) = 100 mm/s。

[展开教程与实验](lessons/3.2.md)

> 书页 62 · PDF 70 · Linear Trajectory with Parabolic Blends (Trapezoidal)

## 3.2.1 已知加速度

若单侧加速用时 U，固定总时长 T，休止到休止的位移为 A U(T−U)。取二次方程较小的根，确保 U 不大于 T/2。若判别式 T²−4D/A 为负，给定时间内无法完成。

> 书页 65 · PDF 73 · Trajectory with preassigned acceleration

## 3.2.2 同时给定加速度与速度上限

先由加速度决定无巡航候选峰速。超过速度界时，预留两侧加减速距离，剩下的部分才以限速运行。若给定总时长短于这个最快结果，应直接报告约束冲突。

> 书页 65 · PDF 73 · Trajectory with preassigned acceleration and velocity

## 3.2.3 多条梯形的同步

分别求各轴最快时间，再以最大值为共同结束时刻。只要共同结束，各轴可以保留不同加速比例。若必须走直线，还要使所有轴的归一化切换时刻相同，并按公共进度重新分配限值。

> 书页 66 · PDF 74 · Synchronization of several trapezoidal trajectories

## 3.2.4 连续路点

为每个路点安排通过速度，再逐段计算是否有足够长度完成速度变化。若下一段很短，其可接受的入口速度要反馈到上一段。先做一次由终点向起点的制动检查，可以提前发现冲突。

> 书页 67 · PDF 75 · Trajectory through a sequence of points

## 3.2.5 位移时间

对给定 V、A，分界距离为 V²/A。短行程时间随距离平方根增加，长行程时间随距离线性增加。分界处两式给出相同的 2V/A，可用作单元测试。

> 书页 69 · PDF 77 · Displacement time of a trapezoidal trajectory

## 3.2.6 指定总时长与加速时长

设两侧各加减速 U 秒。峰速为 D/(T−U)，加速度幅值为 D/[U(T−U)]。先验 0<U≤T/2，再分别验两个峰值。U 趋近零时，峰速逼近平均速度而加速度没有有限上界。

> 书页 69 · PDF 77 · Trajectory with assigned durations T and Ta

## 3.2.7 非零端速

沿正向以 A 加速再减速、无匀速段时，峰速平方为 AL+(v₀²+v₁²)/2。

[展开教程与实验](lessons/3.2.7.md)

> 书页 70 · PDF 78 · Trajectory with non-null initial and final velocities

## 3.3 多项式过渡

将恒速段的两端换成多项式过渡，接点位置和速度由原直线给出。若要求加速度也连续，直线侧的零加速度就是额外边界条件。过渡长度改变后要重新核算中段长度，避免侵占相邻段。

> 书页 76 · PDF 84 · Linear Trajectory with Polynomial Blends

## 3.4 双 S 曲线

静止起停、对称最快双 S，速度、加速度、加加速度上限依次为 200 mm/s、500 mm/s²、5000 mm/s³。加速和刹车各用 0.5 s，平均速度都是 100 mm/s，合计用完 100 mm。 50 mm 和 100 mm 都没有匀速段，峰速却分别约为 135.08 和 200 mm/s。走 120 mm 时多出 20 mm，能匀速 0.1 s。

[展开教程与实验](lessons/3.4.md)

> 书页 79 · PDF 87 · Trajectory with Double S Velocity Profile

## 3.4.1 正向双 S 的一般端速

目标速度变化量小于 A²/J 时，加速度来不及建立平顶。对起点到候选峰速、峰速到终点分别做判断。两侧距离各为平均端速乘该侧时长，剩余距离决定巡航；负剩余量需降低候选峰速。

> 书页 88 · PDF 96 · Computation of the trajectory for q1 > q0

## 3.4.2 反向运动

取 σ=sign(q₁−q₀)，改用 x=σ(q−q₀)。速度、加速度和 jerk 都随 σ 变号，解出后逆变换。

[展开教程与实验](lessons/3.4.2.md)

> 书页 90 · PDF 98 · Computation of the trajectory for q1 < q0

## 3.4.3 短程双 S

沿用 100 mm 临界双 S 的加速与刹车时序，即使取消匀速仍会走 100 mm。在这组限值下，先比较达速所需行程，再检查是否还能达到加速度上限。未达限速且 D < 2A³/J² 时，单条斜坡用时 Tⱼ = (D/(2J))^(1/3)。 静止起停且限值对称，V = 200 mm/s、A = 500 mm/s²、J = 5000 mm/s³。10 mm 刚触及 A，5 mm 只到约 396.85 mm/s²。两者都只有四段斜坡，峰速分别为 50 和约 31.50 mm/s。

[展开教程与实验](lessons/3.4.3.md)

> 书页 90 · PDF 98 · Double S with null initial and final velocities

## 3.4.4 在线双 S

受 jerk 限制时加速度不能瞬时重置。下一周期的可达速度和所需制动距离都依赖当前加速度。

[展开教程与实验](lessons/3.4.4.md)

> 书页 93 · PDF 101 · On-line computation of the double S trajectory

## 3.4.5 双 S 位移时间

对称运动总时长为两倍单侧加速时间再加巡航时间。极短行程、达到加速度但不巡航、达到限速三段分别呈立方根、带偏移的平方根和线性关系。优化节拍前先辨认当前属于哪条分支。

> 书页 101 · PDF 109 · Displacement time of a double S trajectory

## 3.4.6 指定双 S 分段时长

已知总时间 T、加速侧总时长 U、单个 jerk 斜坡宽 r，可依次反求峰速 D/(T−U)、峰加速度 vₚ/(U−r)、jerk 峰值 aₚ/r。先保证 0<2r≤U 且 2U≤T，再检查设备三个上限。

> 书页 102 · PDF 110 · Double S trajectory with assigned duration of the different phases

## 3.5 十五段运动律

用分段恒定的 snap 改变 jerk，让 jerk 逐渐建立和消退。典型完整形态有十五段。

[展开教程与实验](lessons/3.5.md)

> 书页 107 · PDF 115 · Fifteen Segments Trajectory

## 3.6 4-3-4 拼接

5+4+5=14。可用六个段端位置条件、首尾各两个导数条件和两个接头各两项导数连续条件闭合。

[展开教程与实验](lessons/3.6.md)

> 书页 117 · PDF 125 · Piecewise Polynomial Trajectory

## 3.7 修正型运动律

把加速度的建立、保持、过零和回落拆开设计，以不同过渡段改变峰值与频谱。

[展开教程与实验](lessons/3.7.md)

> 书页 119 · PDF 127 · Modified Trapezoidal Trajectory

## 3.8 修正正弦

通过不同长度的正弦片段组织加速度，使其平顺起落并重新分配峰值。连接时检查每段相位与频率，函数值相同并不意味着斜率相同。把各段按真实时长积分，核对运动末端的速度与位移。

> 书页 124 · PDF 132 · Modified Sinusoidal Trajectory

## 3.9 修正摆线

在摆线基础上分配过渡与主体区间，改变速度集中程度。半周期、整周期的相位不能混用。先画出归一化加速度面积，再检查正负面积是否抵消，最后检查峰值与运动时间。

> 书页 127 · PDF 135 · Modified Cycloidal Trajectory

## 3.10 匀速或匀加速段的光滑连接

将主体规律与摆线或谐波过渡分开，接口必须同时传递位置和速度，若追求二阶连续还要传递加速度。设计过渡后重新算主体段的有效长度，不能简单把过渡叠加到原节拍外。

> 书页 133 · PDF 141 · Constant Velocity/Acceleration Trajectories with Cycloidal or Harmonic Blends

## 3.10.1 速度轮廓约束

先固定速度上限、过渡时长和中段可能的巡航速度。对速度曲线积分，比较总面积与要求位移。若过渡区本身的面积已经过大，则原先的峰速假设不可行。

> 书页 133 · PDF 141 · Constraints on the velocity profile

## 3.10.2 加速度轮廓约束

给出加速度形状后，正向面积必须等于所需增速，反向面积负责消除这部分增速。再对速度积分检查位移。只要求整段加速度积分为零，只能保证回到初始速度。

> 书页 135 · PDF 143 · Constraints on the acceleration profile

## 3.10.3 最短时间的候选

在给定过渡形式内枚举会触及的限值与会消失的阶段。对每个候选求时长，剔除负时长和越界解后比较。这样的最优性受所选曲线族约束，不能直接推广到任意控制输入。

> 书页 140 · PDF 148 · Minimum-time trajectories

## 3.11 恒加速度与摆线或三次过渡

主段保留恒加速度，过渡区控制从零加速度进入和退出平台的方式。用局部时间逐段积分，把上一段末值作为下一段初值。对比两种过渡时同时记录峰值、总时间与接头 jerk。

> 书页 144 · PDF 152 · Trajectories with Constant Acceleration and Cycloidal/Cubic Blends


## 章节测试

对称双 S 中 A=500、J=5000，恰好触及 A 所需的最小距离是多少 mm？假设速度不限。

**参考答案**　10。两倍 A 的三次方除以 J 的平方，得到 10。

[返回索引](index.md)
