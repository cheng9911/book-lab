# 第8节 开链动力学

## §8.3 递推逆动力学

已知一条关节轨迹时如何求力矩？

由基座向末端传递速度、加速度，再由末端向基座回传惯性和负载扳手，各轴投影得到广义力。

复核　令速度加速度为零，先核对重力和外载力矩的符号。

§8.3 · Newton–Euler Inverse Dynamics · 书页 289 · PDF 309

## §8.5 正动力学

逆动力学程序如何帮助求加速度？

零加速度调用得到偏置。消去速度、重力、外力后逐个施加单位加速度得到惯量阵的列，再解线性方程。

复核　把所得加速度送回原逆动力学。若力矩不符，查外载是否重复计入。

§8.5 · Forward Dynamics of Open Chains · 书页 296 · PDF 316

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 8 | Dynamics of Open Chains | 269 | 289 |
| 8.1 | Lagrangian Formulation | 270 | 290 |
| 8.1.1 | Basic Concepts and Motivating Examples | 270 | 290 |
| 8.1.2 | General Formulation | 275 | 295 |
| 8.1.3 | Understanding the Mass Matrix | 277 | 297 |
| 8.1.4 | Lagrangian Dynamics vs. Newton–Euler Dynamics | 279 | 299 |
| 8.2 | Dynamics of a Single Rigid Body | 281 | 301 |
| 8.2.1 | Classical Formulation | 281 | 301 |
| 8.2.2 | Twist–Wrench Formulation | 286 | 306 |
| 8.2.3 | Dynamics in Other Frames | 288 | 308 |
| 8.3 | Newton–Euler Inverse Dynamics | 289 | 309 |
| 8.3.1 | Derivation | 289 | 309 |
| 8.3.2 | Newton-Euler Inverse Dynamics Algorithm | 292 | 312 |
| 8.4 | Dynamic Equations in Closed Form | 293 | 313 |
| 8.5 | Forward Dynamics of Open Chains | 296 | 316 |
| 8.6 | Dynamics in the Task Space | 298 | 318 |
| 8.7 | Constrained Dynamics | 299 | 319 |
| 8.8 | Robot Dynamics in the URDF | 305 | 325 |
| 8.9 | Actuation, Gearing, and Friction | 305 | 325 |
| 8.9.1 | DC Motors and Gearing | 307 | 327 |
| 8.9.2 | Apparent Inertia | 311 | 331 |
| 8.9.3 | Newton–Euler Inverse Dynamics Algorithm Accounting for Motor Inertias and Gearing | 313 | 333 |
| 8.9.4 | Friction | 315 | 335 |
| 8.9.5 | Joint and Link Flexibility | 316 | 336 |
| 8.10 | Summary | 316 | 336 |
| 8.11 | Software | 320 | 340 |
| 8.12 | Notes and References | 322 | 342 |
| 8.13 | Exercises | 323 | 343 |
