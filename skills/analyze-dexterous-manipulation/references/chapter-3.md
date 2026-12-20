# 第3节 机械臂运动学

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
