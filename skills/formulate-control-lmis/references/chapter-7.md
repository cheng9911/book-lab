# 第7节 状态反馈设计

<!-- study:start -->
## 按问题精读

- [§7 从性能分析转到反馈综合](readings/7.md)
- [§7.1 静态全状态反馈的信号流](readings/7.1.md)
- [§7.2 同时保证稳定、可保持区域与输入限幅](readings/7.2.md)
- [§7.3 压缩扰动可达集的反馈](readings/7.3.md)
- [§7.4 初态响应与二次性能设计](readings/7.4.md)
- [§7.5 由扰动到性能输出的增益综合](readings/7.5.md)
- [§7.6 非线性系统的观测器反馈](readings/7.6.md)
<!-- study:end -->

## §7.1 变量代换

状态反馈 u=Kx 如何避免 PBK？

取 Q=P⁻¹，原不等式左右合同乘 Q，令 Y=KQ，得到 AQ+BY 加其转置负定。

复核　用 KQ=Y 解回 K。原闭环用 A+BK，负反馈约定要同步换号。

§7.1 · Static State-Feedback Controllers · 书页 99 · PDF 111

## §7.2 反馈公共性

多模型下能否每个顶点用独立 Y？

若需要一个固定增益，共用 Q 和 Y 可恢复同一 K。不同 Yᵢ 一般恢复出不同控制器。

复核　除非参数可测且已证明调度规律，否则不能把多个控制器当成一个。

§7.2 · State Properties · 书页 100 · PDF 112

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 7 | State-Feedback Synthesis for LDIs | 99 | 111 |
| 7.1 | Static State-Feedback Controllers | 99 | 111 |
| 7.2 | State Properties | 100 | 112 |
| 7.3 | Input-to-State Properties | 104 | 116 |
| 7.4 | State-to-Output Properties | 107 | 119 |
| 7.5 | Input-to-Output Properties | 109 | 121 |
| 7.6 | Observer-Based Controllers for Nonlinear Systems | 111 | 123 |
