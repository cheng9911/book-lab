# 第8章 空间曲线与工具姿态

书页 341–414 · PDF 346–419

## 几何公差如何改变曲线选择

先把硬点、容差带、入口方向和姿态约束分开。全局法统一处理数据，局部法方便修补拐角。比较时先固定公差，检查参数导数与曲率，再进入时间规划。

§8.1–8.3 定义连续性、工具方向及运动基元。§8.4–8.8 从插值到逼近、混合、平滑与高连续性样条。§8.9–8.11 用有理权重、局部 Bézier 和折线过渡控制形状。

## 思考与复算

要求刀具沿曲线法向时，先说明法向来自曲面还是曲线。直线区的曲率法向可能无定义，应另给参考方向或延续上一姿态。

## 原书小节定位

- §8.1　Introduction · 书页 341 · PDF 346
- §8.1.1　Continuity of the geometric path and continuity of the trajectory · 书页 343 · PDF 348
- §8.1.2　Global and local interpolation/approximation · 书页 346 · PDF 351
- §8.2　Orientation of the Tool · 书页 347 · PDF 352
- §8.2.1　Case of independent position and orientation · 书页 347 · PDF 352
- §8.2.2　Case of position and orientation coupled · 书页 353 · PDF 358
- §8.3　Definition of the Geometric Path Through Motion Primitives · 书页 356 · PDF 361
- §8.4　Global Interpolation · 书页 359 · PDF 364
- §8.4.1　Definition of the set {ūk } · 书页 359 · PDF 364
- §8.4.2　Cubic B-spline interpolation · 书页 360 · PDF 365
- §8.5　Global Approximation · 书页 364 · PDF 369
- §8.5.1　Knots choice · 书页 366 · PDF 371
- §8.6　A Mixed Interpolation/Approximation Technique · 书页 368 · PDF 373
- §8.7　Smoothing Cubic B-splines · 书页 371 · PDF 376
- §8.7.1　Smoothing B-splines with assigned start/end points and directions · 书页 373 · PDF 378
- §8.8　B-spline Functions for Trajectories with High Degree of Continuity · 书页 376 · PDF 381
- §8.9　Use of Nurbs for Trajectory Generation · 书页 391 · PDF 396
- §8.10　Local Interpolation with Bézier Curves · 书页 393 · PDF 398
- §8.10.1　Computation of the tangent and curvature vectors · 书页 394 · PDF 399
- §8.10.2　Cubic Bézier curves interpolation · 书页 395 · PDF 400
- §8.10.3　Quintic Bézier curves interpolation · 书页 400 · PDF 405
- §8.11　Linear Interpolation with Polynomial Blends · 书页 406 · PDF 411

## 几何连续性 · geometric continuity

§8.1 · 书页 343 · PDF 348

**两段曲线切向相同就能无速度跳变地通过吗？**

G¹ 允许切向长度不同。要让实际速度连续，需要两侧 p′(u)u̇ 相等。

若接头两侧导矢相差两倍，参数速度应作反向补偿。进一步核对加速度，尤其曲率变化。

## 工具姿态 · orientation

§8.2 · 书页 347 · PDF 352

**如何判断位置与姿态应该独立规划还是耦合规划？**

只要求若干规定姿态时可分别插值再同步。若工具必须沿切向或法向，姿态需要由路径及工艺方向一起构造。

单个方向还缺绕该方向的自由度。处理切向退化和参考向量近平行，检查相邻姿态是否翻转。

## 运动基元 · motion primitives

§8.3 · 书页 356 · PDF 361

**直线与圆弧相切，恒速通过时加速度连续吗？**

直线法向加速度为零，圆弧为 v²/R。非零恒速下曲率跳变造成法向加速度跳变。

允许偏离时加入曲率渐变过渡，否则调整速度或停下。仅增加采样密度不能消除几何跳变。

## 全局插值 · global interpolation

§8.4 · 书页 359 · PDF 364

**三维 B 样条插值为什么先要选数据参数？**

每个路点都需关联一个参数值 uᵢ，基函数矩阵 Nⱼ(uᵢ) 才能确定。三个坐标应共用同一参数列。

弦长参数按累计弦长归一化。它只近似弧长，检查点间误差、切线和参数导数范数。

## 混合插值与逼近 · mixed interpolation

§8.6 · 书页 368 · PDF 373

**工艺关键点必须命中，扫描点有噪声，怎样一起拟合？**

将关键点写为等式约束，对其他点最小化加权残差。若还要抑制弯曲，可另加平滑惩罚。

分别报告硬点误差和软点最大偏差。平均误差小不能保证局部公差。

## 权重调形 · NURBS

§8.9 · 书页 391 · PDF 396

**局部提高一个正权重会怎样？**

在该基函数非零处，曲线会向对应控制点靠近。所有权重同乘一个正数不改变曲线。

改变某个权重后原来精确命中的点可能偏移，需要重新测量误差。

## 局部贝塞尔插值 · Bézier curves

§8.10 · 书页 393 · PDF 398

**局部段怎样从端点切向生成控制柄？**

三次段在单位参数上的两端导数分别为 3(P₁−P₀)、3(P₃−P₂)。按导数反推两个内部控制点。

若两段参数跨度不同，要先换算导数。还需指定两端二阶导数时可转五次段。

## 拐角过渡 · polynomial blends

§8.11 · 书页 406 · PDF 411

**为什么光滑圆角可能违反过点要求？**

削角会使路径偏离原折点。先区分必须到达的点和允许在公差带内通过的点。

检查最大偏差、相邻过渡区是否重叠和进出导数。严格尖角若方向突变，连续速度必须在该点为零。
