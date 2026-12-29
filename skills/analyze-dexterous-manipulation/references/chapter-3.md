# 第3节 机械臂运动学

<!-- study:start -->
## 按问题精读

- [§3 从装配点反推机械臂需要什么](readings/3.md)
- [§3.1 给运动链编号，先分清轴、关节和驱动](readings/3.1.md)
- [§3.2 把关节读数换成工具位姿](readings/3.2.md)
- [§3.2.1 给正运动学写清输入与输出](readings/3.2.1.md)
- [§3.2.2 指数积为什么可以一直用零位关节轴](readings/3.2.2.md)
- [§3.2.3 从装配图和 DH 表取得同一组轴](readings/3.2.3.md)
- [§3.2.4 腕心的圆环怎样限制工具朝向](readings/3.2.4.md)
- [§3.3 逆运动学先确定任务，再决定求哪些解](readings/3.3.md)
- [§3.3.1 两杆平面逆解 · 留住肘的两种方向](readings/3.3.1.md)
- [§3.3.2 Paden–Kahan 子问题 · 把空间逆解拆成圆的相交](readings/3.3.2.md)
- [§3.3.3 怎样用轴的交点消掉未知角](readings/3.3.3.md)
- [§3.3.4 一般六转轴逆解 · 消元后的根还要过几关](readings/3.3.4.md)
- [§3.4 一张雅可比矩阵回答三个问题](readings/3.4.md)
- [§3.4.1 从指数积直接读出速度列](readings/3.4.1.md)
- [§3.4.2 用虚功检查末端力和关节力矩](readings/3.4.2.md)
- [§3.4.3 奇异位形 · 先选任务，再查秩](readings/3.4.3.md)
- [§3.4.4 可操作性 · 能动得最快的方向与最弱的方向](readings/3.4.4.md)
- [§3.5 多一根关节与多一条支链](readings/3.5.md)
- [§3.5.1 冗余臂怎样在保持尖端不动时换姿势](readings/3.5.1.md)
- [§3.5.2 并联机构的两本账 · 能动与能驱动](readings/3.5.2.md)
- [§3.5.3 四杆机构 · 换输入杆为什么能改变死点](readings/3.5.3.md)
- [§3.5.4 Stewart 平台 · 六条腿为何仍可能挡不住转动](readings/3.5.4.md)
- [§3.6 串起位姿、速度与力的闭环检查](readings/3.6.md)
- [§3.7 读运动学文献前先对齐模型](readings/3.7.md)
- [§3.8 运动学二十二题 · 从轴线到闭链奇异](readings/3.8.md)
<!-- study:end -->

## §3.2.2 指数积

为何可只在零位记录每根空间轴？

各关节指数依次作用于零位构型 g₀。上游关节已经通过左侧乘积带动下游转轴，无需逐次改写零位参数。

复核　所有关节置零时必须回到 g₀。再只动一个关节验证方向和长度单位。

§3.2.2 · The product of exponentials formula · 书页 85 · PDF 103

## §3.3.2 Paden–Kahan 子问题

怎样把绕一根轴的点对准问题降到平面？

先检验两点到轴的距离与轴向投影是否一致，再在法平面用叉积的有向分量及点积做 atan2。

复核　若两点都在轴上，角度不唯一。若仅一方在轴上，纯转动无法实现。

§3.3.2 · Paden-Kahan subproblems · 书页 99 · PDF 117

## §3.4.2 末端力映射

为什么关节负载与雅可比转置有关？

由 V=Jq̇ 和虚功相等得到 τ=JᵀF。若 F 表示环境反力，求平衡驱动力矩时需按平衡式确定符号。

复核　随机选 q̇ 检查 τᵀq̇=FᵀV，尤其核对线量和角量次序。

§3.4.2 · End-effector forces · 书页 121 · PDF 139

## §3.5.1 冗余自由度

零空间速度会改变末端吗？

对瞬时线性化模型，J(I−J†J)z=0，可叠加关节避限目标。有限步长会引入二阶漂移。

复核　比较整步与两次半步的位姿误差，并重新计算 J。阻尼逆构造的投影通常会泄漏。

§3.5.1 · Redundant manipulators · 书页 129 · PDF 147

<!-- review:start -->
## 本站补讲与交互复算

### [固定针尖，转动探针，什么时候没有逆解？](https://books.jcsun.cc/checks/probe.html)

把目标沿工具方向退回一段探针长度。比较腕点落在内圆、环带、外圆时的可行分支。

例 3.4 · 书 96–98 / PDF 114–116
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 3 | Manipulator Kinematics | 81 | 99 |
| 3.1 | Introduction | 81 | 99 |
| 3.2 | Forward Kinematics | 83 | 101 |
| 3.2.1 | Problem statement | 83 | 101 |
| 3.2.2 | The product of exponentials formula | 85 | 103 |
| 3.2.3 | Parameterization of manipulators via twists | 91 | 109 |
| 3.2.4 | Manipulator workspace | 95 | 113 |
| 3.3 | Inverse Kinematics | 97 | 115 |
| 3.3.1 | A planar example | 97 | 115 |
| 3.3.2 | Paden-Kahan subproblems | 99 | 117 |
| 3.3.3 | Solving inverse kinematics using subproblems | 104 | 122 |
| 3.3.4 | General solutions to inverse kinematics problems | 108 | 126 |
| 3.4 | The Manipulator Jacobian | 115 | 133 |
| 3.4.1 | End-effector velocity | 115 | 133 |
| 3.4.2 | End-effector forces | 121 | 139 |
| 3.4.3 | Singularities | 123 | 141 |
| 3.4.4 | Manipulability | 127 | 145 |
| 3.5 | Redundant and Parallel Manipulators | 129 | 147 |
| 3.5.1 | Redundant manipulators | 129 | 147 |
| 3.5.2 | Parallel manipulators | 132 | 150 |
| 3.5.3 | Four-bar linkage | 135 | 153 |
| 3.5.4 | Stewart platform | 138 | 156 |
| 3.6 | Summary | 143 | 161 |
| 3.7 | Bibliography | 144 | 162 |
| 3.8 | Exercises | 146 | 164 |
