# 第3节 微分运动学与静力学

<!-- study:start -->
## 按问题精读

- [§3 从姿态走向速度和力](readings/3.md)
- [§3.1 几何雅可比的六行](readings/3.1.md)
- [§3.1.1 旋转矩阵的时间导数](readings/3.1.1.md)
- [§3.1.2 沿链递推速度](readings/3.1.2.md)
- [§3.1.3 逐列计算雅可比](readings/3.1.3.md)
- [§3.2 怎样检查不同机构的速度列](readings/3.2.md)
- [§3.2.1 平面三杆的三列](readings/3.2.1.md)
- [§3.2.2 拟人臂的三个速度方向](readings/3.2.2.md)
- [§3.2.3 Stanford 臂的移动列](readings/3.2.3.md)
- [§3.3 识别真正丢失的运动方向](readings/3.3.md)
- [§3.3.1 球腕的奇异分解](readings/3.3.1.md)
- [§3.3.2 腕奇异与轴线重合](readings/3.3.2.md)
- [§3.3.3 区分肩奇异和肘奇异](readings/3.3.3.md)
- [§3.4 冗余与零空间](readings/3.4.md)
- [§3.5 由任务速度求轴速](readings/3.5.md)
- [§3.5.1 冗余解的二次目标](readings/3.5.1.md)
- [§3.5.2 近奇异的阻尼逆](readings/3.5.2.md)
- [§3.6 解析雅可比](readings/3.6.md)
- [§3.7 逆运动学迭代](readings/3.7.md)
- [§3.7.1 伪逆闭环](readings/3.7.1.md)
- [§3.7.2 雅可比转置迭代](readings/3.7.2.md)
- [§3.7.3 姿态误差](readings/3.7.3.md)
- [§3.7.4 二阶逆解](readings/3.7.4.md)
- [§3.7.5 如何比较逆解算法](readings/3.7.5.md)
- [§3.8 静力映射](readings/3.8.md)
- [§3.8.1 速度与力的对偶](readings/3.8.1.md)
- [§3.8.2 换点与功率不变](readings/3.8.2.md)
- [§3.8.3 闭链内力](readings/3.8.3.md)
- [§3.9 可操作度椭球](readings/3.9.md)
<!-- study:end -->

## §3.4 冗余分配

如何让机械臂做主任务时远离限位？

使用 q̇=J⁺v+(I−J⁺J)z。令 z 指向关节代价下降方向，零空间投影使其不改瞬时主任务。

复核　以阻尼逆代替伪逆后，投影一般会泄漏到主任务，需重测 Jq̇−v。

§3.4 · Analysis of Redundancy · 书页 121 · PDF 141

## §3.6 解析雅可比

欧拉角速率可直接当角速度吗？

几何雅可比输出角速度。解析雅可比输出所选姿态参数的导数，两者通过依赖当前姿态的矩阵联系。

复核　若角参数变换失秩而几何雅可比仍满秩，先换姿态表示。

§3.6 · Analytical Jacobian · 书页 128 · PDF 148

## §3.7 闭环逆运动学

为什么只积分逆速度会漂移？

离散积分和模型误差累积。对位置任务可把 vᵈ+K(xᵈ−x) 作为速度指令，理想满行秩时误差满足 ė=−Ke。

复核　用显式欧拉时，标量正增益还需满足 0<hK<2 才能保持该线性误差模型稳定。

§3.7 · Inverse Kinematics Algorithms · 书页 132 · PDF 152

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 3 | Differential Kinematics and Statics | 105 | 125 |
| 3.1 | Geometric Jacobian | 105 | 125 |
| 3.1.1 | Derivative of a Rotation Matrix | 106 | 126 |
| 3.1.2 | Link Velocities | 108 | 128 |
| 3.1.3 | Jacobian Computation | 111 | 131 |
| 3.2 | Jacobian of Typical Manipulator Structures | 113 | 133 |
| 3.2.1 | Three-link Planar Arm | 113 | 133 |
| 3.2.2 | Anthropomorphic Arm | 114 | 134 |
| 3.2.3 | Stanford Manipulator | 115 | 135 |
| 3.3 | Kinematic Singularities | 116 | 136 |
| 3.3.1 | Singularity Decoupling | 117 | 137 |
| 3.3.2 | Wrist Singularities | 119 | 139 |
| 3.3.3 | Arm Singularities | 119 | 139 |
| 3.4 | Analysis of Redundancy | 121 | 141 |
| 3.5 | Inverse Differential Kinematics | 123 | 143 |
| 3.5.1 | Redundant Manipulators | 124 | 144 |
| 3.5.2 | Kinematic Singularities | 127 | 147 |
| 3.6 | Analytical Jacobian | 128 | 148 |
| 3.7 | Inverse Kinematics Algorithms | 132 | 152 |
| 3.7.1 | Jacobian (Pseudo-)inverse | 133 | 153 |
| 3.7.2 | Jacobian Transpose | 134 | 154 |
| 3.7.3 | Orientation Error | 137 | 157 |
| 3.7.4 | Second-order Algorithms | 141 | 161 |
| 3.7.5 | Comparison Among Inverse Kinematics Algorithms | 143 | 163 |
| 3.8 | Statics | 147 | 167 |
| 3.8.1 | Kineto-Statics Duality | 148 | 168 |
| 3.8.2 | Velocity and Force Transformation | 149 | 169 |
| 3.8.3 | Closed Chain | 151 | 171 |
| 3.9 | Manipulability Ellipsoids | 152 | 172 |
