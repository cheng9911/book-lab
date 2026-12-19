# 第2节 运动学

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
