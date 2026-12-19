# 第4节 动力学与控制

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
