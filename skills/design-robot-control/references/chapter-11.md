# 第11节 移动机器人

<!-- study:start -->
## 按问题精读

- [§11 从轮速到车体运动](readings/11.md)
- [§11.1 非完整约束](readings/11.1.md)
- [§11.1.1 可积性检验](readings/11.1.1.md)
- [§11.2 轮式运动学模型](readings/11.2.md)
- [§11.2.1 单轮车与差速底盘](readings/11.2.1.md)
- [§11.2.2 自行车模型与转向限幅](readings/11.2.2.md)
- [§11.3 链式标准形](readings/11.3.md)
- [§11.4 从轮矩到车体加速](readings/11.4.md)
- [§11.5 带车头方向的规划](readings/11.5.md)
- [§11.5.1 路径与定时分离](readings/11.5.1.md)
- [§11.5.2 平坦输出](readings/11.5.2.md)
- [§11.5.3 满足端点方向的路径](readings/11.5.3.md)
- [§11.5.4 轨迹的轮速检查](readings/11.5.4.md)
- [§11.5.5 最短路与最短时间](readings/11.5.5.md)
- [§11.6 移动控制的误差坐标](readings/11.6.md)
- [§11.6.1 时变轨迹跟踪](readings/11.6.1.md)
- [§11.6.2 停车位姿调节](readings/11.6.2.md)
- [§11.7 里程计与漂移](readings/11.7.md)
<!-- study:end -->

## §11.2 滚动约束

独轮车可以指定任意平面速度吗？

无侧滑要求 −sinθ ẋ+cosθ ẏ=0，纵向速度与转向角速度是独立输入。

复核　若目标速度含横向分量，先规划姿态变化。

§11.2 · Kinematic Model · 书页 476 · PDF 491

## §11.7 里程计偏移

为什么直行越远侧偏越大？

左右轮尺度或轮距误差会积累航向偏差，航向误差又在后续里程中变成横向位置误差。

复核　做等距离正反向直行和顺逆时针闭环，分别检查轮径比和轮距。

§11.7 · Odometric Localization · 书页 514 · PDF 529

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 11 | Mobile Robots | 469 | 484 |
| 11.1 | Nonholonomic Constraints | 469 | 484 |
| 11.1.1 | Integrability Conditions | 473 | 488 |
| 11.2 | Kinematic Model | 476 | 491 |
| 11.2.1 | Unicycle | 478 | 493 |
| 11.2.2 | Bicycle | 479 | 494 |
| 11.3 | Chained Form | 482 | 497 |
| 11.4 | Dynamic Model | 485 | 500 |
| 11.5 | Planning | 489 | 504 |
| 11.5.1 | Path and Timing Law | 489 | 504 |
| 11.5.2 | Flat Outputs | 491 | 506 |
| 11.5.3 | Path Planning | 492 | 507 |
| 11.5.4 | Trajectory Planning | 498 | 513 |
| 11.5.5 | Optimal Trajectories | 499 | 514 |
| 11.6 | Motion Control | 502 | 517 |
| 11.6.1 | Trajectory Tracking | 503 | 518 |
| 11.6.2 | Regulation | 510 | 525 |
| 11.7 | Odometric Localization | 514 | 529 |
