# 第2节 空间描述与变换

<!-- study:start -->
## 按问题精读

- [§2 从相机读数到机器人目标](readings/2.md)
- [§2.1 把抓取要求写完整](readings/2.1.md)
- [§2.2 用三根轴构造姿态](readings/2.2.md)
- [§2.3 同一点换两种坐标](readings/2.3.md)
- [§2.4 真正移动一个点](readings/2.4.md)
- [§2.5 同一矩阵的三种读法](readings/2.5.md)
- [§2.6 变换连乘与求逆](readings/2.6.md)
- [§2.7 用闭环求工具偏置](readings/2.7.md)
- [§2.8 欧拉角、轴角与四元数](readings/2.8.md)
- [§2.9 点和自由向量](readings/2.9.md)
- [§2.10 先合矩阵还是先转点](readings/2.10.md)
<!-- study:end -->

## §2.3 点与方向

为什么同一变换对点和方向作用不同？

点坐标需计入原点平移，方向取两点之差，平移相消。齐次末分量分别为 1 和 0。

复核　将同一纯平移作用于两者，方向应保持不变。

§2.3 · Mappings: Changing Descriptions From Frame To Frame · 书页 24 · PDF 32

## §2.7 变换方程

如何隔离未知工具变换？

若已知基座到法兰 A 与基座到工具 B，满足 AX=B，则 X=A⁻¹B。

复核　用多组姿态反求 X。若结果随姿态漂移，先查采样同步和坐标约定。

§2.7 · Transform Equations · 书页 37 · PDF 45

## §2.8 姿态表示

固定轴与动轴角如何互相核查？

相同的主动旋转约定下，依次绕固定轴 X、Y、Z 旋转，与倒序绕动轴 Z、Y、X 对应，角度也要倒序。

复核　让三个角都非零，比较旋转矩阵。单轴测试不足以发现顺序错误。

§2.8 · More On Representation Of Orientation · 书页 39 · PDF 47

<!-- review:start -->
## 本站补讲与交互复算

### §2.2 同样的三个数，何时要加平移？

点的位置要说明原点，方向只依赖坐标轴。设两组轴平行，B 的原点在 A 系的 (10,0,0) mm。B 中坐标 (2,3,0) mm 的点换到 A 后是 (12,3,0) mm。若这三个数描述两点之差，两点平移相消，仍得 (2,3,0) mm。齐次坐标最后一项分别取 1 和 0。

Descriptions: Positions, Orientations, and Frames · 起页 19 / PDF 27

### [移动的是点，还是坐标尺？](https://books.jcsun.cc/checks/frames.html)

固定同一个点，改变观察坐标系。再对物体施加刚体变换，区分坐标换算与实际移动。

§2.3–2.5 · 书 26–34 / PDF 34–42

### [换一组转角，姿态一定会变吗？](https://books.jcsun.cc/checks/euler.html)

切换 24 种转角约定，用旋转矩阵回代，检查奇异位置上哪些角度失去唯一性。

§2.8、附录 B · 书 39–46、374–376 / PDF 47–54、382–384
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 2 | Spatial descriptions and transformations | 19 | 27 |
| 2.1 | Introduction | 19 | 27 |
| 2.2 | Descriptions: Positions, Orientations, and Frames | 19 | 27 |
| 2.3 | Mappings: Changing Descriptions From Frame To Frame | 24 | 32 |
| 2.4 | Operators: Translations, Rotations, And Transformations | 30 | 38 |
| 2.5 | Summary Of Interpretations | 34 | 42 |
| 2.6 | Transformation Arithmetic | 34 | 42 |
| 2.7 | Transform Equations | 37 | 45 |
| 2.8 | More On Representation Of Orientation | 39 | 47 |
| 2.9 | Transformation Of Free Vectors | 51 | 59 |
| 2.10 | Computational Considerations | 52 | 60 |
