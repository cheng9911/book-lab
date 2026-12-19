# 附录D 频谱与离散分析

书页 495–501 · PDF 496–502

## 让频谱的横轴和幅值可复现

先辨别单次、周期或离散记录。分别注明变换约定、采样间隔、观测长度和归一化。峰的位置和峰的高度需要各自的校验信号。

§D.1–D.2 对照傅里叶变换与级数。§D.3–D.4 过渡到离散时间、DFT 与 FFT，再回读 §7.3 的加速度谱。

## 思考与复算

用 fs=1000 Hz、N=2000 验证 0.5 Hz 栅格。10 Hz 的整周期余弦在第 20 个正频率索引出现，索引从 0 开始。

## 原书小节定位

- §D.1　Fourier Transform of a Continuous Time Function · 书页 495 · PDF 496
- §D.1.1　Main properties of the Fourier transform · 书页 496 · PDF 497
- §D.2　Fourier Series of a Periodic Continuous Function · 书页 497 · PDF 498
- §D.3　Fourier Transform of a Discrete Time Function · 书页 498 · PDF 499
- §D.3.1　Discrete Fourier transform · 书页 499 · PDF 500
- §D.4　Fourier Analysis of Signals Using DFT (and FFT) · 书页 500 · PDF 501

## 连续傅里叶变换 · Fourier transform

§D.1 · 书页 495 · PDF 496

**时域延迟如何影响连续频谱？**

采用 exp(−jωt) 约定，延迟 d 使频谱乘 exp(−jωd)，幅值不变而相位改变。

整形器正是叠加多个不同相位的副本。频率用 Hz 时应把 ω 换为 2πf。

## 傅里叶级数 · Fourier series

§D.2 · 书页 497 · PDF 498

**如何得到周期波形的第 k 条复谱线？**

在一周期 P 内对 x(t)exp(−j2πkt/P) 积分再除以 P。k=0 是平均值。

频率位置由 P 决定，幅值由波形决定。单边实幅值与双边复系数的归一化不同。

## 采样与 FFT · FFT

§D.4 · 书页 500 · PDF 501

**采样频率 fs、N 个实测样本时，原始 DFT 栅格间距是多少？**

Δf=fs/N。采样率影响可表示频带，观测时长 N/fs 影响分辨能力。

补零只细化显示栅格。检查混叠、窗函数、周期截断和幅值归一化，再判谱峰。
