# 第6节 性能规格与限制

<!-- study:start -->
## 按问题精读

- [§6 把性能愿望写成可检验的约束](readings/6.md)
- [§6.1 不同断环位置的灵敏度](readings/6.1.md)
- [§6.2 加权性能与混合灵敏度](readings/6.2.md)
- [§6.3 从容差曲线选权函数](readings/6.3.md)
- [§6.4 幅值斜率、相位与非最小相位零点](readings/6.4.md)
- [§6.5 灵敏度积分与过渡带代价](readings/6.5.md)
- [§6.6 右半平面插值约束](readings/6.6.md)
- [§6.7 从单环整形到多变量整形](readings/6.7.md)
- [§6.8 练习串讲 · 由超调和调节时间估计带宽](readings/6.8.md)
<!-- study:end -->

## §6.2 加权灵敏度

如何把跟踪精度转成频域要求？

S=(I+PK)⁻¹，T=I−S。用低频较大的 Wₛ 约束 WₛS，再用高频权重限制 T 或 KS。

复核　标量低频要求绝对误差比例不超过 0.02 时，可取该频带权值 50 并约束加权峰值不超过 1。

§6.2 · Weighted H2 and H∞ Performance · 书页 85 · PDF 99

## §6.5 水床效应

灵敏度能否全频段压到很小？

在满足 Bode 灵敏度积分假设的连续系统中，压低一段频率的灵敏度通常要在别处付出峰值代价。

复核　先查开环不稳定极点、相对阶及积分适用条件，不机械套用零积分。

§6.5 · Bode’s Sensitivity Integral · 书页 98 · PDF 112

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 6 | Performance Specifications and Limitations | 81 | 95 |
| 6.1 | Feedback Properties | 81 | 95 |
| 6.2 | Weighted H2 and H∞ Performance | 85 | 99 |
| 6.3 | Selection of Weighting Functions | 89 | 103 |
| 6.4 | Bode’s Gain and Phase Relation | 94 | 108 |
| 6.5 | Bode’s Sensitivity Integral | 98 | 112 |
| 6.6 | Analyticity Constraints | 100 | 114 |
| 6.7 | Notes and References | 102 | 116 |
| 6.8 | Problems | 102 | 116 |
