# 第2节 线性时滞系统

## §2.2 特征方程

线性定常时滞为什么会出现无限多个根？

代入指数解后有 det(sI−A−A₁e^(−sh))=0。指数使特征式一般不再是有限次多项式。

复核　h=0 应恢复 A+A₁ 的普通特征方程。有限阶近似可能掩盖高频根。

§2.2 · LTI TDSs: Characteristic Equation and Transfer Function · 书页 29 · PDF 48

## §2.3 临界时滞

怎样找 ẋ=−a x(t−h) 的首次失稳点？

取 a>0，令 s=jω。实部给 cos(ωh)=0，虚部给 ω=a sin(ωh)。首次正频交点为 ω=a、h=π/(2a)。

复核　由零时滞稳定再查穿越方向。临界点已有纯虚根，不能算渐近稳定。

§2.3 · Effects of the Delay on Stability: A Frequency Domain Analysis · 书页 36 · PDF 55

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 2 | Linear TDSs | 23 | 42 |
| 2.1 | Linear TDSs: Fundamental Matrix and Solution | 23 | 42 |
| 2.1.1 | LTI TDSs: The Variation-of-Constants Formula | 23 | 42 |
| 2.1.2 | General LTI RDE and the Variation-of-Constants Formula | 25 | 44 |
| 2.1.3 | Adjoint Equation and the Variation-of-Constants Formula for LTV RDE | 26 | 45 |
| 2.2 | LTI TDSs: Characteristic Equation and Transfer Function | 29 | 48 |
| 2.2.1 | A Simple RDE and Its Characteristic Roots | 29 | 48 |
| 2.2.2 | A General LTI RDE and Its Characteristic Roots | 29 | 48 |
| 2.2.3 | A Simple Neutral Differential Equation | 31 | 50 |
| 2.2.4 | LTI NDE: Characteristic Roots and ExponentialStability | 32 | 51 |
| 2.2.5 | On Robustness of Stability of NDE with Respect to Small Delays | 33 | 52 |
| 2.2.6 | NDE with Strongly Stable Difference Operators | 35 | 54 |
| 2.2.7 | Transfer Function Matrix of a TDS | 36 | 55 |
| 2.3 | Effects of the Delay on Stability: A Frequency Domain Analysis | 36 | 55 |
| 2.3.1 | Destabilizing and Stabilizing Effects of the Delay | 36 | 55 |
| 2.3.2 | Direct Method for Stability of Single DelayCharacteristic Equation | 37 | 56 |
| 2.4 | On Controllability and Observability of TDSs | 43 | 62 |
| 2.4.1 | Controllability | 43 | 62 |
| 2.4.2 | Observability | 46 | 65 |
| 2.4.3 | Stabilizability and Detectability | 48 | 67 |
