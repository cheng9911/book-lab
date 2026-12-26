# 第10节 运动规划

<!-- study:start -->
## 按问题精读

- [§10 两头都能停，为什么直开会撞](readings/10.md)
- [§10.1 规划的起点需要记录速度吗](readings/10.1.md)
- [§10.1.1 把“开进车位”变成可以验收的任务](readings/10.1.1.md)
- [§10.1.2 搜索超时能证明没有路吗](readings/10.1.2.md)
- [§10.1.3 根据通道、维数和时限选规划方法](readings/10.1.3.md)
- [§10.2 一条路怎样从地图变成可搜索的边](readings/10.2.md)
- [§10.2.1 把机器人的外形写进禁区](readings/10.2.1.md)
- [§10.2.1.1 机械臂怎样在两张图上绕障](readings/10.2.1.1.md)
- [§10.2.1.2 圆盘小车过窄门，地图要缩掉多少](readings/10.2.1.2.md)
- [§10.2.1.3 多边形车身为什么要先反射](readings/10.2.1.3.md)
- [§10.2.1.4 查过两个朝向，中间转过去会不会撞](readings/10.2.1.4.md)
- [§10.2.2 怎样证明两次采样之间也没有碰撞](readings/10.2.2.md)
- [§10.2.3 图上的箭头、代价与回家的父链](readings/10.2.3.md)
- [§10.2.4 把可行运动变成一张能搜索的图](readings/10.2.4.md)
- [§10.2.4.1 A* 什么时候能放心关闭一个节点](readings/10.2.4.1.md)
- [§10.2.4.2 Dijkstra、广度优先与加权 A* 怎么选](readings/10.2.4.2.md)
- [§10.3 可见图怎样保留连续空间中的最短路](readings/10.3.md)
- [§10.4 网格邻居、代价与反向波前](readings/10.4.md)
- [§10.4.1 只在障碍附近细分网格](readings/10.4.1.md)
- [§10.4.2 隔壁格为什么不一定是下一步](readings/10.4.2.md)
- [§10.4.2.1 轮式机器人怎样沿圆弧扩展网格](readings/10.4.2.1.md)
- [§10.4.2.2 机械臂怎样在位置和速度上同时找路](readings/10.4.2.2.md)
- [§10.5 用样本和局部连接代替整张密网格](readings/10.5.md)
- [§10.5.1 一棵 RRT 怎样从起点长到目标](readings/10.5.1.md)
- [§10.5.1.1 怎样取样才不总被立柱挡住](readings/10.5.1.1.md)
- [§10.5.1.2 哪个节点离样本最近](readings/10.5.1.2.md)
- [§10.5.1.3 局部规划器怎样把样本变成运动](readings/10.5.1.3.md)
- [§10.5.1.4 两棵树怎样接通，旧树怎样改短](readings/10.5.1.4.md)
- [§10.5.2 PRM 怎样让多次查询共用一张路网](readings/10.5.2.md)
- [§10.6 虚拟势场怎样给出下一步动作](readings/10.6.md)
- [§10.6.1 构型空间中的吸引、排斥与阻尼](readings/10.6.1.md)
- [§10.6.2 导航函数为什么只保证几乎所有起点](readings/10.6.2.md)
- [§10.6.3 工作空间的斥力怎样变成关节力矩](readings/10.6.3.md)
- [§10.6.4 滚动约束下的势场方向](readings/10.6.4.md)
- [§10.6.5 把势场放进路径搜索](readings/10.6.5.md)
- [§10.7 把运动规划写成非线性优化问题](readings/10.7.md)
- [§10.8 路径平滑后为什么还要重新验碰撞](readings/10.8.md)
- [§10.9 从一条无碰路径到一次可执行运动](readings/10.9.md)
- [§10.10 按规划失败的原因查找参考资料](readings/10.10.md)
- [§10.11 运动规划十八题的图解与核查](readings/10.11.md)
<!-- study:end -->

## §10.5 采样规划

为什么无碰撞采样点仍会生成碰撞路径？

