# 第4节 逆运动学

<!-- study:start -->
## 按问题精读

- [§4 从孔位反求关节角](readings/4.md)
- [§4.1 位姿方程为什么难倒推](readings/4.1.md)
- [§4.2 工作空间的内孔和外沿](readings/4.2.md)
- [§4.3 机构允许的任务子空间](readings/4.3.md)
- [§4.4 同一道题用两种方法求解](readings/4.4.md)
- [§4.5 半角代换漏掉的解](readings/4.5.md)
- [§4.6 球腕如何分开位置与姿态](readings/4.6.md)
- [§4.7 工业臂的分支与限位](readings/4.7.md)
- [§4.8 把工件目标交给腕部](readings/4.8.md)
- [§4.9 SOLVE 与 WHERE 互查](readings/4.9.md)
- [§4.10 重复性与绝对准确度](readings/4.10.md)
- [§4.11 从候选解到连续指令](readings/4.11.md)
<!-- study:end -->

## §4.5 代数消元

为什么求出余弦仍需保留正负根？

同一余弦对应两种正弦符号。用 atan2 组合正弦和余弦，才能恢复两个象限分支。

复核　把每个分支代回未经平方的原方程，排除增根。

§4.5 · Algebraic Solution By Reduction To Polynomial · 书页 113 · PDF 121

## §4.10 重复定位

重复回到同一点能证明绝对准确吗？

重复性描述多次落点的离散程度，准确性还取决于均值与目标之差。稳定零偏可造成两者显著不同。

复核　固定接近方向后测均值和标准差，再反向接近查回差。

§4.10 · Repeatability And Accuracy · 书页 127 · PDF 135

<!-- review:start -->
## 本站补讲与交互复算

### §4.2 目标在臂展之内为什么还可能无解？

两杆分别长 300、100 mm，忽略限位时腕心到基座的距离必须落在 200 至 400 mm。距离 150 mm 比最大臂展小，却落在内孔。距离 250 mm 通常有两个肘形。要把每支候选代回正解，再检查姿态、限位和干涉。

Solvability · 起页 101 / PDF 109

### §4.3 三个关节能否完成任意空间位姿？

平面三转轴机械臂可以指定平面位置和面内角。工具高度与另外两个转角由机构限制。若要求笔尖沿同一路径额外抬高 1 mm，调节求解器容差不能增加自由度。即使目标落在这个三维任务子空间内，还要排除奇异构型和超行程。

The Notion of Manipulator Subspace When n < 6 · 起页 107 / PDF 115

### §4.4 几何作图与消元怎样互查？

两杆各 1 m，腕点距基座 1 m。余弦定理给肘关节相对转角的余弦为 −1/2，得到 ±120°。在平面上以基座和腕点为圆心各画单位圆，两交点就是对应肘位。若代数法仅返回 +120°，检查开方时是否舍去了负号。

Algebraic vs. Geometric · 起页 109 / PDF 117

### §4.6 三个相交转轴为什么便于求逆解？

以最后三轴交于一点的球腕为例，绕其中任一轴旋转都不会移动交点。先从目标工具位姿扣除有方向的工具偏移，用前三轴求腕心，再用前三轴旋转矩阵的转置左乘目标旋转矩阵，分解剩余腕姿。若加工偏差使轴线错开，应再用实测模型检查残差。

Pieper's Solution When Three Axes Intersect · 起页 114 / PDF 122

### [笔尖能到，换个朝向还行吗？](https://books.jcsun.cc/checks/planar-ik.html)

先看腕心能否到达，再逐一加上障碍物和关节限位，看两支几何解如何被排除。

§4.1–4.4 · 书 101–113 / PDF 109–121

### [同一腕位姿，能解出几组关节角？](https://books.jcsun.cc/checks/puma-ik.html)

用正解生成目标，再把 PUMA 560 的肩、肘、腕分支逐组代回。观察奇异时的分支合并。

§4.7 · 书 117–121 / PDF 125–129
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 4 | Inverse manipulator kinematics | 101 | 109 |
| 4.1 | Introduction | 101 | 109 |
| 4.2 | Solvability | 101 | 109 |
| 4.3 | The Notion of Manipulator Subspace When n < 6 | 107 | 115 |
| 4.4 | Algebraic vs. Geometric | 109 | 117 |
| 4.5 | Algebraic Solution By Reduction To Polynomial | 113 | 121 |
| 4.6 | Pieper's Solution When Three Axes Intersect | 114 | 122 |
| 4.7 | Examples Of Inverse Manipulator Kinematics | 117 | 125 |
| 4.8 | The Standard Frames | 125 | 133 |
| 4.9 | Solving A Manipulator | 126 | 134 |
| 4.10 | Repeatability And Accuracy | 127 | 135 |
| 4.11 | Computational Considerations | 127 | 135 |
