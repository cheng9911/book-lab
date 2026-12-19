# 第5节 控制器设计

## §5.1 预测补偿

输入延迟 h 已知时如何预测 x(t+h)？

对 ẋ=Ax+Bu(t−h)，预测值为 e^(Ah)x(t) 加 ∫[t−h,t] e^(A(t−s))Bu(s)ds。积分只需要过去输入。

复核　延迟失配、积分离散化和输入饱和都会改变预测误差。使用实际施加的输入记录。

§5.1 · The Predictor-Based Design and LQR · 书页 199 · PDF 216

## §5.4 饱和与吸引域

为什么执行器受限后常要求局部结论？

大信号区控制力无法按线性反馈无限增长。可找落在允许输入区域内的不变集，给出初始历史的可接受范围。

复核　既要检查当前状态，也要检查输入缓冲区中的历史命令。

§5.4 · Control of TDSs Under Actuator Saturation · 书页 225 · PDF 242

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 5 | Control Design for TDSs | 199 | 216 |
| 5.1 | The Predictor-Based Design and LQR | 199 | 216 |
| 5.1.1 | Predictor-Based Control: Constant Input Delay | 199 | 216 |
| 5.1.2 | The Predictor-Based Design and the ReductionApproach | 200 | 217 |
| 5.1.3 | Infinite Horizon LQR: Constant Input Delay | 202 | 219 |
| 5.1.4 | Infinite Horizon LQR: Constant State Delay | 203 | 220 |
| 5.1.5 | Extension to H∞ Control: Constant State Delay | 207 | 224 |
| 5.2 | LMI-Based Design: Time-Varying Delays | 209 | 226 |
| 5.2.1 | State-Feedback Control: An Uncertain Input Delay | 209 | 226 |
| 5.2.2 | H∞ Filtering: A Time-Varying Measurement Delay | 212 | 229 |
| 5.3 | H∞ Control Via Descriptor Discretized Lyapunov Functional Method | 215 | 232 |
| 5.3.1 | L2-Gain Analysis | 216 | 233 |
| 5.3.2 | H∞ Control | 222 | 239 |
| 5.4 | Control of TDSs Under Actuator Saturation | 225 | 242 |
| 5.4.1 | Delay-Dependent Methods and the First Delay Interval | 227 | 244 |
| 5.4.2 | Solution Bounds Via the Lyapunov–Krasovskii Method | 227 | 244 |
| 5.4.3 | Control Under Actuator Saturation: RegionalStabilization | 232 | 249 |
| 5.4.4 | Generalized Sector Condition | 238 | 255 |
| 5.5 | Notes | 241 | 258 |
| 5.5.1 | Stability and Control of Systems with State-Dependent Delay | 241 | 258 |
