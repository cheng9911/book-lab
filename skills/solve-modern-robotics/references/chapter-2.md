# 第2节 构型空间

<!-- study:start -->
## 按问题精读

- [§2 构型空间](readings/2.md)
- [§2.1 刚体的自由度](readings/2.1.md)
- [§2.2 机器人的自由度](readings/2.2.md)
- [§2.2.1 关节允许的相对运动](readings/2.2.1.md)
- [§2.2.2 Grübler 公式与冗余约束](readings/2.2.2.md)
- [§2.3 构型空间的拓扑与表示](readings/2.3.md)
- [§2.3.1 区间、圆柱面与环面](readings/2.3.1.md)
- [§2.3.2 坐标表示和奇异点](readings/2.3.2.md)
- [§2.4 构型约束与速度约束](readings/2.4.md)
- [§2.5 任务空间与工作空间](readings/2.5.md)
- [§2.6 把自由度、约束和任务放回同一台机器](readings/2.6.md)
- [§2.7 带着问题读后续章节](readings/2.7.md)
- [§2.8 从习题到工程判断](readings/2.8.md)
<!-- study:end -->

## §2.2 独立约束

闭链自由度为何可能与计数公式不符？

独立坐标数减去约束雅可比的秩给出正则点附近的局部维数。通用计数默认约束独立。

复核　在特殊构型重新算秩。瞬时可动的方向也可能无法积分成有限运动。

§2.2 · Degrees of Freedom of a Robot · 书页 15 · PDF 35

## §2.3 构型拓扑

转角从 179° 到 −179° 应走多远？

连续转轴在圆周上两点相距 2°，可用 atan2(sinΔ,cosΔ) 求有符号短差。

复核　限位轴的可行域可能是区间。跨越接缝前先查机械挡块。

§2.3 · Configuration Space: Topology and Representation · 书页 23 · PDF 43

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 2 | Configuration Space | 11 | 31 |
| 2.1 | Degrees of Freedom of a Rigid Body | 12 | 32 |
| 2.2 | Degrees of Freedom of a Robot | 15 | 35 |
| 2.2.1 | Robot Joints | 16 | 36 |
| 2.2.2 | Grübler’s Formula | 17 | 37 |
| 2.3 | Configuration Space: Topology and Representation | 23 | 43 |
| 2.3.1 | Configuration Space Topology | 23 | 43 |
| 2.3.2 | Configuration Space Representation | 25 | 45 |
| 2.4 | Configuration and Velocity Constraints | 28 | 48 |
| 2.5 | Task Space and Workspace | 32 | 52 |
| 2.6 | Summary | 36 | 56 |
| 2.7 | Notes and References | 37 | 57 |
| 2.8 | Exercises | 38 | 58 |
