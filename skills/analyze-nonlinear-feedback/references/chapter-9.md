# 第9节 多输入物理系统

## §9.1 机械臂结构

为什么不必把每个关节都看成独立扰动？

刚体模型具有对称正定惯量、能量抵消关系和对惯性参数的线性表示，可直接构造多输入控制证明。

复核　先检查速度项矩阵的约定是否满足所用斜对称恒等式。

§9.1 · Robotics as a Prototype · 书页 393 · PDF 409

## §9.2 滤波误差控制

自适应机械臂控制为何引入参考速度？

取 e=q−qᵈ，q̇ᵣ=q̇ᵈ−Λe，s=q̇−q̇ᵣ。用参考速度与加速度构造回归量，以反馈耗散 s 并用参数更新消除交叉项。

复核　核查误差符号与回归量中的实际速度、参考速度。不要把 s 收敛写成真实参数收敛。

§9.2 · Adaptive Robot Trajectory Control · 书页 403 · PDF 419

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 9 | Control of Multi-Input Physical Systems | 392 | 408 |
| 9.1 | Robotics as a Prototype | 393 | 409 |
| 9.2 | Adaptive Robot Trajectory Control | 403 | 419 |
