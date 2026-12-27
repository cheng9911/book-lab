# 第12节 抓取与操作

<!-- study:start -->
## 按问题精读

- [§12 手指都到了位，零件为什么还会掉](readings/12.md)
- [§12.1 接触运动学先看谁相对谁在动](readings/12.1.md)
- [§12.1.1 间隙和间隙速度都为零，接下来会怎样](readings/12.1.1.md)
- [§12.1.2 一个点怎样分出滚动、滑动和分离](readings/12.1.2.md)
- [§12.1.3 三个接触怎样围出一块可行速度区域](readings/12.1.3.md)
- [§12.1.4 多个零件同时动，怎样检查每一对接触](readings/12.1.4.md)
- [§12.1.5 一条接触线要检查多少个点](readings/12.1.5.md)
- [§12.1.6 在一张平面图上找出允许的转动中心](readings/12.1.6.md)
- [§12.1.7 怎样确认零件连一点也动不了](readings/12.1.7.md)
- [§12.1.7.1 为什么平面至少四个接触，空间至少七个](readings/12.1.7.1.md)
- [§12.1.7.2 把一根手指挪到另一个孔角，为什么零件能往下滑](readings/12.1.7.2.md)
- [§12.1.7.3 同样能锁住，哪组手指更抗扰动](readings/12.1.7.3.md)
- [§12.1.7.4 手指应该沿表面往哪里挪](readings/12.1.7.4.md)
- [§12.2 一个接触点能给物体多大的力](readings/12.2.md)
- [§12.2.1 从摩擦锥算出可用的力和力矩](readings/12.2.1.md)
- [§12.2.2 平面图解怎样同时检查承重和翻转](readings/12.2.2.md)
- [§12.2.2.1 已知力矩，怎样把力箭头画回平面](readings/12.2.2.1.md)
- [§12.2.2.2 用力矩标记排除做不到的接触作用](readings/12.2.2.2.md)
- [§12.2.3 如何证明一组接触能抵消任意外部作用](readings/12.2.3.md)
- [§12.2.3.1 平面为什么两指够用，空间却至少需要三点](readings/12.2.3.1.md)
- [§12.2.3.2 抓取质量怎样用摩擦余量来比较](readings/12.2.3.2.md)
- [§12.2.4 接触限制了几个动作，就能提供几种力](readings/12.2.4.md)
- [§12.3 静止托不住的方块，为什么加速时反而能托住](readings/12.3.md)
- [§12.4 抓取复盘 · 两只指头为什么能托住零件，却挡不住它滑落](readings/12.4.md)
- [§12.5 接触文献导读 · 同一副夹具为什么会得到两种封闭结论](readings/12.5.md)
- [§12.6 接触章末三十一题 · 从一根法线到整组物体的动力学](readings/12.6.md)
<!-- study:end -->

## §12.2 力闭合

接触能平衡重力就足够了吗？

力闭合要求允许接触扳手的正组合覆盖整个任务扳手空间。抵消重力只验证一个方向。

复核　对摩擦锥作内接近似时，近似判定失败不能直接否定真实锥。

§12.2 · Contact Forces and Friction · 书页 486 · PDF 506

<!-- review:start -->
## 本站补讲与交互复算

### §12.1.7.1 单向接触至少需要多少个方向才能限制刚体？

无摩擦点接触每个只提供一个单向力旋量。要正生成 d 维空间，d 个独立方向还不能用正权相消，至少要 d+1 个。因此平面至少 4 个，空间至少 7 个。法线全部共点时，数量再多也不能阻止绕该点的瞬时转动。

Number of Contacts Needed for First-Order Form Closure · 起页 480 / PDF 500

### §12.1.7.2 线性规划如何区分严格封闭和临界接触？

把各法向力旋量排成矩阵 F。先查满行秩，再以 Fk = 0、权重之和为 1、每个 kᵢ ≥ ε 为约束最大化 ε。正的最优值表示有严格正权解。仅能取零时某些方向处在边界。数值判断需说明容差。

A Linear Programming Test for First-Order Form Closure · 起页 482 / PDF 502

### §12.1.7.3 最弱方向的余量怎样用于比较抓取？

为每个接触指定压力上限，构造可抵抗的载荷集合。采用相同力矩尺度后，看以零为中心能放入的最大球。半径越小，越容易沿最弱方向失效。若扰动主要来自固定方向，还应比较那条射线上能承受的最大载荷。

