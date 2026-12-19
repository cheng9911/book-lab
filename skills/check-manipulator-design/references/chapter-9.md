# 第9节 线性控制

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
| 9.9 | Modeling And Control Of A Single Joint | 278 | 286 |
| 9.10 | Architecture Of An Industrial-Robot Controller | 284 | 292 |
