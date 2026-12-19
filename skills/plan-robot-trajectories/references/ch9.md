# 第9章 从路径到可执行轨迹

书页 415–453 · PDF 420–458

## 进给、几何与轴限制怎样联立

将参数进度、真实弧长和控制时钟区分开。先由几何导数获得实际进给，再由进给目标求参数更新。验证结果要回到笛卡尔空间和每个执行轴。

§9.1–9.3 比较线性参数缩放与一般运动律。§9.4–9.5 从恒进给推广到变进给，图 9.8–9.11 可对照参数更新误差。§9.6 比较多项式过渡、B 样条、平滑和运动基元逼近。

## 思考与复算

在 p(u)=(u,u²) 上令 u=t，进给从 1 增至 √5。希望恒速时，求 u̇=F/√(1+4u²)，再检查起停与法向加速度。

## 原书小节定位

- §9.1　Introduction · 书页 415 · PDF 420
- §9.2　Constant Scaling · 书页 416 · PDF 421
- §9.3　Generic Motion Law · 书页 418 · PDF 423
- §9.4　Constant Feed Rate · 书页 421 · PDF 426
- §9.5　Generic Feed Rate Profile · 书页 424 · PDF 429
- §9.6　Integration of Geometric Path and Motion Law for Complex 3D Tasks · 书页 429 · PDF 434
- §9.6.1　Linear trajectory with polynomial blends · 书页 429 · PDF 434
- §9.6.2　B-spline trajectory · 书页 440 · PDF 445
- §9.6.3　Smoothing B-spline trajectory · 书页 445 · PDF 450
- §9.6.4　B-spline approximation of a trajectory based on motion primitives · 书页 449 · PDF 454

## 路径复合求导 · motion law

§9.1 · 书页 415 · PDF 420

**为什么只约束参数加速度不够？**

p 的时间加速度为 p″(u)u̇²+p′(u)ü。即使 ü=0，只要路径二阶导数非零仍会有加速度。

对每个坐标和关节分别复合。jerk 还包含 3p″u̇ü 的交叉项。

## 恒定参数速度 · constant scaling

§9.2 · 书页 416 · PDF 421

**参数匀速的情况下怎么估算可取的参数速度？**

若 u̇=c>0，对单轴坐标 x(u) 要求 c max abs(x′)≤V 且 c² max abs(x″)≤A，所有轴取交集。

对导数恒零的项无需相除。此估算仅针对内部匀速段，启动与停止要另算。

## 恒定进给 · constant feed rate

§9.4 · 书页 421 · PDF 426

**参数匀速为什么会导致刀尖忽快忽慢？**

实际进给 F=‖p′(u)‖u̇，假设正向运动。保持 F 恒定要令 u̇=F/‖p′‖，或先反求弧长参数。

‖p′‖接近零时先处理路径退化。离散实现检查弧长增量、弦误差与末点剩余量。

## 变进给规划 · generic feed rate

§9.5 · 书页 424 · PDF 429

**怎样把一维双 S 用到曲线路径上？**

对总弧长 L 设计 s(t)，令 F=ṡ。通过累计弧长表或积分求 u(t)，再计算 p(u(t))。

弧长方向 jerk 受限不保证各坐标 jerk 合格。弯道要留法向加速度预算，提前减速。

## 复杂三维任务 · 3D tasks

§9.6 · 书页 429 · PDF 434

**如何比较多项式过渡和样条路线？**

固定原始路点、公差与姿态要求。先比较几何偏差及导数，再使用同一进给目标比较速度、加速度和耗时。

离散点到曲线的误差可能漏掉点间凸起。图元逼近可加入双向距离检查，并加密高曲率区。
