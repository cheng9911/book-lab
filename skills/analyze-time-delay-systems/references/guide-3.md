# 核算网络闭环的样本年龄

1. 收集采样周期、时钟基准、处理时延、最长连续丢包数及执行器保持方式。

2. 固定周期 T，最多连续丢 N 包，按序采用且成功包总延迟不超过 d。更新前最坏年龄可用 (N+1)T+d 上界估计。

3. T=10 ms，N=2，d=4 ms，最坏年龄上界 34 ms。无丢包也仍有 14 ms。

4. 若时钟不同步、旧包能覆盖新包或队列可无限积压，需先修正假设。把年龄序列与稳定性判据允许的时变模式逐条对照。

## 核对依据

- §7.1 · Preliminaries on Sampled-Data Control · 书页 273 · PDF 290　在 [tₖ,tₖ₊₁) 内，Kx(tₖ)=Kx(t−τ)，其中 τ=t−tₖ。延迟以斜率 1 增长并在采样时复位。 要求 ḣ 严格小于 1 的判据不能直接用于采样锯齿。

- §7.5 · A Time-Delay Model of an NCS: Sampling, Packet Dropouts, and Communication Delays · 书页 309 · PDF 326　在执行器更新之间，数据年龄由当前时刻减去正在使用样本的生成时刻得到。它包含传输、等待和连续丢包导致的保持。 用时间戳重建实际采用顺序，不能把晚到的过期包当新数据。

- §7.6 · NCSs Under Scheduling Protocols: Round Robin Protocol · 书页 314 · PDF 331　每次更新通常只刷新一部分通道，其余值继续保持。可按调度模式写出各通道误差与复位。 分别记录各通道最大年龄及一次完整轮询周期。

- §3.7 · Interval or Non-small Time-Varying Delay · 书页 101 · PDF 119　∫[t−h(t),t] f(s)ds 求导得 f(t)−(1−ḣ(t))f(t−h(t))。 当 ḣ=1，延迟端点在时间轴上静止。此时不能再靠原来的负项证明下降。
