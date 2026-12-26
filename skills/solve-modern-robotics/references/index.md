# 现代机器人学

<!-- study:start -->
## 精读入口

只读与当前问题相关的条目。先核对适用条件，再检查边界与反例。

### 转台上的 6 W 从哪里来？

1. [认清空间速度的取点](readings/3.md)
2. [给夹具偏移换坐标](readings/3.1.md)
3. [区分角速度的两种表达](readings/3.2.2.md)
4. [用速度场找回中心速度](readings/3.3.2.md)
5. [合并换点与换轴](readings/3.3.2.1.md)
6. [拖动取矩点复核功率](readings/3.4.md)
7. [把传感器的三项读数对齐](readings/3.5.md)
8. [用代码检查输入和功率残差](readings/3.6.md)

### 两个编码器怎样算出笔尖坐标？

1. [调节肩、肘两个角](readings/4.md)
2. [把平面投影写成指数积](readings/4.1.md)
3. [用轴上点找出漏掉的平移](readings/4.1.1.md)
4. [对照两种连乘顺序](readings/4.1.3.md)
5. [从模型树找回工具偏移](readings/4.2.md)
6. [用双轴测试识别错序](readings/4.4.md)

### 按节查阅

- [§1 从一次插装任务看机器人的各个环节](readings/1.md)
- [§2 构型空间](readings/2.md)
- [§2.1 刚体的自由度](readings/2.1.md)
- [§2.2 机器人的自由度](readings/2.2.md)
- [§2.2.1 关节允许的相对运动](readings/2.2.1.md)
- [§2.2.2 Grübler 公式与冗余约束](readings/2.2.2.md)
- [§2.3 构型空间的拓扑与表示](readings/2.3.md)
- [§2.3.1 区间、圆柱面与环面](readings/2.3.1.md)
- [§2.3.2 坐标表示和奇异点](readings/2.3.2.md)
- [§2.4 构型约束与速度约束](readings/2.4.md)
- [§2.5 任务空间与工作空间](readings/2.5.md)
- [§2.6 把自由度、约束和任务放回同一台机器](readings/2.6.md)
- [§2.7 带着问题读后续章节](readings/2.7.md)
- [§2.8 从习题到工程判断](readings/2.8.md)
- [§3 从转台到刚体运动](readings/3.md)
- [§3.1 平面刚体运动](readings/3.1.md)
- [§3.2 旋转、角速度与有限转角](readings/3.2.md)
- [§3.2.1 从工具三轴构造旋转矩阵](readings/3.2.1.md)
- [§3.2.1.1 旋转矩阵的性质](readings/3.2.1.1.md)
- [§3.2.1.2 旋转矩阵的三种用法](readings/3.2.1.2.md)
- [§3.2.2 空间角速度和本体角速度](readings/3.2.2.md)
- [§3.2.3 旋转的指数坐标](readings/3.2.3.md)
- [§3.2.3.1 从常系数微分方程到矩阵指数](readings/3.2.3.1.md)
- [§3.2.3.2 用 Rodrigues 公式计算旋转](readings/3.2.3.2.md)
- [§3.2.3.3 从旋转矩阵求轴和角](readings/3.2.3.3.md)
- [§3.3 刚体运动与速度旋量](readings/3.3.md)
- [§3.3.1 齐次变换矩阵](readings/3.3.1.md)
- [§3.3.1.1 逆变换、复合与保距](readings/3.3.1.1.md)
- [§3.3.1.2 位姿、换系与左右乘](readings/3.3.1.2.md)
- [§3.3.2 本体速度与空间速度旋量](readings/3.3.2.md)
- [§3.3.2.1 伴随变换与旋量复核](readings/3.3.2.1.md)
- [§3.3.2.2 从速度旋量找螺旋轴](readings/3.3.2.2.md)
- [§3.3.3 刚体位移的指数坐标](readings/3.3.3.md)
- [§3.3.3.1 螺旋运动的矩阵指数](readings/3.3.3.1.md)
- [§3.3.3.2 刚体位移的矩阵对数](readings/3.3.3.2.md)
- [§3.4 力旋量与取矩点](readings/3.4.md)
- [§3.5 从一条测量链复习旋转、位姿和力](readings/3.5.md)
- [§3.6 软件接口与计算前的检查](readings/3.6.md)
- [§3.7 怎样在不同资料间核对旋转记号](readings/3.7.md)
- [§3.8 刚体运动练习与误差诊断](readings/3.8.md)
- [§4 从关节角找到工具位姿](readings/4.md)
- [§4.1 用指数积串起一条机械臂](readings/4.1.md)
- [§4.1.1 基座系中的螺旋轴与空间指数积](readings/4.1.1.md)
- [§4.1.2 从平面 2R 到空间机械臂的建模算例](readings/4.1.2.md)
- [§4.1.3 工具系中的螺旋轴与本体指数积](readings/4.1.3.md)
- [§4.2 从 URDF 读出关节轴和工具位姿](readings/4.2.md)
- [§4.3 核对几何尺寸与两种正解](readings/4.3.md)
- [§4.4 正运动学接口与程序复核](readings/4.4.md)
- [§4.5 怎样对照 D–H 表和指数积模型](readings/4.5.md)
- [§4.6 正运动学习题与模型复核](readings/4.6.md)

## 版本与导读
<!-- study:end -->

Modern Robotics: Mechanics, Planning, and Control · Kevin M. Lynch · Frank C. Park · 2019

Cambridge University Press · 第一版更新预印本 2019-12-30 · ISBN 9781107156302 · PDF 644 页

用同一套螺旋坐标推导运动、力和控制。沿着定位误差、关节限位、移动底盘三条线排查失败。依据 2019 年 12 月第一版更新预印本。

页码指向本版本相关章节起点。练习、复算和工程检查由书架整理。

- [第1节 任务分解](chapter-1.md)　PDF 21　任务接口
- [第2节 构型空间](chapter-2.md)　PDF 31　独立约束 → 构型拓扑
- [第3节 刚体运动](chapter-3.md)　PDF 77　伴随映射 → 扳手对偶
- [第4节 正运动学](chapter-4.md)　PDF 155　指数积
- [第5节 速度与静力学](chapter-5.md)　PDF 189　空间雅可比 → 秩损失 → 速度椭球
- [第6节 逆运动学](chapter-6.md)　PDF 237　逆解分支 → 本体逆解
- [第7节 闭链](chapter-7.md)　PDF 263　闭链微分
- [第8节 开链动力学](chapter-8.md)　PDF 289　递推逆动力学 → 正动力学
- [第9节 轨迹生成](chapter-9.md)　PDF 347　螺旋插值 → 路径限时
- [第10节 运动规划](chapter-10.md)　PDF 375　采样规划
- [第11节 机器人控制](chapter-11.md)　PDF 425　计算力矩 → 混合控制
- [第12节 抓取与操作](chapter-12.md)　PDF 483　力闭合
- [第13节 轮式移动机器人](chapter-13.md)　PDF 535　非完整底盘 → 轮式里程计 → 移动操作
- [附录A 公式索引](chapter-A.md)　PDF 587　公式选取
- [附录B 旋转的其他表示](chapter-B.md)　PDF 597　单位四元数
- [附录C 连杆参数](chapter-C.md)　PDF 607　两种建模法
- [附录D 约束优化](chapter-D.md)　PDF 619　乘子法
