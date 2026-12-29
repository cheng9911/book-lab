# 第1节 机器人与任务

<!-- study:start -->
## 按问题精读

- [§1 从贴标看机器人系统](readings/1.md)
- [§1.1 机械臂值得上产线吗](readings/1.1.md)
- [§1.2 从点位到执行力矩](readings/1.2.md)
- [§1.3 下标是坐标的单位标签](readings/1.3.md)
<!-- study:end -->

## §1.3 坐标标记

向量左上标为什么不能省？

它说明数值分量由哪套基表示。同一个几何向量在两个坐标系的分量通常不同。

复核　在工具系写出夹爪开合方向，再变到基座系并比较长度。

§1.3 · Notation · 书页 16 · PDF 24

<!-- review:start -->
## 本站补讲与交互复算

### §1.2 机械臂的任务如何拆开检查？

给定笔尖终点，先用几何模型回答有没有关节解。再给时长，才有速度与加速度的约束。最后用质量、惯量和外力求驱动力矩。例如同一路径把时间减半，速度加倍、加速度变成四倍，重力项却保持不变。能摆出目标姿态，仍可能无法按时到达。

The Mechanics and Control of Mechanical Manipulators · 起页 4 / PDF 12
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 1 | Introduction | 1 | 9 |
| 1.1 | Background | 1 | 9 |
| 1.2 | The Mechanics and Control of Mechanical Manipulators | 4 | 12 |
| 1.3 | Notation | 16 | 24 |
