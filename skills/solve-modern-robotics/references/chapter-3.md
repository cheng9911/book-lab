# 第3节 刚体运动

<!-- study:start -->
## 按问题精读

- [§3 从转台到刚体运动](readings/3.md)
- [§3.1 平面刚体运动](readings/3.1.md)
- [§3.2 旋转、角速度与有限转角](readings/3.2.md)
- [§3.2.1 从工具三轴构造旋转矩阵](readings/3.2.1.md)
- [§3.2.1.1 旋转矩阵的性质](readings/3.2.1.1.md)
- [§3.2.1.2 旋转矩阵的三种用法](readings/3.2.1.2.md)
- [§3.2.2 空间角速度和本体角速度](readings/3.2.2.md)
- [§3.2.3 旋转的指数坐标](readings/3.2.3.md)
- [§3.2.3.1 从常系数微分方程到矩阵指数](readings/3.2.3.1.md)
- [§3.2.3.2 用 Rodrigues 公式计算旋转](readings/3.2.3.2.md)
- [§3.2.3.3 从旋转矩阵求轴和角](readings/3.2.3.3.md)
- [§3.3 刚体运动与速度旋量](readings/3.3.md)
- [§3.3.1 齐次变换矩阵](readings/3.3.1.md)
- [§3.3.1.1 逆变换、复合与保距](readings/3.3.1.1.md)
- [§3.3.1.2 位姿、换系与左右乘](readings/3.3.1.2.md)
- [§3.3.2 本体速度与空间速度旋量](readings/3.3.2.md)
- [§3.3.2.1 伴随变换与旋量复核](readings/3.3.2.1.md)
- [§3.3.2.2 从速度旋量找螺旋轴](readings/3.3.2.2.md)
- [§3.3.3 刚体位移的指数坐标](readings/3.3.3.md)
- [§3.3.3.1 螺旋运动的矩阵指数](readings/3.3.3.1.md)
- [§3.3.3.2 刚体位移的矩阵对数](readings/3.3.3.2.md)
- [§3.4 力旋量与取矩点](readings/3.4.md)
- [§3.5 从一条测量链复习旋转、位姿和力](readings/3.5.md)
- [§3.6 软件接口与计算前的检查](readings/3.6.md)
- [§3.7 怎样在不同资料间核对旋转记号](readings/3.7.md)
- [§3.8 刚体运动练习与误差诊断](readings/3.8.md)
<!-- study:end -->

## §3.3 伴随映射

本体速度怎样改写成空间速度？

设 T 把本体系坐标变到空间系，Vb 对应 T⁻¹Ṫ，Vs 对应 ṪT⁻¹。按角在前排列，Vs=(Rω,Rv+p×Rω)。

复核　本书角量在前，和 Murray 书的排列相反。空间线量通常不等于工具原点速度。

§3.3 · Rigid-Body Motions and Twists · 书页 87 · PDF 107

## §3.4 扳手对偶

换坐标时力矩需要平移项吗？

扳手按力矩、力排列。由功率 FsᵀVs=FbᵀVb 推出 Fb=Ad(T)ᵀFs。

复核　力的作用线过新原点时，新力矩中由该力产生的部分应为零。

§3.4 · Wrenches · 书页 106 · PDF 126

<!-- review:start -->
## 本站补讲与交互复算

### §3.2.1.1 怎样筛掉长度正确但左右手性相反的矩阵？

旋转矩阵的列必须两两正交且单位化，还要满足 det R = +1。例如 diag(1,1,−1) 保持长度和内积，但把右手系变成左手系。先算 RᵀR，再查第一列叉乘第二列能否得到第三列。

Properties of Rotation Matrices · 起页 68 / PDF 88

### §3.2.1.2 旋转一个物体与给同一物体换坐标怎样区分？

绕固定 z 轴正转 90°，原来沿 x 的箭头转向 y。若箭头静止，反而把坐标轴正转 90°，新读数指向负 y。前者用 R，后者用 Rᵀ。画清楚移动对象后再选矩阵。

Uses of Rotation Matrices · 起页 69 / PDF 89

### §3.2.3.1 哪些条件下两段运动的指数可以合成一个指数？

常系数系统的两段演化写成 exp(Bt₂)exp(At₁)。若 AB = BA，就可以合并成 exp(At₁+Bt₂)。同轴旋转满足此条件，先绕 x 再绕 y 各转 90° 通常不满足，交换顺序试一个基向量即可识别。

Essential Results from Linear Differential Equations Theory · 起页 78 / PDF 98

### §3.2.3.2 转轴向量的长度如何影响旋转角度？

旋转向量等于单位轴乘转角，角度用弧度。若以 (0,0,2) 的反对称矩阵作生成元，指数参数取 π/4，实际绕 z 转过 π/2。已把角度乘进向量时，不能再乘一次。

Exponential Coordinates of Rotations · 起页 80 / PDF 100

### §3.2.3.3 旋转半圈怎样从零反对称部分恢复转轴？

