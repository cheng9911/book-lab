# 第9节 轨迹生成

<!-- study:start -->
## 按问题精读

- [§9 从一条路到控制器能跟踪的轨迹](readings/9.md)
- [§9.1 进度匀速，为什么轴仍在加速](readings/9.1.md)
- [§9.2 两根轴都按最快速度走，笔尖会走直线吗](readings/9.2.md)
- [§9.2.1 直线到底画在哪个空间](readings/9.2.1.md)
- [§9.2.2 多根轴怎样共用一只进度表](readings/9.2.2.md)
- [§9.2.2.1 三次与五次曲线，平顺换来了什么](readings/9.2.2.1.md)
- [§9.2.2.2 速度梯形何时只剩三角形](readings/9.2.2.2.md)
- [§9.2.2.3 双 S 刚碰到限速，为什么就要刹车](readings/9.2.2.3.md)
- [§9.3 途经点都在边界内，轨迹为什么会越界](readings/9.3.md)
- [§9.4 电机力矩怎样限制沿路径的加速](readings/9.4.md)
- [§9.4.1 相平面里怎样看出刹车来不及](readings/9.4.1.md)
- [§9.4.2 从两端找出该在哪一刻刹车](readings/9.4.2.md)
- [§9.4.3 不做速度二分，怎样直接找切点](readings/9.4.3.md)
- [§9.4.4 哪些条件会让最短时间算法失效](readings/9.4.4.md)
- [§9.5 用同一段行程比较四种时间规律](readings/9.5.md)
- [§9.6 轨迹接口怎样选，采样结果怎样验](readings/9.6.md)
- [§9.7 统一放慢、局部改速与节能规划](readings/9.7.md)
- [§9.8 轨迹生成的二十六道习题与复算](readings/9.8.md)
<!-- study:end -->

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

<!-- review:start -->
## 本站补讲与交互复算

### §9.2.2.1 三次和五次时间律的静止边界相差什么？

令 u = t/T，三次进度 3u² − 2u³ 两端速度为零，但起点加速度为 6/T²。五次进度 10u³ − 15u⁴ + 6u⁵ 连两端加速度也为零。接静止段时五次方案的加速度连续，三阶导数仍可能跳变。

Polynomial Time Scaling · 起页 331 / PDF 351

### §9.2.2.2 梯形速度何时失去巡航段？

静止起停、加减速大小同为 A、限速 V。每侧加速或减速时间为 V/A，两块速度三角形共占 V²/A。取 200 mm/s、500 mm/s² 得 80 mm。恰好 80 mm 时只在顶点达速，短于它时峰速要改成 √(AD)。

Trapezoidal Motion Profiles · 起页 332 / PDF 352

### §9.2.2.3 S 形定时的加速度过渡怎样改变行程预算？

沿用限速 200 mm/s、限加速度 500 mm/s²，另限加加速度 5000 mm/s³。两段斜坡各用 0.1 s，合计增速 50 mm/s，恒加速再用 0.3 s。对称静止起停时两侧平均速度各 100 mm/s，所以临界距离变成 100 mm。该分支要求能触及加速度上限。

S-Curve Time Scalings · 起页 335 / PDF 355
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 9 | Trajectory Generation | 327 | 347 |
| 9.1 | Definitions | 327 | 347 |
| 9.2 | Point-to-Point Trajectories | 328 | 348 |
| 9.2.1 | Straight-Line Paths | 328 | 348 |
| 9.2.2 | Time Scaling a Straight-Line Path | 330 | 350 |
| 9.2.2.1 | Polynomial Time Scaling | 331 | 351 |
| 9.2.2.2 | Trapezoidal Motion Profiles | 332 | 352 |
| 9.2.2.3 | S-Curve Time Scalings | 335 | 355 |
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
