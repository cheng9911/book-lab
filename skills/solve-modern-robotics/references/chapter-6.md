# 第6节 逆运动学

## §6.1 逆解分支

二连杆的两个肘形如何保留？

由目标半径求 c₂=(r²−l₁²−l₂²)/(2l₁l₂)，再用 atan2(±√(1−c₂²),c₂) 分别取角。

复核　明显超出 [−1,1] 表示不可达。仅对数值舍入作夹紧。

§6.1 · Analytic Inverse Kinematics · 书页 219 · PDF 239

## §6.2 本体逆解

目标误差应配哪一种雅可比？

Vb=Log(T(q)⁻¹Td)∨ 表示本体误差。局部迭代用 Δq=Jb⁺Vb，更新后重算位姿。

复核　分别报告角误差和位置误差。步长小也可能是奇异或限位造成的停滞。

§6.2 · Numerical Inverse Kinematics · 书页 224 · PDF 244

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 6 | Inverse Kinematics | 217 | 237 |
| 6.1 | Analytic Inverse Kinematics | 219 | 239 |
| 6.1.2 | Stanford-Type Arms | 223 | 243 |
| 6.2 | Numerical Inverse Kinematics | 224 | 244 |
| 6.2.1 | Newton–Raphson Method | 225 | 245 |
| 6.2.2 | Numerical Inverse Kinematics Algorithm | 225 | 245 |
| 6.3 | Inverse Velocity Kinematics | 230 | 250 |
| 6.4 | A Note on Closed Loops | 232 | 252 |
| 6.5 | Summary | 233 | 253 |
| 6.6 | Software | 233 | 253 |
| 6.7 | Notes and References | 234 | 254 |
| 6.8 | Exercises | 234 | 254 |
