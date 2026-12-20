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

<!-- review:start -->
## 本站补讲与交互复算

### §13.3.1.1 独轮模型为何无法瞬时侧移？

航向为 φ 时独轮车平移速度是 v(cos φ,sin φ)，与横向单位向量 (−sin φ,cos φ) 的内积恒为零。φ = 0 时瞬时 y 速度只能为零。先改变航向再前进则能改变 y 坐标。

The Unicycle · 起页 523 / PDF 543

### §13.3.1.2 差速轮速的和与差分别决定什么？

轮半径 r、左右轮间距 b。前进速度为 r(ω_R + ω_L)/2，逆时针角速度为 r(ω_R − ω_L)/b。两轮同向等速时直行，等速反向时绕中点原地转。这里两轮的正向都按推动底盘向前定义。

The Differential-Drive Robot · 起页 525 / PDF 545

### §13.3.1.3 转向角上限怎样约束最小转弯半径？

理想自行车模型取后轴中点作参考，转弯半径为轴距 L 除以 |tan δ|。若 L = 2 m，最大转角 30°，最小半径约 3.46 m。车身外角扫过的半径还会更大，不能直接用后轴半径判定通道。

The Car-Like Robot · 起页 526 / PDF 546

### §13.3.1.4 哪些运动模型能化到同一简化形式？

独轮、差速和简化汽车均可用航向角速度 ω 与前进速度 v 描述平面位姿变化。差速车可让 v = 0 而 ω 非零，汽车的 ω = v tan δ/L 则受转角约束。相同的状态方程形式不代表相同的可用输入。

Canonical Simplified Model for Nonholonomic Mobile Robots · 起页 528 / PDF 548

### §13.3.2.1 可达、可控和小时间局部可控差别在哪里？

可达性问给定初态能否到某个终态。可控性要求所讨论状态集合中的任意两点能够连接。小时间局部可控还要求任意短的正时间内可达集都包含初态邻域。某个远点最终能到，不能证明身旁所有点立刻都能到。

Definitions of Controllability · 起页 531 / PDF 551

### §13.3.2.2 如何利用允许速度场检验可控方向？

对可正反输入的无漂移独轮模型，前进场和转向场只张成两个瞬时方向。转向场对前进场取李括号可得到横向方向，三者满秩。这里依赖光滑性和双向小输入，带漂移或禁止倒退时不能只看秩。

Controllability Tests · 起页 533 / PDF 553

### §13.3.3.1 无障碍环境怎样组合运动实现侧移？

可原地转向的独轮车先转 90°，前进 d，再转回原航向，终点相对起点侧移 d。若不希望大幅转向，可交替小转角与前后运动，但每轮产生的侧移较小。最短路取决于转向与行驶各自的代价。

Obstacle-Free Plane · 起页 539 / PDF 559

### §13.3.3.2 存在障碍时局部连接还需满足哪些条件？

狭窄走廊中，车体中心线无碰仍可能让转动中的车角碰墙。局部连接要满足最小转弯半径、倒车许可、起终航向及全段扫掠检查。连接失败只能排除这条候选轨迹，不能单凭一次失败断言没有路径。

With Obstacles · 起页 543 / PDF 563
<!-- review:end -->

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
| 13.3.1.1 | The Unicycle | 523 | 543 |
| 13.3.1.2 | The Differential-Drive Robot | 525 | 545 |
| 13.3.1.3 | The Car-Like Robot | 526 | 546 |
| 13.3.1.4 | Canonical Simplified Model for Nonholonomic Mobile Robots | 528 | 548 |
| 13.3.2 | Controllability | 530 | 550 |
| 13.3.2.1 | Definitions of Controllability | 531 | 551 |
| 13.3.2.2 | Controllability Tests | 533 | 553 |
| 13.3.3 | Motion Planning | 539 | 559 |
| 13.3.3.1 | Obstacle-Free Plane | 539 | 559 |
| 13.3.3.2 | With Obstacles | 543 | 563 |
| 13.3.4 | Feedback Control | 544 | 564 |
| 13.4 | Odometry | 548 | 568 |
| 13.5 | Mobile Manipulation | 550 | 570 |
| 13.6 | Summary | 554 | 574 |
| 13.7 | Notes and References | 556 | 576 |
| 13.8 | Exercises | 557 | 577 |
