# 第8节 非完整规划

<!-- study:start -->
## 按问题精读

- [§8 从知道能到，到设计一条到得了的路](readings/8.md)
- [§8.1 选择一种能检查的规划方法](readings/8.1.md)
- [§8.2 正弦输入为什么能留下净运动](readings/8.2.md)
- [§8.2.1 Brockett 系统为什么是两倍面积](readings/8.2.1.md)
- [§8.2.2 怎样只搬动第三层变量](readings/8.2.2.md)
- [§8.2.3 链式系统怎样逐层放好坐标](readings/8.2.3.md)
- [§8.3 怎样从标准模型回到真实机构](readings/8.3.md)
- [§8.3.1 用傅里叶分量修正伸缩腿动作](readings/8.3.1.md)
- [§8.3.2 汽车怎样精确变成四状态单链](readings/8.3.2.md)
- [§8.3.3 最省输入的动作为什么常常等速](readings/8.3.3.md)
- [§8.3.4 用分段常值实现不能直接下发的方向](readings/8.3.4.md)
- [§8.4 不松开手指，怎样把接触点挪开](readings/8.4.md)
- [§8.4.1 把换指位写成边界条件](readings/8.4.1.md)
- [§8.4.2 用周期输入滚动指尖，哪些量必须回零](readings/8.4.2.md)
- [§8.4.3 用球面面积控制接触角](readings/8.4.3.md)
- [§8.5 一次规划从终点倒算到复核](readings/8.5.md)
- [§8.6 从规划失败现象选择延伸阅读](readings/8.6.md)
- [§8.7 十四道题检验能否真正到达终点](readings/8.7.md)
<!-- study:end -->

## §8.2.3 链式系统

链式结构如何产生间接位移？

若 ẋ₃=x₂u₁，且 ẋ₁=u₁、ẋ₂=u₂，则闭合回路产生的第三坐标变化为 ∮x₂ dx₁。

复核　画矩形回路并反向绕行。第三坐标符号应翻转，前两个坐标仍闭合。

§8.2.3 · Higher-order systems: chained form systems · 书页 363 · PDF 381

## §8.4.3 几何相位

手指局部坐标完成周期运动后，物体为何可能转动？

滚动约束把形状变化与整体姿态耦合。沿形状空间闭路积分后，可累积非零净位姿变化。

复核　同时检验内部状态回零、外部姿态净变化和接触未滑动，不能只看末端位移。

§8.4.3 · Geometric phase algorithm · 书页 385 · PDF 403

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 8 | Nonholonomic Motion Planning | 355 | 373 |
| 8.1 | Introduction | 355 | 373 |
| 8.2 | Steering Model Control Systems Using Sinusoids | 358 | 376 |
| 8.2.1 | First-order controllable systems: Brockett’s system | 358 | 376 |
| 8.2.2 | Second-order controllable systems | 361 | 379 |
| 8.2.3 | Higher-order systems: chained form systems | 363 | 381 |
| 8.3 | General Methods for Steering | 366 | 384 |
| 8.3.1 | Fourier techniques | 367 | 385 |
| 8.3.2 | Conversion to chained form | 369 | 387 |
| 8.3.3 | Optimal steering of nonholonomic systems | 371 | 389 |
| 8.3.4 | Steering with piecewise constant inputs | 375 | 393 |
| 8.4 | Dynamic Finger Repositioning | 382 | 400 |
| 8.4.1 | Problem description | 382 | 400 |
| 8.4.2 | Steering using sinusoids | 383 | 401 |
| 8.4.3 | Geometric phase algorithm | 385 | 403 |
| 8.5 | Summary | 389 | 407 |
| 8.6 | Bibliography | 390 | 408 |
| 8.7 | Exercises | 391 | 409 |
