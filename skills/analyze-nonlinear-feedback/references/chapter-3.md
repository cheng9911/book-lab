# 第3节 Lyapunov 基础

<!-- study:start -->
## 按问题精读

- [§3.3 临界线性化与局部稳定](readings/3.3.md)
<!-- study:end -->

## §3.3 临界线性化

线性化出现零特征值意味着什么？

一阶近似无法判定高阶项在中心方向上的作用。需要直接分析非线性项。

复核　ẋ=−x³ 和 ẋ=x³ 在原点线性化相同，却分别吸引和排斥。

§3.3 · Linearization and Local Stability · 书页 53 · PDF 69

## §3.4 不变集原理

V̇≤0 怎样升级为渐近收敛？

在紧的正向不变集上，求 V̇=0 集合内最大的正向不变部分。若仅有目标平衡点，才得到该区域内的收敛。

复核　对有阻尼振子，速度为零会令耗散瞬间为零。还要检查加速度能否持续为零。

§3.4 · Lyapunov's Direct Method · 书页 57 · PDF 73

## §3.5 吸引域估计

如何从候选函数给出带范围的结论？

找完全落在下降条件成立区的紧子水平集，验证边界向内并分析零导数集。

复核　ẋ=−x+x³、V=x²/2 时，任意 0<c<1/2 的子水平集可用于原点吸引证明。

§3.5 · System Analysis Based on Lyapunov · 书页 77 · PDF 93

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 3 | Fundamentals of Lyapunov Theory | 40 | 56 |
| 3.3 | Linearization and Local Stability | 53 | 69 |
| 3.4 | Lyapunov's Direct Method | 57 | 73 |
| 3.5 | System Analysis Based on Lyapunov | 77 | 93 |
