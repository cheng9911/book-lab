# 第5节 雅可比与静力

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

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 5 | Jacobians: velocities and static forces | 135 | 143 |
| 5.1 | Introduction | 135 | 143 |
| 5.3 | Linear And Rotational Velocity Of Rigid Bodies | 138 | 146 |
| 5.4 | More On Angular Velocity | 141 | 149 |
| 5.5 | Motion Of The Links Of A Robot | 144 | 152 |
| 5.7 | Jacobians | 149 | 157 |
| 5.8 | Singularities | 151 | 159 |
| 5.9 | Static Forces In Manipulators | 153 | 161 |
| 5.10 | Jacobians In The Force Domain | 156 | 164 |
| 5.11 | Cartesian Transformation Of Velocities And Static Forces | 157 | 165 |
