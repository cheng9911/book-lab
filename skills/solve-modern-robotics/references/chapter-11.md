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

<!-- review:start -->
## 本站补讲与交互复算

### §11.2.2.1 一阶误差衰减率与稳定时间怎样换算？

当误差满足 ė = −ke、k 为正常数，e(t)/e(0) = exp(−kt)。进入初值 2% 以内需 ln(50)/k 秒。取 k = 4 s⁻¹，约为 0.978 s。这个估算假设无饱和、无持续扰动。

First-Order Error Dynamics · 起页 411 / PDF 431

### §11.2.2.2 相同自然频率时阻尼如何影响超调？

无零点的标准二阶系统从静止响应单位阶跃，0 < ζ < 1 时超调比为 exp(−πζ/√(1−ζ²))。ζ = 0.5 时约为 16.3%。固定自然频率升至临界阻尼可消除超调，继续提高阻尼会放慢慢极点。

Second-Order Error Dynamics · 起页 412 / PDF 432

### §11.3.1.1 只靠前馈对初始偏差有何影响？

理想速度执行器若只接收目标速度，实际和目标每秒增加相同位移。初始落后 5 mm，走完 100 mm 仍落后 5 mm。由 ė = v_d − v = 0 可见前馈不校正起点误差。

Feedforward Control · 起页 416 / PDF 436

### §11.3.1.2 只用位置误差给速度指令，跟踪移动目标会落后多少？

若以位置误差生成速度指令 v = ke，目标匀速 v_d，则 ė = v_d − ke。稳定时需要 e = v_d/k 来维持速度。取 50 mm/s 和 10 s⁻¹，跟踪会落后 5 mm。这里反馈量是位置误差。

Feedback Control · 起页 416 / PDF 436

### §11.3.1.3 如何同时补偿目标速度和起始误差？

取 v = v_d + ke，代回后 ė = −ke。目标匀速时即使误差为零，仍有 v_d 推动关节。若速度上限低于 v_d，误差无法按指数衰减。先记录指令是否被裁剪，再判断增益。

Feedforward Plus Feedback Control · 起页 420 / PDF 440

### §11.4.1.1 积分作用遇到力矩饱和时会发生什么？

目标不可达时位置误差长期同号，积分项仍在积累，而驱动器已不能增加力矩。目标回到可达范围后，积累的控制量还会推动系统越过目标。对照饱和前后的控制量，可在加深饱和时暂停积分或用差值回算。

Feedback Control: PID Control · 起页 424 / PDF 444

### §11.4.1.2 期望轨迹代入逆动力学后还缺什么？

逆动力学用期望位置、速度和加速度计算名义力矩。如果负载质量比模型大，静态重力项就有偏差。即使模型正确，初始速度偏差也不会自动消失。应分别测试模型失配和非零初值。

Feedforward Control · 起页 428 / PDF 448

### §11.4.1.3 反馈线性化在哪一步依赖惯量模型？

写成 Mq̈ + h = τ，令 u 为期望加速度加误差反馈，指令取 M̂u + ĥ。实际满足 M(q̈ − u) = (M̂ − M)u + ĥ − h。模型完全匹配且 M 可逆时才能精确消去耦合。相同质量偏差在大加速段更明显。

Feedforward Plus Feedback Linearization · 起页 430 / PDF 450

### §11.4.2.1 单关节控制怎样看待邻轴耦合？

分散控制让每轴主要利用自身误差，邻轴加速经惯量非对角项表现为附加扰动力矩。固定第一轴目标，令第二轴先缓慢再快速往返，比较第一轴的力矩和偏差，即可观察这种耦合。

Decentralized Multi-joint Control · 起页 433 / PDF 453

### §11.4.2.2 集中控制为何要同时知道多轴状态？

集中控制的第一轴指令中可能有 M₁₂(q)u₂。即使第一轴误差为零，也要根据第二轴的动作预先补偿。多轴测量若来自不同时间，计算出的构型可能从未真实出现过，核查时还要对齐采样时刻。

Centralized Multi-joint Control · 起页 434 / PDF 454
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 11 | Robot Control | 405 | 425 |
| 11.1 | Control System Overview | 406 | 426 |
| 11.2 | Error Dynamics | 407 | 427 |
| 11.2.1 | Error Response | 408 | 428 |
| 11.2.2 | Linear Error Dynamics | 408 | 428 |
| 11.2.2.1 | First-Order Error Dynamics | 411 | 431 |
| 11.2.2.2 | Second-Order Error Dynamics | 412 | 432 |
| 11.3 | Motion Control with Velocity Inputs | 415 | 435 |
| 11.3.1 | Motion Control of a Single Joint | 416 | 436 |
| 11.3.1.1 | Feedforward Control | 416 | 436 |
| 11.3.1.2 | Feedback Control | 416 | 436 |
| 11.3.1.3 | Feedforward Plus Feedback Control | 420 | 440 |
| 11.3.2 | Motion Control of a Multi-joint Robot | 420 | 440 |
| 11.3.3 | Task-Space Motion Control | 421 | 441 |
| 11.4 | Motion Control with Torque or Force Inputs | 422 | 442 |
| 11.4.1 | Motion Control of a Single Joint | 423 | 443 |
| 11.4.1.1 | Feedback Control: PID Control | 424 | 444 |
| 11.4.1.2 | Feedforward Control | 428 | 448 |
| 11.4.1.3 | Feedforward Plus Feedback Linearization | 430 | 450 |
| 11.4.2 | Motion Control of a Multi-joint Robot | 431 | 451 |
| 11.4.2.1 | Decentralized Multi-joint Control | 433 | 453 |
| 11.4.2.2 | Centralized Multi-joint Control | 434 | 454 |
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
