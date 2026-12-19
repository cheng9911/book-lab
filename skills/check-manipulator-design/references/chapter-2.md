# 第2节 空间描述与变换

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

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 2 | Spatial descriptions and transformations | 19 | 27 |
| 2.1 | Introduction | 19 | 27 |
| 2.3 | Mappings: Changing Descriptions From Frame To Frame | 24 | 32 |
| 2.4 | Operators: Translations, Rotations, And Transformations | 30 | 38 |
| 2.5 | Summary Of Interpretations | 34 | 42 |
| 2.6 | Transformation Arithmetic | 34 | 42 |
| 2.7 | Transform Equations | 37 | 45 |
| 2.8 | More On Representation Of Orientation | 39 | 47 |
| 2.9 | Transformation Of Free Vectors | 51 | 59 |
| 2.10 | Computational Considerations | 52 | 60 |