Measuring the Quality of a Form-Closure Grasp · 起页 484 / PDF 504

### §12.1.7.4 接触法线与力臂怎样影响接触点选择？

法线方向决定可提供哪种推力，作用线到参考点的垂距决定力臂。两处接触各推 10 N，力臂从 10 mm 增到 30 mm，单个力矩幅值增为三倍。移动接触点还可能改变法线，因此调整后要重新验证正生成条件。

Choosing Contacts for Form Closure · 起页 485 / PDF 505

### §12.2.2.1 作用点平移后，力矩如何改变？

平面力矩 m = x f_y − y f_x。把参考点沿正 x 移 1 m，若 f_y = 2 N，则新力矩比原来少 2 N·m。若改为把作用点沿力的方向滑动，叉积的增量为零。两种平移不能混为一谈。

Representing Wrenches · 起页 489 / PDF 509

### §12.2.2.2 怎样将摩擦锥映射成力与力矩的集合？

平面摩擦锥的两条边界力 f₁、f₂ 分别映为 (r × fᵢ, fᵢ)。固定接触位置时这是线性映射，两个结果的非负组合给出该接触的力旋量锥。三维圆锥若只取有限条边界射线，得到的是内近似。

Representing Wrench Cones · 起页 490 / PDF 510

### §12.2.3.1 有摩擦时接触数量和独立方向是什么关系？

两个平面摩擦点可提供四条锥边，连线严格处于两侧相向摩擦锥内部时有机会形成力封闭。空间中两个只能施力的点无法产生绕两点连线的力矩，需至少第三个不共线的点。能传扭矩的软指要另算。

Number of Contacts Needed for Force Closure · 起页 492 / PDF 512

### §12.2.3.2 怎样在比较抗扰能力时统一力和力矩尺度？

力矩用 N·m，力用 N。选特征长度 0.1 m，1 N·m 便对应 10 N 的等效尺度。比较两种抓持必须固定取矩点、特征长度、摩擦系数和力上限，否则评分差异可能仅来自归一化的选择。

Measuring the Quality of a Force-Closure Grasp · 起页 496 / PDF 516

### [静止时托不住，加速就能托住吗？](https://books.jcsun.cc/checks/grasp.html)

改变方块的水平加速度，检查接触力是否同时满足力矩平衡、单边接触和摩擦锥。

例 12.9 · 书 498–500 / PDF 518–520
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 12 | Grasping and Manipulation | 463 | 483 |
| 12.1 | Contact Kinematics | 465 | 485 |
| 12.1.1 | First-Order Analysis of a Single Contact | 465 | 485 |
| 12.1.2 | Contact Types: Rolling, Sliding, and Breaking Free | 467 | 487 |
| 12.1.3 | Multiple Contacts | 470 | 490 |
| 12.1.4 | Collections of Bodies | 474 | 494 |
| 12.1.5 | Other Types of Contacts | 474 | 494 |
| 12.1.6 | Planar Graphical Methods | 475 | 495 |
| 12.1.7 | Form Closure | 480 | 500 |
| 12.1.7.1 | Number of Contacts Needed for First-Order Form Closure | 480 | 500 |
| 12.1.7.2 | A Linear Programming Test for First-Order Form Closure | 482 | 502 |
| 12.1.7.3 | Measuring the Quality of a Form-Closure Grasp | 484 | 504 |
| 12.1.7.4 | Choosing Contacts for Form Closure | 485 | 505 |
| 12.2 | Contact Forces and Friction | 486 | 506 |
| 12.2.1 | Friction | 486 | 506 |
| 12.2.2 | Planar Graphical Methods | 489 | 509 |
| 12.2.2.1 | Representing Wrenches | 489 | 509 |
| 12.2.2.2 | Representing Wrench Cones | 490 | 510 |
| 12.2.3 | Force Closure | 491 | 511 |
| 12.2.3.1 | Number of Contacts Needed for Force Closure | 492 | 512 |
| 12.2.3.2 | Measuring the Quality of a Force-Closure Grasp | 496 | 516 |
| 12.2.4 | Duality of Force and Motion Freedoms | 496 | 516 |
| 12.3 | Manipulation | 496 | 516 |
| 12.4 | Summary | 503 | 523 |
| 12.5 | Notes and References | 505 | 525 |
| 12.6 | Exercises | 506 | 526 |
