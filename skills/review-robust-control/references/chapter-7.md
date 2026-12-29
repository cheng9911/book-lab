# 第7节 平衡降阶

<!-- study:start -->
## 按问题精读

- [§7 选择该保留的状态](readings/7.md)
- [§7.1 李雅普诺夫方程与能量](readings/7.1.md)
- [§7.2 平衡实现与联合尺度](readings/7.2.md)
- [§7.3 平衡截断的稳定性与误差界](readings/7.3.md)
- [§7.4 频率加权与相对误差](readings/7.4.md)
- [§7.5 阅读降阶文献时的证书清单](readings/7.5.md)
- [§7.6 练习串讲 · 从零能量方向找冗余状态](readings/7.6.md)
<!-- study:end -->

## §7.2 平衡坐标

哪些状态适合优先截断？

稳定最小实现经平衡后，可控与可观格拉姆矩阵为相同对角阵。小 Hankel 奇异值对应较弱的输入输出贡献。

复核　直接按原状态数值大小删项会依赖单位，先做平衡。

§7.2 · Balanced Realizations · 书页 107 · PDF 121

## §7.3 截断误差

怎样给标准平衡截断选阶？

稳定系统在标准分块条件下，H∞ 误差上界为两倍被丢弃 Hankel 奇异值之和。

复核　避免把相等奇异值簇从中切开。上界保守，仍需检查关键频带。

§7.3 · Model Reduction by Balanced Truncation · 书页 117 · PDF 131

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 7 | Balanced Model Reduction | 105 | 119 |
| 7.1 | Lyapunov Equations | 106 | 120 |
| 7.2 | Balanced Realizations | 107 | 121 |
| 7.3 | Model Reduction by Balanced Truncation | 117 | 131 |
| 7.4 | Frequency-Weighted Balanced Model Reduction | 124 | 138 |
| 7.5 | Notes and References | 126 | 140 |
| 7.6 | Problems | 127 | 141 |
