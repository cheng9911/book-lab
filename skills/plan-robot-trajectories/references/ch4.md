# 第4章 多点轨迹与在线规划

书页 151–219 · PDF 159–227

## 哪些点必须在给定时刻经过

严格定时过点用插值，测量数据先区分噪声与硬约束，运行中目标频繁变化则讨论在线可达性。改变节点时刻会改变整条插值曲线的导数。

§4.1–4.3 比较幂基、正交基和三角基。§4.4 用速度或加速度作未知量构造三次样条，扩展至周期、附加边界、平滑和时间优化。§4.5 提高连续性，§4.6 改为逐周期更新状态。

## 思考与复算

用三个点 0、1、0 检查自然样条的起点速度。若首尾必须从静止接入，就要重新选边界，不能只看图像是否穿过点。

## 原书小节定位

- §4.1　Interpolation by Polynomial Functions · 书页 151 · PDF 159
- §4.2　Orthogonal Polynomials · 书页 155 · PDF 163
- §4.3　Trigonometric Polynomials · 书页 164 · PDF 172
- §4.4　Cubic Splines · 书页 166 · PDF 174
- §4.4.1　Computation of the coefficients for assigned initial and final velocities · 书页 169 · PDF 177
- §4.4.2　Periodic cubic splines · 书页 172 · PDF 180
- §4.4.3　Cubic splines with assigned initial and final velocities: computation based on the accelerations · 书页 175 · PDF 183
- §4.4.4　Cubic splines with assigned initial and final velocities and accelerations · 书页 177 · PDF 185
- §4.4.5　Smoothing cubic splines · 书页 180 · PDF 188
- §4.4.6　Choice of the time instants and optimization of cubic splines · 书页 188 · PDF 196
- §4.5　B-spline Functions for Trajectories with High Degree of Continuity · 书页 194 · PDF 202
- §4.6　Nonlinear Filters for Optimal Trajectory Planning · 书页 208 · PDF 216
- §4.6.1　Online trajectory planner with velocity, acceleration and jerk constraints · 书页 209 · PDF 217
- §4.6.2　Online trajectory planner with velocity and acceleration constraints · 书页 216 · PDF 224

## 全局多项式 · polynomial interpolation

§4.1 · 书页 151 · PDF 159

**为什么加了一个插值点，远处曲线也变了？**

全局多项式的系数由全部条件共同决定。点越多所需次数通常越高，数据扰动可能放大。

检查点间振荡和端部超调。更换正交基有助于数值计算，但同一个唯一插值多项式的形状不会因此改变。

## 三次样条 · cubic spline

§4.4 · 书页 166 · PDF 174

**n 段三次样条插值且内点 C²，还缺几个条件？**

4n 个未知量，2n 个端值条件，2(n−1) 个一、二阶连续条件，仍缺两个标量条件。

按物理边界选夹持端速、自然边界或周期条件。自然边界给零端加速度，未指定零端速。

## 周期样条 · periodic cubic

§4.4.2 · 书页 172 · PDF 180

**循环运行只令首尾位置相同够吗？**

若要求 C²，还需首尾速度和加速度一致，首尾未知量发生耦合。

将周期末和下一周期初放到同一时间轴。普通三对角算法若忽略角上的非零项会破坏接缝。

## 平滑样条 · smoothing cubic

§4.4.5 · 书页 180 · PDF 188

**测量点有噪声，如何在贴合与平滑间权衡？**

最小化加权残差平方和加 λ 倍的二阶导数平方积分。此写法中 λ 增大会更偏向平滑。

控制点权重与平滑参数作用不同。硬性过点用等式约束，且核对所用库的参数方向。

## 节点时间分配 · centripetal

§4.4.6 · 书页 188 · PDF 196

**经过同一组点，怎样改善局部速度过高？**

检查相邻位移和时间差之比。自由时刻可试等间隔、弦长或弦长平方根分配，再根据超限段调整。

每次更改时刻都要重新解样条。若重复点表示停歇，不能让弦长规则分配出零时长。

## 高连续性样条 · B-spline

§4.5 · 书页 194 · PDF 202

**一般三次 B 样条在简单内节点能保证 jerk 连续吗？**

通常只保证 C²。需要 C³ 可用四次配简单内节点，需要 C⁴ 可用五次。

还要匹配边界导数及时间律。升次数后重复节点仍会降低连续阶。

## 非线性在线滤波 · nonlinear filter

§4.6 · 书页 208 · PDF 216

**二阶和三阶在线规划器怎么选？**

速度和加速度受限时可考虑二阶。还需限制 jerk 时引入加速度状态，并对 jerk 进行决策。

跟踪新命令时测量滞后、超调及约束切换后的状态。在线跟踪不自动保证逐个按时穿过路点。
