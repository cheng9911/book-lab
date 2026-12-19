# 频谱与离散分析

## 让频谱的横轴和幅值可复现

先辨别单次、周期或离散记录。分别注明变换约定、采样间隔、观测长度和归一化。峰的位置和峰的高度需要各自的校验信号。

§D.1–D.2 对照傅里叶变换与级数。§D.3–D.4 过渡到离散时间、DFT 与 FFT，再回读 §7.3 的加速度谱。

**本章任务**　用 fs=1000 Hz、N=2000 验证 0.5 Hz 栅格。10 Hz 的整周期余弦在第 20 个正频率索引出现，索引从 0 开始。

## D.1 连续傅里叶变换

采用 exp(−jωt) 约定，延迟 d 使频谱乘 exp(−jωd)，幅值不变而相位改变。

[展开教程与实验](lessons/D.1.md)

> 书页 495 · PDF 496 · Fourier Transform of a Continuous Time Function

## D.1.1 连续变换的常用性质

延迟改变相位，微分在满足边界条件时对应频域乘虚角频率，时间拉伸则反向压缩频率轴。处理截断信号时先考虑端点突变，不能忽略截断对导数的贡献。

> 书页 496 · PDF 497 · Main properties of the Fourier transform

## D.2 傅里叶级数

在一周期 P 内对 x(t)exp(−j2πkt/P) 积分再除以 P。k=0 是平均值。

[展开教程与实验](lessons/D.2.md)

> 书页 497 · PDF 498 · Fourier Series of a Periodic Continuous Function

## D.3 离散时间信号的频谱

对采样序列按整数索引求复指数加权和，归一化角频率以 2π 为周期。模拟频率相差整数倍采样率时会产生相同采样序列，因此抗混叠要在采样前完成。

> 书页 498 · PDF 499 · Fourier Transform of a Discrete Time Function

## D.3.1 有限长度 DFT

N 个样本对应 N 个等间距频率点。实信号的后半区与前半区满足共轭对称，直流和偶数 N 的奈奎斯特点没有成对的不同频点。重建时明确正逆变换的归一化因子。

> 书页 499 · PDF 500 · Discrete Fourier transform

## D.4 采样与 FFT

Δf=fs/N。采样率影响可表示频带，观测时长 N/fs 影响分辨能力。

[展开教程与实验](lessons/D.4.md)

> 书页 500 · PDF 501 · Fourier Analysis of Signals Using DFT (and FFT)


## 章节测试

采样率 2048 Hz、记录 4096 个样本，DFT 原始间距是多少 Hz？

**参考答案**　0.5。2048/4096=0.5。

[返回索引](index.md)
