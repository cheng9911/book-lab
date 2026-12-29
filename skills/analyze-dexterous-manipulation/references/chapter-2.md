# 第2节 刚体运动

<!-- study:start -->
## 按问题精读

- [§2 让一台转台说清位姿、速度与力](readings/2.md)
- [§2.1 距离都没变，镜像为什么不算一次刚体运动](readings/2.1.md)
- [§2.2 怎样从三根轴读出姿态](readings/2.2.md)
- [§2.2.1 旋转矩阵的逆、乘积和次序](readings/2.2.1.md)
- [§2.2.2 从绕轴运动推到 Rodrigues 公式](readings/2.2.2.md)
- [§2.2.3 欧拉角、滚俯偏与单位四元数](readings/2.2.3.md)
- [§2.3 同一个刚体变换的两种读法](readings/2.3.md)
- [§2.3.1 齐次坐标的末项决定了什么](readings/2.3.1.md)
- [§2.3.2 指数映射中的平移列从哪里来](readings/2.3.2.md)
- [§2.3.3 从旋量找出轴线、螺距和运动量](readings/2.3.3.md)
- [§2.4 从相邻两帧恢复速度](readings/2.4.md)
- [§2.4.1 为什么角速度有空间和本体两种坐标](readings/2.4.1.md)
- [§2.4.2 空间速度、本体速度与功率](readings/2.4.2.md)
- [§2.4.3 螺旋运动有多快](readings/2.4.3.md)
- [§2.4.4 两段运动的速度怎样接起来](readings/2.4.4.md)
- [§2.5 运动和载荷怎样配对](readings/2.5.md)
- [§2.5.1 把传感器读数移到工具端](readings/2.5.1.md)
- [§2.5.2 一组力能否化成一个点力](readings/2.5.2.md)
- [§2.5.3 零功率如何揭示互易螺旋](readings/2.5.3.md)
- [§2.6 用三种方法核对同一台转台](readings/2.6.md)
- [§2.7 阅读不同文献时怎样对齐符号](readings/2.7.md)
- [§2.8 刚体运动十八题 · 从叉积到两关节速度](readings/2.8.md)
<!-- study:end -->

## §2.2.2 旋转指数

单位轴 ω 转过 θ 如何构造旋转？

令 W 为 ω 的叉乘矩阵，R=I+sinθ W+(1−cosθ)W²。其来源是 W³=−W，使无穷级数归为三项。

复核　输入非单位轴时先提取模长。用 Rω=ω、RᵀR=I 与 det R=1 作三项验证。

§2.2.2 · Exponential coordinates for rotation · 书页 27 · PDF 45

## §2.3.2 刚体旋量

已知转轴通过点 q，如何写零螺距旋量？

本书按 ξ=(v,ω) 排列。轴上点速度为零，故 v=−ω×q。若螺距为 h，再加 hω。

复核　沿轴移动 q 不应改变 v。与 Modern Robotics 交换数据时，先交换上下三行。

§2.3.2 · Exponential coordinates for rigid motion and twists · 书页 39 · PDF 57

## §2.4.2 空间与本体速度

为什么 g 的导数不能直接当六维刚体速度？

右乘 g⁻¹ 得空间速度矩阵，左乘 g⁻¹ 得本体速度矩阵。二者由 Ad_g 关联。空间速度的线性分量一般不等于末端原点速度。

复核　写 g=(R,p)，核验 ṗ=vₛ+ωₛ×p。用偏心转轴测试比纯平移更容易暴露错误。

§2.4.2 · Rigid body velocity · 书页 53 · PDF 71

## §2.5.3 互易螺旋

怎样判断约束反力是否对允许运动做功？

把力与速度都表达在同一坐标系、同一参考点，配对 f·v+τ·ω。结果为零时，两者互易。

复核　速度若按 Ad_g 变换，力旋量要作逆转置变换。换系后功率必须不变。

§2.5.3 · Reciprocal screws · 书页 66 · PDF 84

<!-- review:start -->
## 本站补讲与交互复算

### [同一夹具的三个线速度，怎样得到相同的功率？](https://books.jcsun.cc/checks/power.html)

改变取矩点时同时换算速度和力矩，再检查力与速度、力矩与角速度的内积之和。

例 2.5 · 书 54–57、61–63 / PDF 72–75、79–81
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 2 | Rigid Body Motion | 19 | 37 |
| 2.1 | Rigid Body Transformations | 20 | 38 |
| 2.2 | Rotational Motion in R3 | 22 | 40 |
| 2.2.1 | Properties of rotation matrices | 23 | 41 |
| 2.2.2 | Exponential coordinates for rotation | 27 | 45 |
| 2.2.3 | Other representations | 31 | 49 |
| 2.3 | Rigid Motion in R3 | 34 | 52 |
| 2.3.1 | Homogeneous representation | 36 | 54 |
| 2.3.2 | Exponential coordinates for rigid motion and twists | 39 | 57 |
| 2.3.3 | Screws: a geometric description of twists | 45 | 63 |
| 2.4 | Velocity of a Rigid Body | 51 | 69 |
| 2.4.1 | Rotational velocity | 51 | 69 |
| 2.4.2 | Rigid body velocity | 53 | 71 |
| 2.4.3 | Velocity of a screw motion | 57 | 75 |
| 2.4.4 | Coordinate transformations | 58 | 76 |
| 2.5 | Wrenches and Reciprocal Screws | 61 | 79 |
| 2.5.1 | Wrenches | 61 | 79 |
| 2.5.2 | Screw coordinates for a wrench | 64 | 82 |
| 2.5.3 | Reciprocal screws | 66 | 84 |
| 2.6 | Summary | 70 | 88 |
| 2.7 | Bibliography | 72 | 90 |
| 2.8 | Exercises | 73 | 91 |
