# 第4节 动力学与控制

<!-- study:start -->
## 按问题精读

- [§4 让同一台机械臂按时抵达](readings/4.md)
- [§4.1 输入力矩、关节轨迹和初始状态](readings/4.1.md)
- [§4.2 为什么从能量就能算驱动力矩](readings/4.2.md)
- [§4.2.1 球摆的两个广义坐标](readings/4.2.1.md)
- [§4.2.2 同一根杆为何有几种不同的惯量](readings/4.2.2.md)
- [§4.2.3 双杆动能里为什么有交叉项](readings/4.2.3.md)
- [§4.2.4 随体坐标里为什么多了一个叉积](readings/4.2.4.md)
- [§4.3 从单个刚体到整条开链](readings/4.3.md)
- [§4.3.1 从连杆高度得到势能和重力补偿](readings/4.3.1.md)
- [§4.3.2 加速度为零为何仍要给电机力矩](readings/4.3.2.md)
- [§4.3.3 用指数积重用几何模型来算惯量](readings/4.3.3.md)
- [§4.4 误差小、能回去、回得快是三件事](readings/4.4.md)
- [§4.4.1 从定义读出稳定性承诺](readings/4.4.1.md)
- [§4.4.2 直接法 · 用一条能量不等式包住所有轨迹](readings/4.4.2.md)
- [§4.4.3 间接法 · 为什么零特征值不能直接判稳定](readings/4.4.3.md)
- [§4.4.4 阻尼振子 · 能量导数为零的一刻](readings/4.4.4.md)
- [§4.4.5 LaSalle 原理 · 从暂时不耗能到最终停在哪里](readings/4.4.5.md)
- [§4.5 从位置保持到轨迹跟踪](readings/4.5.md)
- [§4.5.1 拿到参考轨迹先检查什么](readings/4.5.1.md)
- [§4.5.2 计算力矩法如何把误差变成二阶系统](readings/4.5.2.md)
- [§4.5.3 PD 控制 · 定点与跟踪为什么要分开证明](readings/4.5.3.md)
- [§4.5.4 工作空间控制 · 让工具走直线](readings/4.5.4.md)
- [§4.6 受约束的机械臂 · 动作和接触力分开算](readings/4.6.md)
- [§4.6.1 如何把受限运动写成更少的坐标](readings/4.6.1.md)
- [§4.6.2 同时跟踪槽内位置和槽壁压力](readings/4.6.2.md)
- [§4.6.3 双杆沿直槽 · 用一列速度核对反力](readings/4.6.3.md)
- [§4.7 把力矩、能量与跟踪误差串成一条核查路线](readings/4.7.md)
- [§4.8 怎样比较两篇机器人控制论文](readings/4.8.md)
- [§4.9 动力学与控制十二题 · 从摆到约束力](readings/4.9.md)
<!-- study:end -->

## §4.2 拉格朗日方程

为什么先写能量可以减少未知约束力？

用独立广义坐标把理想约束纳入参数化，令 L=T−U，再算 d/dt(∂L/∂q̇)−∂L/∂q=τ。

复核　无输入无耗散时检查总机械能。存在闭链约束时要消元或引入乘子。

§4.2 · Lagrange’s Equations · 书页 156 · PDF 174

## §4.4 稳定性证明

能量导数非正为何不自动说明收敛到目标？

系统可停留在导数为零的非平凡不变集内。要在适当的有界正不变区域内找出该集合中最大的轨迹不变部分。

复核　构造无阻尼振子，能量为常数却持续运动。再加入阻尼并检查零速度集合。

§4.4 · Lyapunov Stability Theory · 书页 179 · PDF 197

## §4.6 约束控制

完整刚性约束如何限制关节加速度？

对 h(q)=0 求导得 Aq̇=0，再求导得 Aq̈=−Ȧq̇。反力落在 Aᵀ 的像中。

复核　忽略右侧曲率项会在弯曲约束面产生漂移。分别记录位置和速度残差。

§4.6 · Control of Constrained Manipulators · 书页 200 · PDF 218

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 4 | Robot Dynamics and Control | 155 | 173 |
| 4.1 | Introduction | 155 | 173 |
| 4.2 | Lagrange’s Equations | 156 | 174 |
| 4.2.1 | Basic formulation | 157 | 175 |
| 4.2.2 | Inertial properties of rigid bodies | 160 | 178 |
| 4.2.3 | Example: Dynamics of a two-link planar robot | 164 | 182 |
| 4.2.4 | Newton-Euler equations for a rigid body | 165 | 183 |
| 4.3 | Dynamics of Open-Chain Manipulators | 168 | 186 |
| 4.3.1 | The Lagrangian for an open-chain robot | 168 | 186 |
| 4.3.2 | Equations of motion for an open-chain manipulator | 169 | 187 |
| 4.3.3 | Robot dynamics and the product of exponentials formula | 175 | 193 |
| 4.4 | Lyapunov Stability Theory | 179 | 197 |
| 4.4.1 | Basic definitions | 179 | 197 |
| 4.4.2 | The direct method of Lyapunov | 181 | 199 |
| 4.4.3 | The indirect method of Lyapunov | 184 | 202 |
| 4.4.4 | Examples | 185 | 203 |
| 4.4.5 | Lasalle’s invariance principle | 188 | 206 |
| 4.5 | Position Control and Trajectory Tracking | 189 | 207 |
| 4.5.1 | Problem description | 190 | 208 |
| 4.5.2 | Computed torque | 190 | 208 |
| 4.5.3 | PD control | 193 | 211 |
| 4.5.4 | Workspace control | 195 | 213 |
| 4.6 | Control of Constrained Manipulators | 200 | 218 |
| 4.6.1 | Dynamics of constrained systems | 200 | 218 |
| 4.6.2 | Control of constrained manipulators | 201 | 219 |
| 4.6.3 | Example: A planar manipulator moving in a slot | 203 | 221 |
| 4.7 | Summary | 206 | 224 |
| 4.8 | Bibliography | 207 | 225 |
| 4.9 | Exercises | 208 | 226 |
