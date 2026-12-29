# 第8节 不确定性与鲁棒性

<!-- study:start -->
## 按问题精读

- [§8 把模型误差接回反馈环](readings/8.md)
- [§8.1 加性、乘性与结构化误差](readings/8.1.md)
- [§8.2 小增益定理的严格边界](readings/8.2.md)
- [§8.3 不同误差位置对应哪条闭环通道](readings/8.3.md)
- [§8.4 鲁棒性能的两项预算](readings/8.4.md)
- [§8.5 输入误差与输出指标错位](readings/8.5.md)
- [§8.6 多回路同时变化的危险](readings/8.6.md)
- [§8.7 从文献中辨认不确定集合](readings/8.7.md)
- [§8.8 练习串讲 · 实常数和动态满块的稳定半径](readings/8.8.md)
<!-- study:end -->

## §8.1 不确定性位置

加性和乘性模型有什么不同？

加性模型约束绝对偏差，乘性模型约束相对偏差。名义响应接近零时，相对误差可能异常大。

复核　MIMO 中左乘与右乘对应不同端口，需写完整矩阵次序。

§8.1 · Model Uncertainty · 书页 129 · PDF 143

## §8.2 小增益判据

何时能用一个峰值判断鲁棒稳定？

已知名义互连内部稳定，归一化稳定扰动满足范数不超过 1。若扰动所见回路 M 的 H∞ 范数小于 1，可保证稳定。

复核　对实参数和重复块，任意复满块模型可能过于保守。

§8.2 · Small Gain Theorem · 书页 137 · PDF 151

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 8 | Uncertainty and Robustness | 129 | 143 |
| 8.1 | Model Uncertainty | 129 | 143 |
| 8.2 | Small Gain Theorem | 137 | 151 |
| 8.3 | Stability under Unstructured Uncertainties | 141 | 155 |
| 8.4 | Robust Performance | 147 | 161 |
| 8.5 | Skewed Specifications | 150 | 164 |
| 8.6 | Classical Control for MIMO Systems | 154 | 168 |
| 8.7 | Notes and References | 157 | 171 |
| 8.8 | Problems | 158 | 172 |
