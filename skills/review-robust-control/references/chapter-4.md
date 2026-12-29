# 第4节 信号空间与范数

<!-- study:start -->
## 按问题精读

- [§4 两种性能范数的选择](readings/4.md)
- [§4.1 希尔伯特空间与正交误差](readings/4.1.md)
- [§4.2 从虚轴边界到稳定空间](readings/4.2.md)
- [§4.3 用格拉米矩阵求 H₂](readings/4.3.md)
- [§4.4 峰值增益的下界与证书](readings/4.4.md)
- [§4.5 从脉冲能量读到噪声方差](readings/4.5.md)
- [§4.6 练习串讲 · 拼接输出后的范数](readings/4.6.md)
<!-- study:end -->

## §4.2 两种范数

H₂ 和 H∞ 各在衡量什么？

稳定连续系统的 H₂ 范数可由冲激响应能量开方得到，通常还要求严格真有理。H∞ 范数取频率响应最大奇异值的上确界。

复核　含非零直接通道时连续时间 H₂ 一般无穷，H∞ 仍可能有限。

§4.2 · H2 and H∞ Spaces · 书页 47 · PDF 61

## §4.3 格拉姆矩阵

如何不用频率积分求 H₂？

对 Hurwitz A 且 D=0，解 AP+PAᵀ+BBᵀ=0，范数平方为 tr(CPCᵀ)。

复核　检查 Lyapunov 残差及对称性。最后一步要开方。

§4.3 · Computing L2 and H2 Norms · 书页 53 · PDF 67

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 4 | H2 and H-infty Spaces | 45 | 59 |
| 4.1 | Hilbert Spaces | 45 | 59 |
| 4.2 | H2 and H∞ Spaces | 47 | 61 |
| 4.3 | Computing L2 and H2 Norms | 53 | 67 |
| 4.4 | Computing L∞ and H∞ Norms | 55 | 69 |
| 4.5 | Notes and References | 61 | 75 |
| 4.6 | Problems | 62 | 76 |
