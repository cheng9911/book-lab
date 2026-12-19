# 第10节 运动规划

## §10.5 采样规划

为什么无碰撞采样点仍会生成碰撞路径？

PRM 的边或 RRT 的扩展都要经局部规划器验证。构型可行只说明端点可行。

复核　在窄通道缩小边检测间隔，平滑后再验证整条路径。

§10.5 · Sampling Methods · 书页 380 · PDF 400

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
| 10.2.2 | Distance to Obstacles and Collision Detection | 364 | 384 |
| 10.2.3 | Graphs and Trees | 366 | 386 |
| 10.2.4 | Graph Search | 367 | 387 |
| 10.3 | Complete Path Planners | 370 | 390 |
| 10.4 | Grid Methods | 371 | 391 |
| 10.4.1 | Multi-Resolution Grid Representation | 374 | 394 |
| 10.4.2 | Grid Methods with Motion Constraints | 375 | 395 |
| 10.5 | Sampling Methods | 380 | 400 |
| 10.5.1 | The RRT Algorithm | 381 | 401 |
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
