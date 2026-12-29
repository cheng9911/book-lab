# 第10节 其他控制问题

<!-- study:start -->
## 按问题精读

- [§10 如何识别可转化的控制问题](readings/10.md)
- [§10.1 仿射系统族的多指标优化](readings/10.1.md)
- [§10.2 线性时不变扰动与频率缩放](readings/10.2.md)
- [§10.3 保持非负状态的反馈设计](readings/10.3.md)
- [§10.4 常时滞系统的稳定与反馈](readings/10.4.md)
- [§10.5 带增益约束的解析插值](readings/10.5.md)
- [§10.6 最优控制的逆问题](readings/10.6.md)
- [§10.7 状态实现与量化噪声](readings/10.7.md)
- [§10.8 多指标线性二次高斯控制](readings/10.8.md)
- [§10.9 不定二次代价与多指标下界](readings/10.9.md)
<!-- study:end -->

## §10.4 时滞证书

为什么把当前值与延迟值一起放进矩阵？

固定时滞系统能量可加入过去区间的二次积分，求导后同时出现当前项和负的延迟端点项。

复核　若延迟随时间变化，积分下限求导还会带来 1−ḣ，需重新推导。

§10.4 · Linear Systems with Delays · 书页 144 · PDF 156

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 10 | Miscellaneous Problems | 141 | 153 |
| 10.1 | Optimization over an Affine Family of Linear Systems | 141 | 153 |
| 10.2 | Analysis of Systems with LTI Perturbations | 143 | 155 |
| 10.3 | Positive Orthant Stabilizability | 144 | 156 |
| 10.4 | Linear Systems with Delays | 144 | 156 |
| 10.5 | Interpolation Problems | 145 | 157 |
| 10.6 | The Inverse Problem of Optimal Control | 147 | 159 |
| 10.7 | System Realization Problems | 148 | 160 |
| 10.8 | Multi-Criterion LQG | 150 | 162 |
| 10.9 | Nonconvex Multi-Criterion Quadratic Problems | 151 | 163 |
