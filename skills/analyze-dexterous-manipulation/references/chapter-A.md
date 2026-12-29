# 附录A 李群与运动学

<!-- study:start -->
## 按问题精读

- [§A 为什么机器人学需要李群](readings/A.md)
- [§A.1 用局部坐标描述弯曲的状态空间](readings/A.1.md)
- [§A.1.1 如何判断一个坐标映射可用](readings/A.1.1.md)
- [§A.1.2 速度如何从关节推到端点](readings/A.1.2.md)
- [§A.1.3 力为什么沿着相反方向拉回](readings/A.1.3.md)
- [§A.1.4 换坐标后李括号还指向同一运动吗](readings/A.1.4.md)
- [§A.1.5 一条微分形式怎样记录功和面积](readings/A.1.5.md)
- [§A.2 把光滑运动和变换复合放在一起](readings/A.2.md)
- [§A.2.1 怎样验证一个矩阵集合是李群](readings/A.2.1.md)
- [§A.2.2 为什么单位元处的速度能代表整组运动](readings/A.2.2.md)
- [§A.2.3 指数把速度变成位姿，对数能唯一还原吗](readings/A.2.3.md)
- [§A.2.4 一次指数和一串指数的参数能通用吗](readings/A.2.4.md)
- [§A.2.5 同一变换为什么对点、速度和力有三种写法](readings/A.2.5.md)
- [§A.3 刚体群上什么量能跨坐标系比较](readings/A.3.md)
- [§A.3.1 用轴上一点检查螺旋的正负号](readings/A.3.1.md)
- [§A.3.2 为什么没有对所有换架都不变的正定长度](readings/A.3.2.md)
- [§A.3.3 长度会改变，为什么六维体积仍然不变](readings/A.3.3.md)
<!-- study:end -->

## §A.2 李群与切空间

为什么刚体瞬时运动可以用六个数表达？

SE(3) 的切向量平移到单位元后落在 se(3)，其中反对称角速度块有三维，平移块有三维。

复核　两个位姿矩阵直接相减通常不属于 se(3)。先形成相对变换再取对数。

§A.2 · Lie Groups · 书页 408 · PDF 426

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| A | Lie Groups and Robot Kinematics | 403 | 421 |
| A.1 | Differentiable Manifolds | 403 | 421 |
| A.1.1 | Manifolds and maps | 403 | 421 |
| A.1.2 | Tangent spaces and tangent maps | 404 | 422 |
| A.1.3 | Cotangent spaces and cotangent maps | 405 | 423 |
| A.1.4 | Vector fields | 406 | 424 |
| A.1.5 | Differential forms | 408 | 426 |
| A.2 | Lie Groups | 408 | 426 |
| A.2.1 | Definition and examples | 408 | 426 |
| A.2.2 | The Lie algebra associated with a Lie group | 409 | 427 |
| A.2.3 | The exponential map | 412 | 430 |
| A.2.4 | Canonical coordinates on a Lie group | 414 | 432 |
| A.2.5 | Actions of Lie groups | 415 | 433 |
| A.3 | The Geometry of the Euclidean Group | 416 | 434 |
| A.3.1 | Basic properties | 416 | 434 |
| A.3.2 | Metric properties of SE(3) | 422 | 440 |
| A.3.3 | Volume forms on SE(3) | 430 | 448 |
