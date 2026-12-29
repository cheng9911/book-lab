# 第2节 运动学

<!-- study:start -->
## 按问题精读

- [§2 从图像坐标到关节指令](readings/2.md)
- [§2.1 刚体位姿](readings/2.1.md)
- [§2.2 旋转矩阵的列](readings/2.2.md)
- [§2.2.1 基本轴转动](readings/2.2.1.md)
- [§2.2.2 同一向量换坐标](readings/2.2.2.md)
- [§2.2.3 转动向量本身](readings/2.2.3.md)
- [§2.3 旋转的复合次序](readings/2.3.md)
- [§2.4 三个角怎样描述姿态](readings/2.4.md)
- [§2.4.1 从工具轴反求 ZYZ](readings/2.4.1.md)
- [§2.4.2 滚转、俯仰与偏航](readings/2.4.2.md)
- [§2.5 从旋转矩阵恢复轴角](readings/2.5.md)
- [§2.6 单位四元数与符号连续](readings/2.6.md)
- [§2.7 齐次变换与逆](readings/2.7.md)
- [§2.8 正运动学的输入和输出](readings/2.8.md)
- [§2.8.1 开链逐级累乘](readings/2.8.1.md)
- [§2.8.2 标准 DH 参数与矩阵](readings/2.8.2.md)
- [§2.8.3 闭链怎样切开再合上](readings/2.8.3.md)
- [§2.9 从结构预判正解](readings/2.9.md)
- [§2.9.1 三杆平面臂的方向累积](readings/2.9.1.md)
- [§2.9.2 平行四边形机构](readings/2.9.2.md)
- [§2.9.3 球坐标臂的侧向偏置](readings/2.9.3.md)
- [§2.9.4 拟人臂的竖直截面](readings/2.9.4.md)
- [§2.9.5 三轴球腕](readings/2.9.5.md)
- [§2.9.6 Stanford 伸缩臂](readings/2.9.6.md)
- [§2.9.7 拟人定位臂配球腕](readings/2.9.7.md)
- [§2.9.8 DLR 七轴的冗余](readings/2.9.8.md)
- [§2.9.9 双臂和共享躯干](readings/2.9.9.md)
- [§2.10 关节空间与操作空间](readings/2.10.md)
- [§2.10.1 可达与灵巧工作空间](readings/2.10.1.md)
- [§2.10.2 冗余由任务决定](readings/2.10.2.md)
- [§2.11 运动学标定与可辨识性](readings/2.11.md)
- [§2.12 从目标位姿筛选可执行逆解](readings/2.12.md)
- [§2.12.1 三杆平面臂的两支逆解](readings/2.12.1.md)
- [§2.12.2 球腕逆解分解](readings/2.12.2.md)
- [§2.12.3 带偏置的球坐标臂反解](readings/2.12.3.md)
- [§2.12.4 拟人臂的肩与肘分支](readings/2.12.4.md)
- [§2.12.5 球腕翻转与奇异延续](readings/2.12.5.md)
<!-- study:end -->

## §2.8 标准 DH

标准 DH 的相邻变换如何排列？

依次为 Rz(θᵢ) Tz(dᵢ) Tx(aᵢ) Rx(αᵢ)。转动关节改变 θ，移动关节改变 d。

复核　与 Craig 改进 DH 对照时重新放置坐标系，尤其要核对关节轴编号。

§2.8 · Direct Kinematics · 书页 58 · PDF 79

## §2.11 几何标定

为什么测很多相近姿态仍难校准？

将末端误差对参数线性化后堆叠回归矩阵。相近姿态提供的灵敏度方向可能近乎重复。

复核　对列作尺度归一后看奇异值，再用未参与拟合的构型评价。

§2.11 · Kinematic Calibration · 书页 88 · PDF 109

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 2 | Kinematics | 39 | 60 |
| 2.1 | Pose of a Rigid Body | 39 | 60 |
| 2.2 | Rotation Matrix | 40 | 61 |
| 2.2.1 | Elementary Rotations | 41 | 62 |
| 2.2.2 | Representation of a Vector | 42 | 63 |
| 2.2.3 | Rotation of a Vector | 44 | 65 |
| 2.3 | Composition of Rotation Matrices | 45 | 66 |
| 2.4 | Euler Angles | 48 | 69 |
| 2.4.1 | ZYZ Angles | 49 | 70 |
| 2.4.2 | RPY Angles | 51 | 72 |
| 2.5 | Angle and Axis | 52 | 73 |
| 2.6 | Unit Quaternion | 54 | 75 |
| 2.7 | Homogeneous Transformations | 56 | 77 |
| 2.8 | Direct Kinematics | 58 | 79 |
| 2.8.1 | Open Chain | 60 | 81 |
| 2.8.2 | Denavit–Hartenberg Convention | 61 | 82 |
| 2.8.3 | Closed Chain | 65 | 86 |
| 2.9 | Kinematics of Typical Manipulator Structures | 68 | 89 |
| 2.9.1 | Three-link Planar Arm | 69 | 90 |
| 2.9.2 | Parallelogram Arm | 70 | 91 |
| 2.9.3 | Spherical Arm | 72 | 93 |
| 2.9.4 | Anthropomorphic Arm | 73 | 94 |
| 2.9.5 | Spherical Wrist | 75 | 96 |
| 2.9.6 | Stanford Manipulator | 76 | 97 |
| 2.9.7 | Anthropomorphic Arm with Spherical Wrist | 77 | 98 |
| 2.9.8 | DLR Manipulator | 79 | 100 |
| 2.9.9 | Humanoid Manipulator | 81 | 102 |
| 2.10 | Joint Space and Operational Space | 83 | 104 |
| 2.10.1 | Workspace | 85 | 106 |
| 2.10.2 | Kinematic Redundancy | 87 | 108 |
| 2.11 | Kinematic Calibration | 88 | 109 |
| 2.12 | Inverse Kinematics Problem | 90 | 111 |
| 2.12.1 | Solution of Three-link Planar Arm | 91 | 112 |
| 2.12.2 | Solution of Manipulators with Spherical Wrist | 94 | 115 |
| 2.12.3 | Solution of Spherical Arm | 95 | 116 |
| 2.12.4 | Solution of Anthropomorphic Arm | 96 | 117 |
| 2.12.5 | Solution of Spherical Wrist | 99 | 120 |
