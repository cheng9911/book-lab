# 第9节 轨迹生成

## §9.2 螺旋插值

末端原点一定沿直线插值吗？

T(s)=T₀ exp(s log(T₀⁻¹T₁)) 在刚体群上沿恒定螺旋运动。要求直线时单独做位置线性插值与姿态插值。

复核　取绕偏置轴旋转的中点，比较它与两端位置的算术平均。

§9.2 · Point-to-Point Trajectories · 书页 328 · PDF 348

## §9.4 路径限时

固定路径上哪些变量决定可行加速度？

代入 q̈=q′s̈+q″ṡ² 后，各轴力矩界给出 s̈ 的上下界。把所有区间取交。

复核　若某轴 s̈ 的系数为零，直接检查余项是否越界，不做除法。

§9.4 · Time-Optimal Time Scaling · 书页 338 · PDF 358

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 9 | Trajectory Generation | 327 | 347 |
| 9.1 | Definitions | 327 | 347 |
| 9.2 | Point-to-Point Trajectories | 328 | 348 |
| 9.2.1 | Straight-Line Paths | 328 | 348 |
| 9.2.2 | Time Scaling a Straight-Line Path | 330 | 350 |
| 9.3 | Polynomial Via Point Trajectories | 336 | 356 |
| 9.4 | Time-Optimal Time Scaling | 338 | 358 |
| 9.4.1 | The (s, ṡ) Phase Plane | 341 | 361 |
| 9.4.2 | The Time-Scaling Algorithm | 343 | 363 |
| 9.4.3 | A Variation on the Time-Scaling Algorithm | 344 | 364 |
| 9.4.4 | Assumptions and Caveats | 346 | 366 |
| 9.5 | Summary | 347 | 367 |
| 9.6 | Software | 348 | 368 |
| 9.7 | Notes and References | 349 | 369 |
| 9.8 | Exercises | 350 | 370 |