PRM 的边或 RRT 的扩展都要经局部规划器验证。构型可行只说明端点可行。

复核　在窄通道缩小边检测间隔，平滑后再验证整条路径。

§10.5 · Sampling Methods · 书页 380 · PDF 400

<!-- review:start -->
## 本站补讲与交互复算

### §10.2.1.1 障碍物怎样在双关节角空间留下不同连通区域？

固定第一关节角，转动第二杆，记录杆身撞到障碍的角度区间。扫过第一角后，这些区间在双角平面组成禁区。同一末端位置的肘上、肘下姿态可能落在不同连通分量。全转轴还应把图的对边粘合再判断连通。

A 2R Planar Arm · 起页 360 / PDF 380

### §10.2.1.2 圆底盘的半径怎样改变可通行缝隙？

圆底盘半径 r，把障碍边界向外扩 r 后，可将圆心作为点规划。直通道宽 0.9 m，半径 0.4 m 时圆心横向只剩 0.1 m。若两侧各要 0.06 m 余量，有效通道宽度为负，无法通过。

A Circular Planar Mobile Robot · 起页 361 / PDF 381

### §10.2.1.3 多边形车身只平移时怎样扩张障碍？

车身点集 B 以参考点为原点，障碍为 O。发生碰撞意味着存在 b 和 o 使 x + b = o，因此禁区是 O 与 −B 的闵可夫斯基和。参考点不在车身中心时，忘记取负会把前后悬长颠倒。

A Polygonal Planar Mobile Robot That Translates · 起页 361 / PDF 381

### §10.2.1.4 允许车身转动后，碰撞边界随朝向如何变化？

对每个朝向 θ 计算 O 与 −R(θ)B 的闵可夫斯基和，再把各层叠成 (x,y,θ) 禁区。长 2 m、宽 1 m 的矩形能沿长边方向驶过 1.2 m 的直道，却无法在道内转到横置。只查开始和结束朝向会漏掉扫掠。

A Polygonal Planar Mobile Robot That Translates and Rotates · 起页 362 / PDF 382

### §10.2.4.1 启发函数的条件如何影响最优路径保证？

A* 以已付代价 g 加剩余估计 h 排序。若边代价非负，有限图上采用一致启发式 h(u) ≤ c(u,v) + h(v) 且目标估计为零，可在目标出队时确认最优。仅保证不高估时，图搜索可能需要重开已经关闭的节点。

A* Search · 起页 367 / PDF 387

### §10.2.4.2 深度、广度和代价优先的搜索怎样取舍？

两条路线分别有一条代价 10 的边、两条各代价 1 的边。广度优先偏向前者，因为边数少。非负代价下按累计代价扩展会选后者。深度优先先找到哪条由邻接顺序决定，还要防止循环。

Other Search Methods · 起页 369 / PDF 389

### §10.4.2.1 有转向约束时两个相邻网格一定可连吗？

网格左右相邻的两个位置若要求车头均朝前，直接横移会违反无侧滑条件。应把航向也放进节点，用可执行的直线和转弯段构造邻接，再沿弧段检查车身是否碰撞。允许倒车与否会改变邻接关系。

Grid-Based Path Planning for a Wheeled Mobile Robot · 起页 376 / PDF 396

### §10.4.2.2 关节角跨周和杆件扫掠怎样影响邻居判定？

从 179° 到 −179°，连续转轴的短弧仅 2°。若有机械止挡，短弧可能被禁止。选好合法角度分支后，插值检查每根连杆占据的区域。两端腕点无碰不能推出中途肘部无碰。

Grid-Based Motion Planning for a Robot Arm · 起页 377 / PDF 397

### §10.5.1.1 采样器如何兼顾目标方向与狭窄通道？

快速扩展随机树偶尔把目标当样本，可以让树更快指向终点。但障碍正挡在前面时，反复选目标会反复撞到同一位置。保留覆盖自由空间的采样，并统计穿过瓶颈的有效扩展次数，才能判断偏置是否有帮助。

Line 3: The Sampler · 起页 382 / PDF 402

### §10.5.1.2 量纲不同的状态如何定义最近？

