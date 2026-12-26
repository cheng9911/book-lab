# 第4节 正运动学

<!-- study:start -->
## 按问题精读

- [§4 从关节角找到工具位姿](readings/4.md)
- [§4.1 用指数积串起一条机械臂](readings/4.1.md)
- [§4.1.1 基座系中的螺旋轴与空间指数积](readings/4.1.1.md)
- [§4.1.2 从平面 2R 到空间机械臂的建模算例](readings/4.1.2.md)
- [§4.1.3 工具系中的螺旋轴与本体指数积](readings/4.1.3.md)
- [§4.2 从 URDF 读出关节轴和工具位姿](readings/4.2.md)
- [§4.3 核对几何尺寸与两种正解](readings/4.3.md)
- [§4.4 正运动学接口与程序复核](readings/4.4.md)
- [§4.5 怎样对照 D–H 表和指数积模型](readings/4.5.md)
- [§4.6 正运动学习题与模型复核](readings/4.6.md)
<!-- study:end -->

## §4.1 指数积

本体轴如何由零位空间轴得到？

零位位姿 M 固定，Bi=Ad(M⁻¹)Si。空间形式把 M 放在各指数右端，本体形式放左端，关节次序相同。

复核　让两个不共轴的转动都非零再比对两种乘积。零位测试发现不了顺序错误。

§4.1 · Product of Exponentials Formula · 书页 138 · PDF 158

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 4 | Forward Kinematics | 135 | 155 |
| 4.1 | Product of Exponentials Formula | 138 | 158 |
| 4.1.1 | First Formulation: Screw Axes in the Base Frame | 139 | 159 |
| 4.1.2 | Examples | 141 | 161 |
| 4.1.3 | Second Formulation: Screw Axes in the End-Effector Frame | 146 | 166 |
| 4.2 | The Universal Robot Description Format | 150 | 170 |
| 4.3 | Summary | 156 | 176 |
| 4.4 | Software | 157 | 177 |
| 4.5 | Notes and References | 158 | 178 |
| 4.6 | Exercises | 158 | 178 |
