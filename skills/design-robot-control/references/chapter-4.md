# 第4节 轨迹规划

<!-- study:start -->
## 按问题精读

- [§4 从工艺约束倒推时间](readings/4.md)
- [§4.1 路径与时间律](readings/4.1.md)
- [§4.2 多轴同步插补](readings/4.2.md)
- [§4.2.1 点到点的端点条件](readings/4.2.1.md)
- [§4.2.2 连续经过多个点](readings/4.2.2.md)
- [§4.3 工具空间规划](readings/4.3.md)
- [§4.3.1 直线与圆弧基元](readings/4.3.1.md)
- [§4.3.2 曲线上的位置速度](readings/4.3.2.md)
- [§4.3.3 姿态插补](readings/4.3.3.md)
<!-- study:end -->

## §4.2 同步轨迹

多关节怎样同时起停？

分别计算各轴在给定边界与限制下所需时间，取最长时长作为公共时间，再重算各轴参数。

复核　同一几何曲线作两倍时间拉伸时，速度减半、加速度降至四分之一。

§4.2 · Joint Space Trajectories · 书页 162 · PDF 182

## §4.3 姿态轨迹

如何避免三个姿态角各自插值产生绕行？

以 R₀ᵀR₁ 求相对轴角，用同一进度缩放转角后左乘 R₀。

复核　零转角下轴不唯一。靠近 π 时检查轴符号与相邻段的连续性。

§4.3 · Operational Space Trajectories · 书页 179 · PDF 199

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 4 | Trajectory Planning | 161 | 181 |
| 4.1 | Path and Trajectory | 161 | 181 |
| 4.2 | Joint Space Trajectories | 162 | 182 |
| 4.2.1 | Point-to-Point Motion | 163 | 183 |
| 4.2.2 | Motion Through a Sequence of Points | 168 | 188 |
| 4.3 | Operational Space Trajectories | 179 | 199 |
| 4.3.1 | Path Primitives | 181 | 201 |
| 4.3.2 | Position | 184 | 204 |
| 4.3.3 | Orientation | 187 | 207 |
