# 第13节 轮式移动机器人

## §13.3 非完整底盘

差速车为何能够侧方停车？

车体瞬时横向速度为零。前进与转向的不同次序产生不同净位移，多段可行运动可以完成横移。

复核　在每段车体坐标下检查横向残差，不能只检查起点终点。

§13.3 · Nonholonomic Wheeled Mobile Robots · 书页 522 · PDF 542

## §13.4 轮式里程计

转弯时为什么要积分刚体增量？

用轮角增量得到车体扭量增量，在短时恒扭量假设下取指数，再右乘到世界位姿。

复核　直进、原地转动、恒曲率三条轨迹分开验算。轮滑会引入系统偏差。

§13.4 · Odometry · 书页 548 · PDF 568

## §13.5 移动操作

底盘与机械臂两块雅可比能直接拼吗？

把轮速映射为车体速度，再通过伴随变换表达在末端系，与机械臂本体雅可比水平拼接。

复核　冻结其中一组速度，分别与底盘单动和关节单动的差分对照。

§13.5 · Mobile Manipulation · 书页 550 · PDF 570

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 13 | Wheeled Mobile Robots | 515 | 535 |
| 13.1 | Types of Wheeled Mobile Robots | 516 | 536 |
| 13.2 | Omnidirectional Wheeled Mobile Robots | 517 | 537 |
| 13.2.1 | Modeling | 517 | 537 |
| 13.2.2 | Motion Planning | 522 | 542 |
| 13.2.3 | Feedback Control | 522 | 542 |
| 13.3 | Nonholonomic Wheeled Mobile Robots | 522 | 542 |
| 13.3.1 | Modeling | 523 | 543 |
| 13.3.2 | Controllability | 530 | 550 |
| 13.3.3 | Motion Planning | 539 | 559 |
| 13.3.4 | Feedback Control | 544 | 564 |
| 13.4 | Odometry | 548 | 568 |
| 13.5 | Mobile Manipulation | 550 | 570 |
| 13.6 | Summary | 554 | 574 |
| 13.7 | Notes and References | 556 | 576 |
| 13.8 | Exercises | 557 | 577 |
