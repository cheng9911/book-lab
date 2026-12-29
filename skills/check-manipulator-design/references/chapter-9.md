# 第9节 线性控制

<!-- study:start -->
## 按问题精读

- [§9 有轨迹还需要什么](readings/9.md)
- [§9.1 什么时候能单轴近似](readings/9.1.md)
- [§9.2 反馈的符号和量纲](readings/9.2.md)
- [§9.3 二阶响应与初值复核](readings/9.3.md)
- [§9.4 用反馈改变刚度和阻尼](readings/9.4.md)
- [§9.5 分开模型补偿和反馈](readings/9.5.md)
- [§9.6 跟踪一条加速轨迹](readings/9.6.md)
- [§9.7 恒定扰动与积分](readings/9.7.md)
- [§9.8 采样以后还稳定吗](readings/9.8.md)
- [§9.9 从电机电流到单轴误差](readings/9.9.md)
- [§9.10 路径更新与伺服更新](readings/9.10.md)
<!-- study:end -->

## §9.3 二阶响应

怎样从期望阻尼比反求反馈增益？

对理想惯量 m 和 PD 闭环，特征式 ms²+Kd s+Kp。取 Kp=mωₙ²、Kd=2mζωₙ。

复核　若已有黏性阻尼，先从所需总阻尼中扣除。再核查采样和饱和。

§9.3 · Second-Order Linear Systems · 书页 264 · PDF 272

## §9.5 控制律分解

为什么把模型项与伺服项分开？

先求希望的加速度，再用惯量和偏置把它转成力矩。内层模型误差会破坏外层假定的二阶误差方程。

复核　在轻载和重载两端复算响应，不能只验一个工作点。

§9.5 · Control-Law Partitioning · 书页 273 · PDF 281

<!-- review:start -->
## 本站补讲与交互复算

### §9.8 采样频率超过信号频率两倍就能稳定吗？

信号能否重建和反馈能否稳定是两个问题。自编例取归一化双积分器，在采样点计算 a = −y − 2v，保持 h 个时间单位。精确更新为 y′ = y + hv + h²a/2，v′ = v + ha。取 h = 1 得 y′ = y/2、v′ = −y − v。位置样本趋零，速度仍可能来回振荡。

Continuous vs. Discrete Time Control · 起页 277 / PDF 285

### [曲线看起来在衰减，初始速度也对吗？](https://books.jcsun.cc/checks/sampling.html)

用初始位置和斜率检查相位，再改变采样周期，比较位置收敛与速度振荡。

例 9.2 · 书 264–278 / PDF 272–286
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 9 | Linear control of manipulators | 262 | 270 |
| 9.1 | Introduction | 262 | 270 |
| 9.2 | Feedback And Closed-Loop Control | 263 | 271 |
| 9.3 | Second-Order Linear Systems | 264 | 272 |
| 9.4 | Control Of Second-Order Systems | 271 | 279 |
| 9.5 | Control-Law Partitioning | 273 | 281 |
| 9.6 | Trajectory-Following Control | 275 | 283 |
| 9.7 | Disturbance Rejection | 276 | 284 |
| 9.8 | Continuous vs. Discrete Time Control | 277 | 285 |
| 9.9 | Modeling And Control Of A Single Joint | 278 | 286 |
| 9.10 | Architecture Of An Industrial-Robot Controller | 284 | 292 |
