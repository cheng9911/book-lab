# 第9节 力控制

## §9.2 静态柔顺

接触位置误差怎样影响法向力？

在线性小变形下，机器人与环境串联，等效刚度倒数等于两者刚度倒数之和。接触力约为等效刚度乘压入量。

复核　单边接触若已分离，弹簧模型不能继续给出拉力。

§9.2 · Compliance Control · 书页 364 · PDF 381

## §9.3 动态阻抗

为何只定末端刚度不够？

希望外力和位移误差满足 M ë+D ė+K e=F。刚度定静态响应，惯量和阻尼决定瞬态。

复核　规定误差和力的正向，核查接触冲击、时延与饱和。正参数本身不能保证离散实现稳定。

§9.3 · Impedance Control · 书页 372 · PDF 389

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 9 | Force Control | 363 | 380 |
| 9.1 | Manipulator Interaction with Environment | 363 | 380 |
| 9.2 | Compliance Control | 364 | 381 |
| 9.2.1 | Passive Compliance | 366 | 383 |
| 9.2.2 | Active Compliance | 367 | 384 |
| 9.3 | Impedance Control | 372 | 389 |
| 9.4 | Force Control | 378 | 395 |
| 9.4.1 | Force Control with Inner Position Loop | 379 | 396 |
| 9.4.2 | Force Control with Inner Velocity Loop | 380 | 397 |
| 9.4.3 | Parallel Force/Position Control | 381 | 398 |
| 9.5 | Constrained Motion | 384 | 401 |
| 9.5.1 | Rigid Environment | 385 | 402 |
| 9.5.2 | Compliant Environment | 389 | 406 |
| 9.6 | Natural and Artificial Constraints | 391 | 408 |
| 9.6.1 | Analysis of Tasks | 392 | 409 |
| 9.7 | Hybrid Force/Motion Control | 396 | 413 |
| 9.7.1 | Compliant Environment | 397 | 414 |
| 9.7.2 | Rigid Environment | 401 | 418 |
