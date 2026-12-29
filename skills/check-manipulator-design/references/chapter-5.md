# 第5节 雅可比与静力

<!-- study:start -->
## 按问题精读

- [§5 速度和力共用一张表](readings/5.md)
- [§5.1 位置关系为什么能局部线性化](readings/5.1.md)
- [§5.2 谁在观察，谁在表达](readings/5.2.md)
- [§5.3 平移、转动和相对滑动](readings/5.3.md)
- [§5.4 从旋转矩阵读出角速度](readings/5.4.md)
- [§5.5 一根杆为何要同时记录两种速度](readings/5.5.md)
- [§5.6 从肩到尖端递推速度](readings/5.6.md)
- [§5.7 逐列构造雅可比](readings/5.7.md)
- [§5.8 伸直附近的速度代价](readings/5.8.md)
- [§5.9 沿连杆回传静力](readings/5.9.md)
- [§5.10 转置从虚功而来](readings/5.10.md)
- [§5.11 传感器和工具的功率核对](readings/5.11.md)
<!-- study:end -->

## §5.7 几何雅可比

转轴对工具点的线速度列怎么写？

同一坐标下取单位轴 z、轴上一点 o 和工具点 p。转轴列为 z×(p−o)，移动轴列为 z。

复核　差分时扰动量用弧度。若 p 在转轴上，该列线量应为零。

§5.7 · Jacobians · 书页 149 · PDF 157

## §5.8 奇异构型

为什么匀速直线可能要求无限关节速度？

目标在趋近消失的速度方向上有非零投影时，对应逆映射的放大倍数随最小有效奇异值趋零而增长。

复核　求残差和关节峰速。允许误差时可用阻尼，严格路径则需换构型或重规划。

§5.8 · Singularities · 书页 151 · PDF 159

## §5.9 虚功法

已知末端载荷怎样求等效关节力矩？

用同点同系的扳手 F 与雅可比 J，外载广义力为 JᵀF。静止抵抗外载需取相反号并考虑重力。

复核　比较 FᵀJq̇ 与 (JᵀF)ᵀq̇，同时明确力由谁施加给谁。

§5.9 · Static Forces In Manipulators · 书页 153 · PDF 161

<!-- review:start -->
## 本站补讲与交互复算

### §5.2 速度在谁看来为零？

点固定在转盘上，转盘坐标读数恒定。静止观察者还会看到原点速度和转动带来的 ω × r。半径 0.2 m、角速率 3 rad/s、轴心固定时，点的切向速率为 0.6 m/s。只有先注明相对哪个坐标系求导，再统一表达轴，才能将各项相加。

Notation for Time-Varying Position and Orientation · 起页 135 / PDF 143

### §5.6 上一杆的转动如何传到下一根轴？

刚性连接上从 A 到 B 的速度递推为 v_B = v_A + ω × (p_B − p_A)。所有量须用同一组轴表达。若两点相隔 100 mm，角速度为绕 z 的 2 rad/s，位移沿正 x，则新增正 y 速度 200 mm/s。移动副还要加入沿自身轴的滑动速度。

Velocity "Propagation" from Link to Link · 起页 144 / PDF 152

### [手臂伸直后，还能往哪动？](https://books.jcsun.cc/checks/jacobian.html)

让两杆逐渐伸直，比较能产生的末端速度与沿杆施力所需的关节力矩。

§5.7–5.10 · 书 149–157 / PDF 157–165
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 5 | Jacobians: velocities and static forces | 135 | 143 |
| 5.1 | Introduction | 135 | 143 |
| 5.2 | Notation for Time-Varying Position and Orientation | 135 | 143 |
| 5.3 | Linear And Rotational Velocity Of Rigid Bodies | 138 | 146 |
| 5.4 | More On Angular Velocity | 141 | 149 |
| 5.5 | Motion Of The Links Of A Robot | 144 | 152 |
| 5.6 | Velocity "Propagation" from Link to Link | 144 | 152 |
| 5.7 | Jacobians | 149 | 157 |
| 5.8 | Singularities | 151 | 159 |
| 5.9 | Static Forces In Manipulators | 153 | 161 |
| 5.10 | Jacobians In The Force Domain | 156 | 164 |
| 5.11 | Cartesian Transformation Of Velocities And Static Forces | 157 | 165 |
