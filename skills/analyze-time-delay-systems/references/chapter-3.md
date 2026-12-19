# 第3节 稳定性判据

## §3.1 历史能量

为什么 Lyapunov 函数常改成泛函？

当前状态相同的两条轨迹可能有不同的未来。泛函可以同时衡量当前值与过去区间。

复核　对固定 h，积分项 ∫[t−h,t] xᵀQx 的导数为当前项减去滞后端点项。

§3.1 · General TDS and the Direct Lyapunov Method · 书页 51 · PDF 69

## §3.3 无关时滞的条件

未知常值时滞可以怎样初筛？

取 V=xᵀPx 加历史二次积分。固定 h 时导数矩阵的块为 AᵀP+PA+Q、PA₁、A₁ᵀP 和 −Q。若 P,Q 正定且整体负定，则得到与 h 数值无关的充分条件。

复核　不可行时改用有界时滞信息，不据此宣告系统不稳定。

§3.3 · Delay-Independent Conditions for Linear TDSs · 书页 63 · PDF 81

## §3.6 时滞相关条件

已知 h 的上界能带来什么？

用 x(t)−x(t−h) 等于区间内导数积分，把时滞长度引入估计，借助积分不等式构造可检验条件。

复核　数值二分前确认条件随候选上界单调。所得通常是可证明的下界。

§3.6 · Delay-Dependent Conditions: The Krasovskii Method · 书页 88 · PDF 106

## §3.7 变化率

时变下限求导漏掉哪个系数？

∫[t−h(t),t] f(s)ds 求导得 f(t)−(1−ḣ(t))f(t−h(t))。

复核　当 ḣ=1，延迟端点在时间轴上静止。此时不能再靠原来的负项证明下降。

§3.7 · Interval or Non-small Time-Varying Delay · 书页 101 · PDF 119

## §3.10 积分松弛

为什么引入区间平均状态？

只保留端点差时可能损失区间形状信息。Wirtinger 型估计能用额外积分量收紧某些二次积分界。

复核　同时记录允许时滞、矩阵规模和求解精度。更多变量不保证更有效。

§3.10 · Wirtinger's Inequality, Its Extensions, and Augmented Lyapunov Functionals · 书页 118 · PDF 136

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 3 | Lyapunov-Based Stability Analysis | 51 | 69 |
| 3.1 | General TDS and the Direct Lyapunov Method | 51 | 69 |
| 3.1.1 | The Stability Notions and Preliminaries | 52 | 70 |
| 3.1.2 | Lyapunov–Krasovskii Approach: RDE | 53 | 71 |
| 3.1.3 | Lyapunov–Razumikhin Approach: RDE | 55 | 73 |
| 3.1.4 | Lyapunov–Krasovskii Approach: NDE | 57 | 75 |
| 3.2 | A Linear Matrix Inequality Approach to Stability | 59 | 77 |
| 3.2.1 | Stability of Linear Uncertain Systemsand Simple LMIs | 59 | 77 |
| 3.2.2 | Standard LMI Problems | 61 | 79 |
| 3.2.3 | Schur Complement Lemma and S-Procedure | 62 | 80 |
| 3.3 | Delay-Independent Conditions for Linear TDSs | 63 | 81 |
| 3.3.1 | LMIs Via the Krasovskii Approach: RDE | 63 | 81 |
| 3.3.2 | LMIs Via the Razumikhin Approach: RDE | 64 | 82 |
| 3.3.3 | Robust Stability of Linear RDE with Polytopic Type or Norm-Bounded Uncertainties | 67 | 85 |
| 3.3.4 | LMIs Via the Krasovskii Approach: NDE | 69 | 87 |
| 3.4 | Lyapunov–Krasovskii Method for Linear Descriptor TDSs | 70 | 88 |
| 3.4.1 | Preliminaries on Descriptor Systems | 71 | 89 |
| 3.4.2 | Descriptor Systems with Discrete Delays | 73 | 91 |
| 3.4.3 | The Direct Lyapunov–Krasovskii Methodfor Descriptor Delay Systems | 74 | 92 |
| 3.4.4 | LMIs for the Delay-Independent Stability | 76 | 94 |
| 3.4.5 | LMI for the Strong Stability of the Difference Operator | 77 | 95 |
| 3.5 | Delay-Dependent Criteria: Preliminaries | 79 | 97 |
| 3.5.1 | Model Transformations and the Descriptor Method | 80 | 98 |
| 3.5.2 | The Descriptor Method for Uncertain Systems | 82 | 100 |
| 3.5.3 | The Descriptor Method: Neutral Type Systems | 83 | 101 |
| 3.5.4 | Singularly Perturbed Systems and the Descriptor Method | 84 | 102 |
| 3.5.5 | Free-Weighting Matrices Technique and Integral Inequalities | 86 | 104 |
| 3.6 | Delay-Dependent Conditions: The Krasovskii Method | 88 | 106 |
| 3.6.1 | Simple Delay-Dependent Conditions | 88 | 106 |
| 3.6.2 | Improved Delay-Dependent Conditions | 90 | 108 |
| 3.6.3 | Further Improvement: A Reciprocally ConvexApproach | 95 | 113 |
| 3.6.4 | About the Reduced-Order LMI Conditions | 99 | 117 |
| 3.7 | Interval or Non-small Time-Varying Delay | 101 | 119 |
| 3.8 | Stability of Linear Systems with Distributed Delays | 103 | 121 |
| 3.9 | General Lyapunov Functionals for LTI Retarded Systems | 108 | 126 |
| 3.9.1 | Necessary Stability Conditions and General Lyapunov Functionals | 109 | 127 |
| 3.9.2 | About the Discretized Lyapunov Functional Method | 114 | 132 |
| 3.9.3 | Simple, Augmented, and General Lyapunov Functionals | 115 | 133 |
| 3.10 | Wirtinger's Inequality, Its Extensions, and Augmented Lyapunov Functionals | 118 | 136 |
| 3.10.1 | Wirtinger-Based Integral Inequalities | 119 | 137 |
| 3.10.2 | Stability of Linear Systems with Constant Delays Via Augmented Lyapunov Functionals | 121 | 139 |
| 3.11 | About the Stability Analysis of Nonlinear TDSs | 125 | 143 |
| 3.11.1 | Stability in the First Approximation | 125 | 143 |
| 3.12 | Notes | 133 | 151 |
