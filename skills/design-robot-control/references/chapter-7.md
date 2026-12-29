# 第7节 动力学

<!-- study:start -->
## 按问题精读

- [§7 从运动到力矩](readings/7.md)
- [§7.1 拉格朗日建模](readings/7.1.md)
- [§7.1.1 动能与惯量矩阵](readings/7.1.1.md)
- [§7.1.2 势能与重力方向](readings/7.1.2.md)
- [§7.1.3 运动方程中的速度项](readings/7.1.3.md)
- [§7.2 物理性质检查](readings/7.2.md)
- [§7.2.1 斜对称与能量守恒](readings/7.2.1.md)
- [§7.2.2 参数线性化](readings/7.2.2.md)
- [§7.3 用简单机构交叉校验](readings/7.3.md)
- [§7.3.1 直角坐标臂](readings/7.3.1.md)
- [§7.3.2 平面二连杆的耦合](readings/7.3.2.md)
- [§7.3.3 平行四边形与独立坐标](readings/7.3.3.md)
- [§7.4 动力学参数辨识](readings/7.4.md)
- [§7.5 牛顿欧拉双向递推](readings/7.5.md)
- [§7.5.1 连杆加速度](readings/7.5.1.md)
- [§7.5.2 递推的边界与投影](readings/7.5.2.md)
- [§7.5.3 递推与能量法对算](readings/7.5.3.md)
- [§7.6 正动力学与逆动力学](readings/7.6.md)
- [§7.7 时间缩放与转矩裕量](readings/7.7.md)
- [§7.8 操作空间等效惯量](readings/7.8.md)
- [§7.9 动态可操作度](readings/7.9.md)
<!-- study:end -->

## §7.2 能量结构

怎样发现科氏项实现有误？

对标准 Christoffel 构造，Ḃ−2C 斜对称，因此任意 x 满足 xᵀ(Ḃ−2C)x=0。

复核　用 q±εq̇ 中心差分求 Ḃ。C 的矩阵表示并不唯一，先对齐定义。

§7.2 · Notable Properties of Dynamic Model · 书页 257 · PDF 275

## §7.4 动力学辨识

为什么所有惯性参数未必能独立估计？

用已知运动构造力矩回归式 τ=Yπ。列相关时只能识别可观测的参数组合。

复核　改变激励再查秩。始终相关的列需换基，不能靠重复同一路径补足。

§7.4 · Dynamic Parameter Identification · 书页 280 · PDF 298

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 7 | Dynamics | 247 | 265 |
| 7.1 | Lagrange Formulation | 247 | 265 |
| 7.1.1 | Computation of Kinetic Energy | 249 | 267 |
| 7.1.2 | Computation of Potential Energy | 255 | 273 |
| 7.1.3 | Equations of Motion | 255 | 273 |
| 7.2 | Notable Properties of Dynamic Model | 257 | 275 |
| 7.2.1 | Skew-symmetry of Matrix Ḃ − 2C | 257 | 275 |
| 7.2.2 | Linearity in the Dynamic Parameters | 259 | 277 |
| 7.3 | Dynamic Model of Simple Manipulator Structures | 264 | 282 |
| 7.3.1 | Two-link Cartesian Arm | 264 | 282 |
| 7.3.2 | Two-link Planar Arm | 265 | 283 |
| 7.3.3 | Parallelogram Arm | 277 | 295 |
| 7.4 | Dynamic Parameter Identification | 280 | 298 |
| 7.5 | Newton–Euler Formulation | 282 | 300 |
| 7.5.1 | Link Accelerations | 285 | 303 |
| 7.5.2 | Recursive Algorithm | 286 | 304 |
| 7.5.3 | Example | 289 | 307 |
| 7.6 | Direct Dynamics and Inverse Dynamics | 292 | 310 |
| 7.7 | Dynamic Scaling of Trajectories | 294 | 312 |
| 7.8 | Operational Space Dynamic Model | 296 | 314 |
| 7.9 | Dynamic Manipulability Ellipsoid | 299 | 317 |
