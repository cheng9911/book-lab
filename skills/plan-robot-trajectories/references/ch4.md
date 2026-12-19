# 多点轨迹与在线规划

## 哪些点必须在给定时刻经过

严格定时过点用插值，测量数据先区分噪声与硬约束，运行中目标频繁变化则讨论在线可达性。改变节点时刻会改变整条插值曲线的导数。

§4.1–4.3 比较幂基、正交基和三角基。§4.4 用速度或加速度作未知量构造三次样条，扩展至周期、附加边界、平滑和时间优化。§4.5 提高连续性，§4.6 改为逐周期更新状态。

**本章任务**　用三个点 0、1、0 检查自然样条的起点速度。若首尾必须从静止接入，就要重新选边界，不能只看图像是否穿过点。

## 4.1 全局多项式

全局多项式的系数由全部条件共同决定。点越多所需次数通常越高，数据扰动可能放大。

[展开教程与实验](lessons/4.1.md)

> 书页 151 · PDF 159 · Interpolation by Polynomial Functions

## 4.2 正交多项式

把幂基改成在指定内积下正交的基，可以减少拟合方程中的列相关。实际数据是否均匀、权重如何都会影响离散正交性。同次数、同一组独立插值条件下，换基不会改变理论上唯一的曲线。

> 书页 155 · PDF 163 · Orthogonal Polynomials

## 4.3 三角多项式

整圈数据可用公共基频与若干倍频的正弦、余弦展开。完整周期下各阶导数自然重复。采样点不足或不均匀时应检查配置矩阵的秩，尤其不要把首尾同一相位当成两条独立信息。

> 书页 164 · PDF 172 · Trigonometric Polynomials

## 4.4 三次样条

4n 个未知量，2n 个端值条件，2(n−1) 个一、二阶连续条件，仍缺两个标量条件。

[展开教程与实验](lessons/4.4.md)

> 书页 166 · PDF 174 · Cubic Splines

## 4.4.1 用节点速度解三次样条

每段用两端位置和速度恢复 Hermite 三次式。各段共用节点速度可保证一阶连续，令节点左右二阶导数相等就得到内部速度方程。首尾速度由用户指定后求解其余速度。

> 书页 169 · PDF 177 · Computation of the coefficients for assigned initial and final velocities

## 4.4.2 周期样条

若要求 C²，还需首尾速度和加速度一致，首尾未知量发生耦合。

[展开教程与实验](lessons/4.4.2.md)

> 书页 172 · PDF 180 · Periodic cubic splines

## 4.4.3 用节点加速度求解

把二阶导数当作分段线性函数，在每段积分两次并代入已知端点位置。节点速度匹配给出内部三对角方程，指定端速则在首末各给一行。两种未知量选法应给出同一条曲线。

> 书页 175 · PDF 183 · Cubic splines with assigned initial and final velocities: computation based on the accelerations

## 4.4.4 同时规定端速与端加速度

普通三次样条在完成所有过点和二阶连续条件后只剩两个自由度。若再规定四个端部导数，应增加可调节点或提高次数。通过引入辅助点求解时，需同时约束真实端点并复查辅助区间的过冲。

> 书页 177 · PDF 185 · Cubic splines with assigned initial and final velocities and accelerations

## 4.4.5 平滑样条

最小化加权残差平方和加 λ 倍的二阶导数平方积分。此写法中 λ 增大会更偏向平滑。

[展开教程与实验](lessons/4.4.5.md)

> 书页 180 · PDF 188 · Smoothing cubic splines

## 4.4.6 节点时间分配

检查相邻位移和时间差之比。自由时刻可试等间隔、弦长或弦长平方根分配，再根据超限段调整。

[展开教程与实验](lessons/4.4.6.md)

> 书页 188 · PDF 196 · Choice of the time instants and optimization of cubic splines

## 4.5 高连续性样条

通常只保证 C²。需要 C³ 可用四次配简单内节点，需要 C⁴ 可用五次。

[展开教程与实验](lessons/4.5.md)

> 书页 194 · PDF 202 · B-spline Functions for Trajectories with High Degree of Continuity

## 4.6 非线性在线滤波

速度和加速度受限时可考虑二阶。还需限制 jerk 时引入加速度状态，并对 jerk 进行决策。

[展开教程与实验](lessons/4.6.md)

> 书页 208 · PDF 216 · Nonlinear Filters for Optimal Trajectory Planning

## 4.6.1 三阶在线规划

每拍从位置、速度和加速度出发，选择满足下一步及后续制动要求的 jerk。靠近速度上界时，要在加速度降到零以前预留速度增量；仅把下一拍速度裁到上限会破坏积分关系。

> 书页 209 · PDF 217 · Online trajectory planner with velocity, acceleration and jerk constraints

## 4.6.2 二阶在线规划

允许加速度立即切换时，用剩余距离与制动距离比较来决定加速、保持或减速。若采样会跨过切换点，按步内剩余时间重新积分。不能把它当成带有限 jerk 的三阶滤波器。

> 书页 216 · PDF 224 · Online trajectory planner with velocity and acceleration constraints


## 章节测试

5 段三次样条，满足逐段两端位置和内点二阶连续后，还缺几个标量条件？

**参考答案**　2。20 个未知量减去 10 个端值和 8 个接头条件。

[返回索引](index.md)
