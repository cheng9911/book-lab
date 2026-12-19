# 第11节 机器人控制

## §11.4 计算力矩

理想模型为何能让误差像二阶系统？

把期望加速度加上比例和微分纠偏作为虚拟输入，用逆动力学求执行力矩。在模型精确且无饱和时可消去耦合项。

复核　以非零负载误差重放。实际闭环不再精确解耦。

§11.4 · Motion Control with Torque or Force Inputs · 书页 422 · PDF 442

## §11.6 混合控制

沿墙擦拭应分配哪些任务？

在约束允许的切向跟踪速度，在受限法向调接触力。由约束及动力学构造投影。

复核　先确定接触是否成立。失去接触时不要继续无界积累力误差。

§11.6 · Hybrid Motion–Force Control · 书页 439 · PDF 459

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 11 | Robot Control | 405 | 425 |
| 11.1 | Control System Overview | 406 | 426 |
| 11.2 | Error Dynamics | 407 | 427 |
| 11.2.1 | Error Response | 408 | 428 |
| 11.2.2 | Linear Error Dynamics | 408 | 428 |
| 11.3 | Motion Control with Velocity Inputs | 415 | 435 |
| 11.3.1 | Motion Control of a Single Joint | 416 | 436 |
| 11.3.2 | Motion Control of a Multi-joint Robot | 420 | 440 |
| 11.3.3 | Task-Space Motion Control | 421 | 441 |
| 11.4 | Motion Control with Torque or Force Inputs | 422 | 442 |
| 11.4.1 | Motion Control of a Single Joint | 423 | 443 |
| 11.4.2 | Motion Control of a Multi-joint Robot | 431 | 451 |
| 11.4.3 | Task-Space Motion Control | 435 | 455 |
| 11.5 | Force Control | 436 | 456 |
| 11.6 | Hybrid Motion–Force Control | 439 | 459 |
| 11.6.1 | Natural and Artificial Constraints | 439 | 459 |
| 11.6.2 | A Hybrid Motion–Force Controller | 441 | 461 |
| 11.7 | Impedance Control | 443 | 463 |
| 11.7.1 | Impedance-Control Algorithm | 445 | 465 |
| 11.7.2 | Admittance-Control Algorithm | 446 | 466 |
| 11.8 | Low-Level Joint Force/Torque Control | 447 | 467 |
| 11.9 | Other Topics | 450 | 470 |
| 11.10 | Summary | 451 | 471 |
| 11.11 | Software | 453 | 473 |
| 11.12 | Notes and References | 454 | 474 |
| 11.13 | Exercises | 455 | 475 |