旋转 π 时 sin θ = 0，不能除以它提取转轴。此时 R + I = 2uuᵀ，选范数最大的列归一化即可恢复轴向。以 diag(−1,−1,1) 为例，仅第三列非零，轴为 ±z，两个符号给出同一终态。

Matrix Logarithm of Rotations · 起页 83 / PDF 103

### §3.3.1.1 齐次矩阵求逆为何不能只给平移项加负号？

把 y = Rx + p 反解成 x = Rᵀ(y − p)，逆变换中的平移应为 −Rᵀp。若绕 z 正转 90° 且 p = (1,0,0)，逆平移是 (0,1,0)。两次变换连用应回到原点。

Properties of Transformation Matrices · 起页 88 / PDF 108

### §3.3.1.2 左乘和右乘的平移分别沿哪组坐标轴？

设工具已绕世界 z 轴正转 90°。左乘沿 x 平移 10 mm 的变换，工具沿世界 x 走 10 mm。右乘同一变换则沿工具 x 走，在世界系中表现为正 y 位移。检查平移列是加 d 还是加 Rd。

Uses of Transformation Matrices · 起页 89 / PDF 109

### §3.3.2.1 空间速度与本体速度怎样互相核对？

设 T 将本体系变到空间系。本体速度矩阵为 T⁻¹Ṫ，空间速度矩阵为 ṪT⁻¹，后者等于前者左乘 T、右乘 T⁻¹。纯旋转且原点不重合时，线速度部分还含换点项。只旋转两个三维分量一般不能保持功率。

Summary of Results on Twists · 起页 99 / PDF 119

### §3.3.2.2 速度中的线速度项对应哪一点，螺距如何求？

空间旋量 (ω,v) 的速度场为 v + ω × x，v 对应空间原点处的瞬时速度。若 ω 非零，螺距 h = (ω·v)/‖ω‖²。角速度 2 rad/s、轴向速度 6 mm/s 时，每弧度前进 3 mm。纯平移需单独处理。

The Screw Interpretation of a Twist · 起页 100 / PDF 120

### §3.3.3.1 轴不经过原点时，指数映射如何产生平移？

绕过点 q 的固定轴转动时，先减 q，再旋转，再加 q，于是结果为 Rx + (I − R)q。绕经过 (1,0,0) 的 z 平行轴转 π，原点移至 (2,0,0)。这个平移项由轴线位置产生，沿轴并没有进给。

Exponential Coordinates of Rigid-Body Motions · 起页 102 / PDF 122

### §3.3.3.2 纯平移与小角度应如何分支处理？

若 R = I，取主值时旋转向量为零，平移直接取 p。若旋转很小却非零，应由旋转对数恢复角向量，再用左雅可比的逆作用于 p。小角展开的首个修正是 −(θu × p)/2，直接舍去旋转会丢掉这一项。

Matrix Logarithm of Rigid-Body Motions · 起页 104 / PDF 124
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 3 | Rigid-Body Motions | 57 | 77 |
| 3.1 | Rigid-Body Motions in the Plane | 60 | 80 |
| 3.2 | Rotations and Angular Velocities | 66 | 86 |
| 3.2.1 | Rotation Matrices | 66 | 86 |
| 3.2.1.1 | Properties of Rotation Matrices | 68 | 88 |
| 3.2.1.2 | Uses of Rotation Matrices | 69 | 89 |
| 3.2.2 | Angular Velocities | 74 | 94 |
| 3.2.3 | Exponential Coordinate Representation of Rotation | 77 | 97 |
| 3.2.3.1 | Essential Results from Linear Differential Equations Theory | 78 | 98 |
| 3.2.3.2 | Exponential Coordinates of Rotations | 80 | 100 |
| 3.2.3.3 | Matrix Logarithm of Rotations | 83 | 103 |
| 3.3 | Rigid-Body Motions and Twists | 87 | 107 |
| 3.3.1 | Homogeneous Transformation Matrices | 87 | 107 |
| 3.3.1.1 | Properties of Transformation Matrices | 88 | 108 |
| 3.3.1.2 | Uses of Transformation Matrices | 89 | 109 |
| 3.3.2 | Twists | 95 | 115 |
| 3.3.2.1 | Summary of Results on Twists | 99 | 119 |
| 3.3.2.2 | The Screw Interpretation of a Twist | 100 | 120 |
| 3.3.3 | Exponential Coordinate Representation of Rigid-Body Motions | 102 | 122 |
| 3.3.3.1 | Exponential Coordinates of Rigid-Body Motions | 102 | 122 |
| 3.3.3.2 | Matrix Logarithm of Rigid-Body Motions | 104 | 124 |
| 3.4 | Wrenches | 106 | 126 |
| 3.5 | Summary | 109 | 129 |
| 3.6 | Software | 111 | 131 |
| 3.7 | Notes and References | 113 | 133 |
| 3.8 | Exercises | 114 | 134 |
