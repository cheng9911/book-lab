# 第8节 运动控制

<!-- study:start -->
## 按问题精读

- [§8 从运动误差找控制瓶颈](readings/8.md)
- [§8.1 控制目标与验收](readings/8.1.md)
- [§8.2 关节空间跟踪](readings/8.2.md)
- [§8.3 分散控制的适用条件](readings/8.3.md)
- [§8.3.1 独立关节调节器](readings/8.3.1.md)
- [§8.3.2 单轴前馈补偿](readings/8.3.2.md)
- [§8.4 沿参考轨迹计算力矩](readings/8.4.md)
- [§8.5 集中控制](readings/8.5.md)
- [§8.5.1 重力补偿与定点稳定](readings/8.5.1.md)
- [§8.5.2 逆动力学反馈线性化](readings/8.5.2.md)
- [§8.5.3 有界扰动下的鲁棒补偿](readings/8.5.3.md)
- [§8.5.4 自适应与参数收敛](readings/8.5.4.md)
- [§8.6 在任务空间闭环](readings/8.6.md)
- [§8.6.1 两类任务空间结构](readings/8.6.1.md)
- [§8.6.2 工具空间弹簧与重力补偿](readings/8.6.2.md)
- [§8.6.3 工具加速度逆动力学](readings/8.6.3.md)
- [§8.7 公平比较控制器](readings/8.7.md)
<!-- study:end -->

## §8.4 前馈力矩

按期望轨迹算力矩有何局限？

名义逆动力学由期望位置、速度和加速度产生前馈力矩，实际状态偏离时仍需反馈纠正。

复核　比较同一轨迹加载前后的跟踪误差和力矩裕量。

§8.4 · Computed Torque Feedforward Control · 书页 324 · PDF 342

## §8.5 集中控制

什么条件下值得显式补偿关节耦合？

快速联动时惯性和速度耦合会成为显著扰动。集中式方法使用多轴状态和完整模型计算补偿。

复核　比较单轴与多轴同步运动时的误差，同时测最坏执行周期。

§8.5 · Centralized Control · 书页 327 · PDF 345

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 8 | Motion Control | 303 | 321 |
| 8.1 | The Control Problem | 303 | 321 |
| 8.2 | Joint Space Control | 305 | 323 |
| 8.3 | Decentralized Control | 309 | 327 |
| 8.3.1 | Independent Joint Control | 311 | 329 |
| 8.3.2 | Decentralized Feedforward Compensation | 319 | 337 |
| 8.4 | Computed Torque Feedforward Control | 324 | 342 |
| 8.5 | Centralized Control | 327 | 345 |
| 8.5.1 | PD Control with Gravity Compensation | 328 | 346 |
| 8.5.2 | Inverse Dynamics Control | 330 | 348 |
| 8.5.3 | Robust Control | 333 | 351 |
| 8.5.4 | Adaptive Control | 338 | 356 |
| 8.6 | Operational Space Control | 343 | 361 |
| 8.6.1 | General Schemes | 344 | 362 |
| 8.6.2 | PD Control with Gravity Compensation | 345 | 363 |
| 8.6.3 | Inverse Dynamics Control | 347 | 365 |
| 8.7 | Comparison Among Various Control Schemes | 349 | 367 |
