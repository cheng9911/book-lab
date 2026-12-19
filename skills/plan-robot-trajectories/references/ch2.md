# 第2章 基本运动规律

书页 15–57 · PDF 24–66

## 用边界条件筛选函数族

先数两端独立约束，再选函数。端点导数为零提高与停歇拼接的连续性，但中段可能更快。固定总时间做归一化比较，固定硬限值则反解各自所需时间。

§2.1 从线性、抛物线到高次多项式。§2.2–2.3 用简谐、摆线、椭圆与指数改变端部形状。§2.4 直接用有限谐波构造运动，同时联系第 7 章的结构响应。

## 思考与复算

同程同时间比较五次和摆线。五次峰速较低，摆线的峰 jerk 较低。先说哪种约束在起作用，再选曲线。

## 原书小节定位

- §2.1　Polynomial Trajectories · 书页 15 · PDF 24
- §2.1.1　Linear trajectory (constant velocity) · 书页 17 · PDF 26
- §2.1.2　Parabolic trajectory (constant acceleration) · 书页 18 · PDF 27
- §2.1.3　Trajectory with asymmetric constant acceleration · 书页 21 · PDF 30
- §2.1.4　Cubic trajectory · 书页 23 · PDF 32
- §2.1.5　Polynomial of degree five · 书页 26 · PDF 35
- §2.1.6　Polynomial of degree seven · 书页 28 · PDF 37
- §2.1.7　Polynomials of higher degree · 书页 30 · PDF 39
- §2.2　Trigonometric Trajectories · 书页 42 · PDF 51
- §2.2.1　Harmonic trajectory · 书页 42 · PDF 51
- §2.2.2　Cycloidal trajectory · 书页 43 · PDF 52
- §2.2.3　Elliptic trajectory · 书页 45 · PDF 54
- §2.3　Exponential Trajectories · 书页 47 · PDF 56
- §2.4　Trajectories Based on the Fourier Series Expansion · 书页 51 · PDF 60
- §2.4.1　Gutman 1-3 · 书页 53 · PDF 62
- §2.4.2　Freudenstein 1-3 · 书页 54 · PDF 63
- §2.4.3　Freudenstein 1-3-5 · 书页 55 · PDF 64

## 三次运动律 · cubic trajectory

§2.1.4 · 书页 23 · PDF 32

**三次多项式为何适合指定端点位置和速度？**

四个系数对应四个独立条件。零端速归一化式为 3u²−2u³，u 从 0 到 1。

二阶导数在两端为 6 和 −6。接静止段时加速度跳变，再拉长有限时长也消不掉跳变。

## 五次运动律 · polynomial of degree five

§2.1.5 · 书页 26 · PDF 35

**静止到静止且两端加速度为零，五次式怎么写？**

q=q₀+h(10u³−15u⁴+6u⁵)，u=(t−t₀)/T，h=q₁−q₀。六个约束恰好定六个系数。

峰速为 1.875 abs(h)/T。端点内侧 jerk 为 60h/T³，接静止段只保证 C²。

## 七次运动律 · seventh degree

§2.1.6 · 书页 28 · PDF 37

**如何让静止段接入时连 jerk 都连续？**

给两端各四个条件，指定位置及一至三阶导数。零导数归一化式为 35u⁴−84u⁵+70u⁶−20u⁷。

同程同时间的峰速系数为 2.1875，高于五次的 1.875。需要复核驱动速度余量。

## 简谐运动 · harmonic trajectory

§2.2.1 · 书页 42 · PDF 51

**半余弦位移能平顺接上停歇吗？**

归一化位移 (1−cos πu)/2 的端速为零，但端加速度非零，所以仅达 C¹。

若连续往复，接头两侧可能具有相同加速度。先写实际相邻段再评估。

## 摆线运动 · cycloidal trajectory

§2.2.2 · 书页 43 · PDF 52

**摆线为什么能与静止段保持 C²？**

位移 u−sin(2πu)/(2π) 的一阶和二阶导数在两端均为零。

峰速系数 2，峰加速度系数 2π，峰 jerk 系数 4π²。与五次式比较时要统一位移和时间。

## 指数型运动律 · exponential trajectories

§2.3 · 书页 47 · PDF 56

**为什么考虑用指数型函数构造光滑速度？**

可让速度及多阶导数在端点衰减到零，再用速度积分和总面积归一化构造位移。

直接在端点计算含倒数的指数表达式会有数值问题。按极限赋值，验证积分后的终点。

## 有限谐波设计 · Fourier series

§2.4 · 书页 51 · PDF 60

**运动律名称中的 1-3-5 表示什么？**

它表示组合选定基频的一、三、五次谐波，调系数以满足边界和形状要求。

先确定全周期，再把谐波序号换算成 Hz。停歇和截断会改变实际驱动周期的频谱。
