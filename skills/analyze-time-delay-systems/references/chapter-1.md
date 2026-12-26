# 第1节 历史状态与解

<!-- study:start -->
## 按问题精读

- [§1.2 历史函数与分步法](readings/1.2.md)
<!-- study:end -->

## §1.1 时滞位置

相同的 50 ms 为什么可能给出不同闭环？

传感滞后作用于测量历史，执行滞后作用于过去控制输入。两者穿过非线性、时变或采样环节时通常不能任意移动。

复核　给每个信号标明生成、读取与执行时刻，先画带时间戳的方框图。

§1.1 · Models with Time-Delay · 书页 1 · PDF 20

## §1.2 历史函数

为什么只给 x(0) 不足以开始求解？

对 ẋ(t)=Ax(t)+A₁x(t−h)，第一段右端已使用负时间数据。必须给出区间 [−h,0] 上的初始历史。

复核　找两条在零时刻相等、在 −h 处不同的历史。若 A₁ 没有消去差异，初始右导数就不同。

§1.2 · Solution Concept, the Step Method and the State of TDS · 书页 13 · PDF 32

## §1.3 滞后型与中立型

延迟项中出现过去的最高阶导数意味着什么？

系统可能为中立型，需要分析差分算子及历史的相容条件。普通滞后型的稳定结论不能直接移植。

复核　逐项标明导数阶次。检查差分部分在高频下是否仍稳定。

§1.3 · General Functional-Differential Equations · 书页 17 · PDF 36

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 1 | Introduction | 1 | 20 |
| 1.1 | Models with Time-Delay | 1 | 20 |
| 1.1.1 | Showering Person | 1 | 20 |
| 1.1.2 | Sampled-Data Control and NCSs | 3 | 22 |
| 1.1.3 | Congestion Control in Communication Networks | 5 | 24 |
| 1.1.4 | Drilling System Model | 6 | 25 |
| 1.1.5 | Long Line with Tunnel Diode and Models of Lasers | 9 | 28 |
| 1.1.6 | Vehicular Traffic Flows | 10 | 29 |
| 1.1.7 | Neural Networks, Population Dynamics, and Epidemic Models | 11 | 30 |
| 1.2 | Solution Concept, the Step Method and the State of TDS | 13 | 32 |
| 1.2.1 | Classification of TDSs and the Step Method for Retarded Differential Equations (RDEs) | 14 | 33 |
| 1.2.2 | The Step Method for Neutral Type Differential Equations (NDEs) | 16 | 35 |
| 1.3 | General Functional-Differential Equations | 17 | 36 |
| 1.3.1 | Initial Value (Cauchy) Problem for General RDEs | 17 | 36 |
| 1.3.2 | Initial Value Problem for NDEs | 19 | 38 |
| 1.4 | TDSs and Infinite-Dimensional Systems | 20 | 39 |
| 1.4.1 | TDSs and PDE | 20 | 39 |
| 1.4.2 | TDSs and Abstract Systems in Hilbert or Banach Spaces | 20 | 39 |
| 1.5 | A Historical Note | 22 | 41 |