平移距离和角差不能直接按数值大小排序。若车身最远点距转轴 0.5 m，转动 0.2 rad 对应约 0.1 m 弧长，可用这个尺度给角差加权。对连续角先取最短环绕差，换用毫米后权重也要换。

Line 4: Defining the Nearest Node · 起页 383 / PDF 403

### §10.5.1.3 树上两个无碰状态之间如何核查整段？

对候选边从已有节点向样本推进。若中段撞到薄墙，只保留有足够间隙的前缀，不能跨过墙接上另一端。离散检测应让采样间最大扫掠量小于已知间隙，无法保证时要细分或做连续碰撞检测。

Line 5: The Local Planner · 起页 384 / PDF 404

### §10.5.1.4 更换树的扩展方式后，哪些保证需要重新核对？

双向树可从起点和目标同时探索，但目标树上的边最终要反向执行。单向驱动车辆未必能倒放已有轨迹。检查反向可行性、采样覆盖和连接规则后，才能讨论概率完备性。先找到一条路也不保证最短。

Other RRT Variants · 起页 384 / PDF 404
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 10 | Motion Planning | 355 | 375 |
| 10.1 | Overview of Motion Planning | 355 | 375 |
| 10.1.1 | Types of Motion Planning Problems | 356 | 376 |
| 10.1.2 | Properties of Motion Planners | 357 | 377 |
| 10.1.3 | Motion Planning Methods | 358 | 378 |
| 10.2 | Foundations | 360 | 380 |
| 10.2.1 | Configuration Space Obstacles | 360 | 380 |
| 10.2.1.1 | A 2R Planar Arm | 360 | 380 |
| 10.2.1.2 | A Circular Planar Mobile Robot | 361 | 381 |
| 10.2.1.3 | A Polygonal Planar Mobile Robot That Translates | 361 | 381 |
| 10.2.1.4 | A Polygonal Planar Mobile Robot That Translates and Rotates | 362 | 382 |
| 10.2.2 | Distance to Obstacles and Collision Detection | 364 | 384 |
| 10.2.3 | Graphs and Trees | 366 | 386 |
| 10.2.4 | Graph Search | 367 | 387 |
| 10.2.4.1 | A* Search | 367 | 387 |
| 10.2.4.2 | Other Search Methods | 369 | 389 |
| 10.3 | Complete Path Planners | 370 | 390 |
| 10.4 | Grid Methods | 371 | 391 |
| 10.4.1 | Multi-Resolution Grid Representation | 374 | 394 |
| 10.4.2 | Grid Methods with Motion Constraints | 375 | 395 |
| 10.4.2.1 | Grid-Based Path Planning for a Wheeled Mobile Robot | 376 | 396 |
| 10.4.2.2 | Grid-Based Motion Planning for a Robot Arm | 377 | 397 |
| 10.5 | Sampling Methods | 380 | 400 |
| 10.5.1 | The RRT Algorithm | 381 | 401 |
| 10.5.1.1 | Line 3: The Sampler | 382 | 402 |
| 10.5.1.2 | Line 4: Defining the Nearest Node | 383 | 403 |
| 10.5.1.3 | Line 5: The Local Planner | 384 | 404 |
| 10.5.1.4 | Other RRT Variants | 384 | 404 |
| 10.5.2 | The PRM Algorithm | 386 | 406 |
| 10.6 | Virtual Potential Fields | 388 | 408 |
| 10.6.1 | A Point in C-space | 388 | 408 |
| 10.6.2 | Navigation Functions | 391 | 411 |
| 10.6.3 | Workspace Potential | 392 | 412 |
| 10.6.4 | Wheeled Mobile Robots | 393 | 413 |
| 10.6.5 | Use of Potential Fields in Planners | 394 | 414 |
| 10.7 | Nonlinear Optimization | 394 | 414 |
| 10.8 | Smoothing | 396 | 416 |
| 10.9 | Summary | 396 | 416 |
| 10.10 | Notes and References | 399 | 419 |
| 10.11 | Exercises | 400 | 420 |
