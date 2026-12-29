# 机器人学：建模、规划与控制

<!-- study:start -->
## 精读入口

只读与当前问题相关的条目。先核对适用条件，再检查边界与反例。

### 夹爪到位了，为什么没有抓到零件？

1. [对齐时刻](readings/1.md)
2. [区分证据](readings/1.1.md)
3. [变换坐标](readings/1.2.md)
4. [检查可达](readings/1.2.1.md)
5. [比较轮速](readings/1.2.2.md)
6. [估计节拍](readings/1.3.md)
7. [核算容差](readings/1.4.md)
8. [重访观测](readings/1.4.1.md)
9. [确认交接](readings/1.4.2.md)
10. [分解误差](readings/1.5.md)
11. [计算力矩](readings/1.5.1.md)
12. [选择时间律](readings/1.5.2.md)
13. [核对推力](readings/1.5.3.md)

### 按节查阅

- [§1 一次抓取要经过哪些环节](readings/1.md)
- [§1.1 从感知到动作再到确认](readings/1.1.md)
- [§1.2 把机械结构画成运动链](readings/1.2.md)
- [§1.2.1 从工作空间选择机械臂](readings/1.2.1.md)
- [§1.2.2 移动底盘能否横着走](readings/1.2.2.md)
- [§1.3 工业机器人要按什么指标选](readings/1.3.md)
- [§1.4 环境变化后还应相信哪次测量](readings/1.4.md)
- [§1.4.1 现场机器人怎样保存有用观测](readings/1.4.1.md)
- [§1.4.2 服务机器人怎样判断交付完成](readings/1.4.2.md)
- [§1.5 怎样判断是哪一层出了错](readings/1.5.md)
- [§1.5.1 同一根杆需要几种模型](readings/1.5.1.md)
- [§1.5.2 从起终点到可执行轨迹](readings/1.5.2.md)
- [§1.5.3 把参考运动变成实际运动](readings/1.5.3.md)
- [§5.1 减速比与惯量折算](readings/5.1.md)
- [§10.4.4 从平面单应性恢复哪些三维信息](readings/10.4.4.md)

## 版本与导读
<!-- study:end -->

Robotics: Modelling, Planning and Control · Bruno Siciliano · Lorenzo Sciavicco · Luigi Villani · Giuseppe Oriolo · 2010

Springer London · DOI 10.1007/978-1-84628-642-1 · PDF 644 页

把运动学、驱动器、动力学、接触与视觉反馈放进同一条控制链。按所读版本版权页记录年份。

页码指向本版本相关章节起点。练习、复算和工程检查由书架整理。

- [第1节 机器人系统](chapter-1.md)　PDF 23　模型边界
- [第2节 运动学](chapter-2.md)　PDF 60　标准 DH → 几何标定
- [第3节 微分运动学与静力学](chapter-3.md)　PDF 125　冗余分配 → 解析雅可比 → 闭环逆运动学
- [第4节 轨迹规划](chapter-4.md)　PDF 181　同步轨迹 → 姿态轨迹
- [第5节 执行器与传感器](chapter-5.md)　PDF 210　惯量折算 → 编码器测速
- [第6节 控制架构](chapter-6.md)　PDF 251　分层回路
- [第7节 动力学](chapter-7.md)　PDF 265　能量结构 → 动力学辨识
- [第8节 运动控制](chapter-8.md)　PDF 321　前馈力矩 → 集中控制
- [第9节 力控制](chapter-9.md)　PDF 380　静态柔顺 → 动态阻抗
- [第10节 视觉伺服](chapter-10.md)　PDF 423　双目深度 → 位置型视觉伺服 → 图像型视觉伺服
- [第11节 移动机器人](chapter-11.md)　PDF 484　滚动约束 → 里程计偏移
- [第12节 运动规划](chapter-12.md)　PDF 537　单元分解 → 人工势场
- [附录A 线性代数](chapter-A.md)　PDF 575　奇异值分解
- [附录B 刚体力学](chapter-B.md)　PDF 591　功率平衡
- [附录C 反馈控制](chapter-C.md)　PDF 601　稳定性区域
- [附录D 微分几何](chapter-D.md)　PDF 611　向量场次序
- [附录E 图搜索](chapter-E.md)　PDF 617　启发式搜索
