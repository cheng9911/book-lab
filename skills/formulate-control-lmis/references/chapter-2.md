# 第2节 标准问题与矩阵工具

<!-- study:start -->
## 按问题精读

- [§2 给矩阵问题选求解路线](readings/2.md)
- [§2.1 线性矩阵不等式与分块消元](readings/2.1.md)
- [§2.2 四种标准问题与共同边界](readings/2.2.md)
- [§2.3 椭球算法如何切掉无解区域](readings/2.3.md)
- [§2.4 内点法与对数行列式障碍](readings/2.4.md)
- [§2.5 严格可行与边界可行](readings/2.5.md)
- [§2.6 舒尔补与严格可行性](readings/2.6.md)
- [§2.7 可解析的稳定、无源与增益条件](readings/2.7.md)
<!-- study:end -->

## §2.1 仿射性

矩阵里有未知数就叫 LMI 吗？

F₀+ΣxᵢFᵢ 必须对决策量仿射，且矩阵对称。对每个固定向量取二次型得到线性半空间，交集因此凸。

复核　固定 A 时 AᵀP+PA 对 P 仿射，若 A 和 P 一起优化则通常双线性。

§2.1 · Linear Matrix Inequalities · 书页 7 · PDF 19

## §2.2 外层二分

衰减率 α 与 P 的乘积如何处理？

固定 α 后，AᵀP+PA+2αP≺0 成为 LMI。对 P≻0，给定 α 可行时更小的 α 仍可行，故可从外层二分。

复核　上下界必须一可行一不可行。额外约束依赖 α 时重新确认单调性。

§2.2 · Some Standard Problems · 书页 9 · PDF 21

## §2.5 严格不等式

用 P⪰I 替代 P≻0 何时合理？

若所有相关约束同次齐次且允许整体正缩放，可放大任一严格可行证书。含固定尺度的性能约束未必允许。

复核　固定 trace(P)=1 时，维数超过一再加 P⪰I 必然矛盾。

§2.5 · Strict and Nonstrict LMIs · 书页 18 · PDF 30

## §2.6 舒尔补

如何去掉逆矩阵项 B C⁻¹Bᵀ？

C≻0 时，A−BC⁻¹Bᵀ≻0 等价于以 A、C 为对角块、B 和 Bᵀ 为非对角块的整体矩阵正定。

复核　C 奇异时不能沿用普通逆。负定版本要同时核对主块符号。

§2.6 · Miscellaneous Results on Matrix Inequalities · 书页 22 · PDF 34

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 2 | Some Standard Problems Involving LMIs | 7 | 19 |
| 2.1 | Linear Matrix Inequalities | 7 | 19 |
| 2.2 | Some Standard Problems | 9 | 21 |
| 2.3 | Ellipsoid Algorithm | 12 | 24 |
| 2.4 | Interior-Point Methods | 14 | 26 |
| 2.5 | Strict and Nonstrict LMIs | 18 | 30 |
| 2.6 | Miscellaneous Results on Matrix Inequalities | 22 | 34 |
| 2.7 | Some LMI Problems with Analytic Solutions | 24 | 36 |
