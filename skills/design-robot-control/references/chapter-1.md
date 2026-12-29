# 第1节 机器人系统

<!-- study:start -->
## 按问题精读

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
<!-- study:end -->

## §1.5 模型边界

规划器给的轨迹能否直接驱动电机？

规划器描述期望运动，控制器用状态和模型生成控制量，驱动器还要受电流、电压及带宽限制。

复核　逐层标注接口单位。把位置参考误当力矩输入会完全改变闭环。

§1.5 · Robot Modelling, Planning and Control · 书页 29 · PDF 51

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 1 | Introduction | 1 | 23 |
| 1.1 | Robotics | 1 | 23 |
| 1.2 | Robot Mechanical Structure | 3 | 25 |
| 1.2.1 | Robot Manipulators | 4 | 26 |
| 1.2.2 | Mobile Robots | 10 | 32 |
| 1.3 | Industrial Robotics | 15 | 37 |
| 1.4 | Advanced Robotics | 25 | 47 |
| 1.4.1 | Field Robots | 26 | 48 |
| 1.4.2 | Service Robots | 27 | 49 |
| 1.5 | Robot Modelling, Planning and Control | 29 | 51 |
| 1.5.1 | Modelling | 30 | 52 |
| 1.5.2 | Planning | 32 | 54 |
| 1.5.3 | Control | 32 | 54 |
