# 第7节 采样与网络控制

## §7.1 采样锯齿时滞

保持器怎样改写成时滞模型？

在 [tₖ,tₖ₊₁) 内，Kx(tₖ)=Kx(t−τ)，其中 τ=t−tₖ。延迟以斜率 1 增长并在采样时复位。

复核　要求 ḣ 严格小于 1 的判据不能直接用于采样锯齿。

§7.1 · Preliminaries on Sampled-Data Control · 书页 273 · PDF 290

## §7.5 数据年龄

网络延迟等于闭环使用数据的年龄吗？

在执行器更新之间，数据年龄由当前时刻减去正在使用样本的生成时刻得到。它包含传输、等待和连续丢包导致的保持。

复核　用时间戳重建实际采用顺序，不能把晚到的过期包当新数据。

§7.5 · A Time-Delay Model of an NCS: Sampling, Packet Dropouts, and Communication Delays · 书页 309 · PDF 326

## §7.6 轮询调度

轮询下各传感器的延迟能用一个常数替代吗？

每次更新通常只刷新一部分通道，其余值继续保持。可按调度模式写出各通道误差与复位。

复核　分别记录各通道最大年龄及一次完整轮询周期。

§7.6 · NCSs Under Scheduling Protocols: Round Robin Protocol · 书页 314 · PDF 331

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 7 | Sampled-Data and NCSs: A Time-Delay Approach | 273 | 290 |
| 7.1 | Preliminaries on Sampled-Data Control | 273 | 290 |
| 7.1.1 | Discretization of LTI Sampled-Data Systems | 274 | 291 |
| 7.1.2 | Effects of Sampling on Stability | 275 | 292 |
| 7.1.3 | Three Main Approaches to Sampled-Data Control | 278 | 295 |
| 7.2 | Stability and L2-Gain Analysis of Sampled-Data Systems | 279 | 296 |
| 7.2.1 | Time-Dependent Lyapunov Functional Method | 281 | 298 |
| 7.2.2 | Simple Stability Conditions: Variable Sampling | 282 | 299 |
| 7.2.3 | An Improved Sampled-Data Analysis | 286 | 303 |
| 7.3 | Sampled-Data Control of Switched Affine Systems | 292 | 309 |
| 7.3.1 | Stabilization by Continuous State-Dependent Switching | 292 | 309 |
| 7.3.2 | Practical Stabilization by Sampled-Data Switching | 294 | 311 |
| 7.4 | Wirtinger's Inequality and Sampled-Data Control | 299 | 316 |
| 7.4.1 | Input–Output Approach to Stability Via Wirtinger's Inequality | 301 | 318 |
| 7.4.2 | Wirtinger-Based Lyapunov Functionals and LMIs: Variable Sampling and Constant Input/Output Delay | 302 | 319 |
| 7.5 | A Time-Delay Model of an NCS: Sampling, Packet Dropouts, and Communication Delays | 309 | 326 |
| 7.6 | NCSs Under Scheduling Protocols: Round Robin Protocol | 314 | 331 |
| 7.6.1 | NCSs Under RR Protocol and the Switched System Model | 315 | 332 |
| 7.6.2 | Stability and L2-Gain Analysis of NCSs: Variable ηk | 320 | 337 |
| 7.6.3 | Stability and L2-Gain Analysis of NCSs: Constant η | 324 | 341 |
| 7.6.4 | Examples | 327 | 344 |
| 7.7 | NCSs Under TOD Protocol | 330 | 347 |
| 7.7.1 | NCS Under TOD Protocol and the Hybrid Time-Delay Model | 331 | 348 |
| 7.7.2 | ISS Under TOD and Quantization | 335 | 352 |
| 7.7.3 | Examples | 340 | 357 |
| 7.8 | Discrete-Time NCSs | 342 | 359 |
| 7.8.1 | NCSs Under TOD Protocol and a Hybrid Time-Delay Model | 342 | 359 |
| 7.8.2 | Partial Exponential Stability of the Discrete-Time Hybrid Delayed System | 345 | 362 |
| 7.9 | Notes | 349 | 366 |
