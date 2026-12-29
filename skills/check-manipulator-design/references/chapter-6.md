# 第6节 机械臂动力学

<!-- study:start -->
## 按问题精读

- [§6 从静力到动力学](readings/6.md)
- [§6.1 正动力学与逆动力学](readings/6.1.md)
- [§6.2 匀速转动为何也有加速度](readings/6.2.md)
- [§6.3 同样质量为何难转程度不同](readings/6.3.md)
- [§6.4 牛顿方程与欧拉方程](readings/6.4.md)
- [§6.5 牛顿–欧拉递推求驱动力矩](readings/6.5.md)
- [§6.6 递推结果怎样变成惯量矩阵](readings/6.6.md)
- [§6.7 把两杆方程完整展开](readings/6.7.md)
- [§6.8 用结构检查动力学代码](readings/6.8.md)
- [§6.9 用能量推导伸缩臂](readings/6.9.md)
- [§6.10 笛卡尔方向上的等效质量](readings/6.10.md)
- [§6.11 从实测曲线分离摩擦](readings/6.11.md)
- [§6.12 从驱动力矩模拟下一步](readings/6.12.md)
- [§6.13 递推、展开和查表怎样选](readings/6.13.md)
<!-- study:end -->

## §6.3 移轴定理

质心惯量能直接用于关节轴吗？

先把惯量旋转到同一基。质心偏置 r 时增加 m[(rᵀr)I−rrᵀ]。

复核　沿偏置方向的转动惯量增量应为零。

§6.3 · Mass Distribution · 书页 167 · PDF 175

## §6.5 牛顿欧拉递推

外推和内推各传递什么？

向外传递角速度、角加速度和线加速度以求惯性力，再向内累计邻杆作用和力矩，投影到关节轴。

复核　单杆静止时绕铰点验算重力矩，检查重力是否重复施加。

§6.5 · Iterative Newton-Euler Dynamic Formulation · 书页 173 · PDF 181

<!-- review:start -->
## 本站补讲与交互复算

### §6.4 只用惯量乘角加速度会漏掉什么？

在质心处，合力为 m a_C。用随体轴表达惯量时，合力矩为 I α + ω × (I ω)。绕主惯量轴转动时第二项为零。若 I 为对角阵且前两个主惯量不同，ω = (1,1,0) rad/s 时叉积的 z 分量为 I_y − I_x 乘以相应角速度乘积。即使角加速度为零，也可能需要力矩。

Newton's Equation, Euler's Equation · 起页 171 / PDF 179

### §6.6 什么时候保留递推，什么时候展开方程？

给定一组位置、速度和加速度求关节力矩，可向外递推运动量，再向内传递力与力矩。若要判断哪个参数影响惯量耦合，显式矩阵更便于检查。作为交叉检验，在相同位姿和零速度下，将单位加速度的力矩减去静态力矩，逐列恢复惯量矩阵。两次必须保持相同外载。

Iterative vs. Closed Form · 起页 176 / PDF 184

### §6.8 为什么动力学方程里会有速度乘积？

连杆动能随构型变化。展开加速度时，既有角速度平方，也有两关节速度的乘积。理想刚体、无摩擦且外载不变时，把所有速度同时反号，二次项不变。只反转一个关节，含该关节的一次交叉因子会变号。用这个试验可以区分耦合项与黏性阻力。

The Structure of a Manipulator's Dynamic Equations · 起页 180 / PDF 188
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 6 | Manipulator dynamics | 165 | 173 |
| 6.1 | Introduction | 165 | 173 |
| 6.2 | Acceleration Of A Rigid Body | 166 | 174 |
| 6.3 | Mass Distribution | 167 | 175 |
| 6.4 | Newton's Equation, Euler's Equation | 171 | 179 |
| 6.5 | Iterative Newton-Euler Dynamic Formulation | 173 | 181 |
| 6.6 | Iterative vs. Closed Form | 176 | 184 |
| 6.7 | An Example Of Closed-Form Dynamic Equations | 177 | 185 |
| 6.8 | The Structure of a Manipulator's Dynamic Equations | 180 | 188 |
| 6.9 | Lagrangian Formulation Of Manipulator Dynamics | 182 | 190 |
| 6.10 | Formulating Manipulator Dynamics In Cartesian Space | 185 | 193 |
| 6.11 | Inclusion Of Nonrigid Body Effects | 188 | 196 |
| 6.12 | Dynamic Simulation | 189 | 197 |
| 6.13 | Computational Considerations | 190 | 198 |
