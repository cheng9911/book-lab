# 第8节 机构设计

<!-- study:start -->
## 按问题精读

- [§8 从任务倒推机构](readings/8.md)
- [§8.1 哪些误差由本体负责](readings/8.1.md)
- [§8.2 任务到底需要几根轴](readings/8.2.md)
- [§8.3 选定位机构还是选手腕](readings/8.3.md)
- [§8.4 工作空间大就一定好用吗](readings/8.4.md)
- [§8.5 冗余关节与闭链平台](readings/8.5.md)
- [§8.6 减速器怎样交换速度与力矩](readings/8.6.md)
- [§8.7 刚度怎样变成笔尖偏差](readings/8.7.md)
- [§8.8 编码器的一格有多大](readings/8.8.md)
- [§8.9 力传感器到底测到了什么](readings/8.9.md)
<!-- study:end -->

## §8.7 末端刚度

小变形下关节柔度如何映射？

无预载、结构视作刚体时，末端柔度近似 J Kq⁻¹Jᵀ。它把外力映射成末端小位移。

复核　在多个姿态施加相同载荷，比较柔度方向。还要检查连杆挠曲。

§8.7 · Stiffness And Deflections · 书页 247 · PDF 255

<!-- review:start -->
## 本站补讲与交互复算

### §8.4 可达面积大，是否意味着处处好操作？

在两杆完全伸直的边界，末端能到达目标，却不能瞬时沿杆向外运动。局部雅可比的最小奇异值降到零。比较两个设计时，先固定任务、速度上限与单位，再比较所需区域内的最弱方向。混合平移和转动分量时需先约定特征长度，否则换单位就会改变比较。

Quantitative Measures of Workspace Attributes · 起页 239 / PDF 247

### [加厚连杆，为什么末端仍然下沉？](https://books.jcsun.cc/checks/deflection.html)

把末端偏移拆为管梁弯曲和输入轴扭转。分别改变壁厚和轴径，判断主要柔性来自哪里。

例 8.4 · 书 247–250 / PDF 255–258
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 8 | Manipulator-mechanism design | 230 | 238 |
| 8.1 | Introduction | 230 | 238 |
| 8.2 | Basing The Design On Task Requirements | 231 | 239 |
| 8.3 | Kinematic Configuration | 234 | 242 |
| 8.4 | Quantitative Measures of Workspace Attributes | 239 | 247 |
| 8.5 | Redundant And Closed-Chain Structures | 241 | 249 |
| 8.6 | Actuation Schemes | 244 | 252 |
| 8.7 | Stiffness And Deflections | 247 | 255 |
| 8.8 | Position Sensing | 252 | 260 |
| 8.9 | Force Sensing | 253 | 261 |
