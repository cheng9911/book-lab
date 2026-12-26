# 第6节 逆运动学

<!-- study:start -->
## 按问题精读

- [§6 逆运动学从一个点开始](readings/6.md)
- [§6.1 解析逆解怎样把六个未知量拆开](readings/6.1.md)
- [§6.1.1 PUMA 型六转轴的肩、肘与腕](readings/6.1.1.md)
- [§6.1.2 Stanford 型机械臂的伸缩量](readings/6.1.2.md)
- [§6.2 解析解怎样成为数值逆解的起点](readings/6.2.md)
- [§6.2.1 牛顿法为什么会停在离目标一米的地方](readings/6.2.1.md)
- [§6.2.2 数值逆解怎样同时修正位置与朝向](readings/6.2.2.md)
- [§6.3 逆速度与冗余关节分配](readings/6.3.md)
- [§6.4 末端走了一圈，关节回来了没有](readings/6.4.md)
- [§6.5 拿到一组逆解后怎样验收](readings/6.5.md)
- [§6.6 IKinBody 与 IKinSpace 怎样选](readings/6.6.md)
- [§6.7 从一根转轴读懂逆解的文献线索](readings/6.7.md)
- [§6.8 逆运动学十五题逐题拆解](readings/6.8.md)
<!-- study:end -->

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

<!-- review:start -->
## 本站补讲与交互复算

### §6.1.1 为什么六轴逆解要先求腕心？

PUMA 型球腕的后三轴交于一点。令 u 为从腕心到工具原点、沿工具轴系表达的向量。由目标位置 p 和旋转 R 得腕心 p − Ru。若工具长 100 mm，朝向从正 x 改为正 y 而笔尖不动，腕心会移动约 141.4 mm。对每个肩肘分支单独解腕角，并将整组关节角代回原目标。

6R PUMA-Type Arm · 起页 219 / PDF 239
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 6 | Inverse Kinematics | 217 | 237 |
| 6.1 | Analytic Inverse Kinematics | 219 | 239 |
| 6.1.1 | 6R PUMA-Type Arm | 219 | 239 |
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
