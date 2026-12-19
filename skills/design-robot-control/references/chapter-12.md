# 第12节 运动规划

## §12.4 单元分解

栅格中找不到路径能证明无路吗？

近似分解在给定分辨率下构建可行单元的邻接图。窄通道可能在离散化时消失。

复核　加密瓶颈区域，随后在连续碰撞模型上复核边。

§12.4 · Planning via Cell Decomposition · 书页 536 · PDF 550

## §12.6 人工势场

目标未到但速度为零怎么办？

吸引与排斥梯度可能在非目标处抵消。局部下降无法排除这种平衡。

复核　同时观察目标距离和梯度范数。遇到停滞时引入全局路径或中间目标。

§12.6 · Planning via Artificial Potentials · 书页 546 · PDF 560

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 12 | Motion Planning | 523 | 537 |
| 12.1 | The Canonical Problem | 523 | 537 |
| 12.2 | Configuration Space | 525 | 539 |
| 12.2.1 | Distance | 527 | 541 |
| 12.2.2 | Obstacles | 527 | 541 |
| 12.2.3 | Examples of Obstacles | 528 | 542 |
| 12.3 | Planning via Retraction | 532 | 546 |
| 12.4 | Planning via Cell Decomposition | 536 | 550 |
| 12.4.1 | Exact Decomposition | 536 | 550 |
| 12.4.2 | Approximate Decomposition | 539 | 553 |
| 12.5 | Probabilistic Planning | 541 | 555 |
| 12.5.1 | PRM Method | 541 | 555 |
| 12.5.2 | Bidirectional RRT Method | 543 | 557 |
| 12.6 | Planning via Artificial Potentials | 546 | 560 |
| 12.6.1 | Attractive Potential | 546 | 560 |
| 12.6.2 | Repulsive Potential | 547 | 561 |
| 12.6.3 | Total Potential | 549 | 563 |
| 12.6.4 | Planning Techniques | 550 | 564 |
| 12.6.5 | The Local Minima Problem | 551 | 565 |
| 12.7 | The Robot Manipulator Case | 554 | 568 |
