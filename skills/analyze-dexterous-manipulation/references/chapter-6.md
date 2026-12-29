# 第6节 手部动力学

<!-- study:start -->
## 按问题精读

- [§6 从夹紧到抬升，动力和内力怎么分](readings/6.md)
- [§6.1 一套运动，为什么要写三份坐标](readings/6.1.md)
- [§6.1.1 速度约束能否积成位置条件](readings/6.1.1.md)
- [§6.1.2 乘子到底是不是接触力](readings/6.1.2.md)
- [§6.1.3 不求反力也能算出运动吗](readings/6.1.3.md)
- [§6.1.4 过早代入约束会丢掉什么](readings/6.1.4.md)
- [§6.2 把手指和物体接成一个系统](readings/6.2.md)
- [§6.2.1 手指的惯量如何折算到盒心](readings/6.2.1.md)
- [§6.2.2 看不见的内力从哪里来](readings/6.2.2.md)
- [§6.2.3 双臂抬箱、焊接与板面书写](readings/6.2.3.md)
- [§6.3 手指有多余动作，物体却少了方向](readings/6.3.md)
- [§6.3.1 用一行内部速度补齐冗余机构](readings/6.3.1.md)
- [§6.3.2 把物体速度限制在可行子空间](readings/6.3.2.md)
- [§6.3.3 双 SCARA 抓箱的七个独立速度](readings/6.3.3.md)
- [§6.4 把手指力矩换成拉索张力](readings/6.4.md)
- [§6.4.1 由走线求非弹性腱的耦合矩阵](readings/6.4.1.md)
- [§6.4.2 位置控制下如何拉紧弹性腱](readings/6.4.2.md)
- [§6.4.3 预紧能解决哪些负张力](readings/6.4.3.md)
- [§6.5 跟得准和抓得稳怎样同时检查](readings/6.5.md)
- [§6.5.1 把计算力矩控制移到盒心](readings/6.5.1.md)
- [§6.5.2 分层控制怎样避免重复补偿](readings/6.5.2.md)
- [§6.6 一次抬升的完整验算](readings/6.6.md)
- [§6.7 根据失效现象回查原理](readings/6.7.md)
- [§6.8 七道题检验约束、反力和控制](readings/6.8.md)
<!-- study:end -->

## §6.1 约束动力学

如何识别不消耗功率的理想接触反力？

若速度满足 A(q)q̇=0，反力写成 Aᵀλ，则功率 λᵀAq̇ 为零。联立加速度约束可求乘子。

复核　只适用于相应理想约束。存在滑动摩擦、移动约束面时须另列能量交换。

§6.1 · Lagrange’s Equations with Constraints · 书页 265 · PDF 283

## §6.2 内力调节

不改变物体合力的力分配为何仍需限制？

平衡解可写为 f=f₀+Nz，其中 GN=0。内力改变摩擦裕量、手指关节负载与局部压力，即使物体净载荷不变。

复核　检查接触锥、力矩上限和法向压力。不能把最小范数解直接当成可行抓取。

§6.2 · Robot Hand Dynamics · 书页 276 · PDF 294

## §6.5 协调控制

为什么同时控制每个指尖的独立位置可能产生巨大内力？

闭链运动受到物体刚性和接触约束。相互矛盾的位移目标无法由物体运动吸收，误差转化为接触力。

复核　先分出物体运动目标与内部夹持目标，用接触相容残差识别冲突。

§6.5 · Control of Robot Hands · 书页 300 · PDF 318

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 6 | Hand Dynamics and Control | 265 | 283 |
| 6.1 | Lagrange’s Equations with Constraints | 265 | 283 |
| 6.1.1 | Pfaffian constraints | 266 | 284 |
| 6.1.2 | Lagrange multipliers | 269 | 287 |
| 6.1.3 | Lagrange-d’Alembert formulation | 271 | 289 |
| 6.1.4 | The nature of nonholonomic constraints | 274 | 292 |
| 6.2 | Robot Hand Dynamics | 276 | 294 |
| 6.2.1 | Derivation and properties | 276 | 294 |
| 6.2.2 | Internal forces | 279 | 297 |
| 6.2.3 | Other robot systems | 281 | 299 |
| 6.3 | Redundant and Nonmanipulable Robot Systems | 285 | 303 |
| 6.3.1 | Dynamics of redundant manipulators | 286 | 304 |
| 6.3.2 | Nonmanipulable grasps | 290 | 308 |
| 6.3.3 | Example: Two-fingered SCARA grasp | 291 | 309 |
| 6.4 | Kinematics and Statics of Tendon Actuation | 293 | 311 |
| 6.4.1 | Inelastic tendons | 294 | 312 |
| 6.4.2 | Elastic tendons | 296 | 314 |
| 6.4.3 | Analysis and control of tendon-driven fingers | 298 | 316 |
| 6.5 | Control of Robot Hands | 300 | 318 |
| 6.5.1 | Extending controllers | 300 | 318 |
| 6.5.2 | Hierarchical control structures | 302 | 320 |
| 6.6 | Summary | 311 | 329 |
| 6.7 | Bibliography | 313 | 331 |
| 6.8 | Exercises | 314 | 332 |
