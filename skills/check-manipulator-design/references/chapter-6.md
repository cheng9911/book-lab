# 第6节 机械臂动力学

## §6.3 移轴定理

质心惯量能直接用于关节轴吗？

先把惯量旋转到同一基。质心偏置 r 时增加 m[(rᵀr)I−rrᵀ]。

复核　沿偏置方向的转动惯量增量应为零。

§6.3 · Mass Distribution · 书页 167 · PDF 175

## §6.5 牛顿欧拉递推

外推和内推各传递什么？

向外传递角速度、角加速度和线加速度以求惯性力，再向内累计邻杆作用和力矩，投影到关节轴。

复核　单杆静止时绕铰点验算重力矩，检查重力是否重复施加。

§6.5 · Iterative Newton-Euler Dynamic Formulation · 书页 173 · PDF 181

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 6 | Manipulator dynamics | 165 | 173 |
| 6.1 | Introduction | 165 | 173 |
| 6.2 | Acceleration Of A Rigid Body | 166 | 174 |
| 6.3 | Mass Distribution | 167 | 175 |
| 6.5 | Iterative Newton-Euler Dynamic Formulation | 173 | 181 |
| 6.7 | An Example Of Closed-Form Dynamic Equations | 177 | 185 |
| 6.9 | Lagrangian Formulation Of Manipulator Dynamics | 182 | 190 |
| 6.10 | Formulating Manipulator Dynamics In Cartesian Space | 185 | 193 |
| 6.11 | Inclusion Of Nonrigid Body Effects | 188 | 196 |
| 6.12 | Dynamic Simulation | 189 | 197 |
| 6.13 | Computational Considerations | 190 | 198 |
