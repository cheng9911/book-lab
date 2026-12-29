# 第5节 多指手运动学

<!-- study:start -->
## 按问题精读

- [§5 从夹住盒子到在手中转动](readings/5.md)
- [§5.1 先区分抓取稳定、力闭合和可操作性](readings/5.1.md)
- [§5.2 抓取静力学先画哪张受力图](readings/5.2.md)
- [§5.2.1 接触模型 · 手指能推、能拖还是还能拧](readings/5.2.1.md)
- [§5.2.2 抓取映射 · 为什么要把作用点也放进矩阵](readings/5.2.2.md)
- [§5.3 力闭合 · 能抵抗重力为何还不够](readings/5.3.md)
- [§5.3.1 满行秩之外为何还要严格内力](readings/5.3.1.md)
- [§5.3.2 用凸包检验推力方向能否围住原点](readings/5.3.2.md)
- [§5.4 规划抓取位置与验证已有抓取有何区别](readings/5.4.md)
- [§5.4.1 为什么平面无摩擦闭合至少要四点](readings/5.4.1.md)
- [§5.4.2 两指接触点连线怎样穿过两个摩擦锥](readings/5.4.2.md)
- [§5.5 为什么手指和物体要算两次接触速度](readings/5.5.md)
- [§5.5.1 手雅可比与抓取矩阵转置怎样配对](readings/5.5.1.md)
- [§5.5.2 内力、内部运动与结构能承受的载荷](readings/5.5.2.md)
- [§5.5.3 双 SCARA 指抓盒 · 静力通过，运动为什么失败](readings/5.5.3.md)
- [§5.6 滚动接触 · 没有滑动为何还要更新接触点](readings/5.6.md)
- [§5.6.1 从表面坐标读出距离、曲率与切向基旋转](readings/5.6.1.md)
- [§5.6.2 接触运动方程 · 两片曲面如何分摊滚动](readings/5.6.2.md)
- [§5.6.3 滚动时怎样维护整只手的约束](readings/5.6.3.md)
- [§5.7 把抓取的四种检查放回同一张表](readings/5.7.md)
- [§5.8 比较抓取论文先查什么](readings/5.8.md)
- [§5.9 多指手十九题 · 接触、滚动与协同搬运](readings/5.9.md)
<!-- study:end -->

## §5.2.1 接触模型

点接触、摩擦点和软指能传递什么？

无摩擦点仅传压力。摩擦点可承受受摩擦锥限制的切向力。软指还允许有限的法向扭矩。

复核　不要给点接触添加自由力偶。先标注每个接触局部坐标系的法向。

§5.2.1 · Contact models · 书页 214 · PDF 232

## §5.2.2 抓取映射

不同位置的指尖力如何合成为物体载荷？

在物体系表达每个接触力 fᵢ，以物体参考点到接触点的向量 rᵢ 计算 rᵢ×fᵢ，堆叠相加得到 Gf。

复核　改变参考点会改变力矩。只移动参考点时，合力应保持不变。

§5.2.2 · The grasp map · 书页 218 · PDF 236

## §5.3.1 力闭合

为什么 G 满行秩仍可能抓不稳？

满秩只描述允许任意正负系数的线性组合。单向压力和摩擦锥限制可行集合，力闭合要求可行接触扳手覆盖整个目标扳手空间。

复核　先试一个需要指尖拉拽物体的方向。支持某一组外载不等于能抗任意方向。

§5.3.1 · Formal definition · 书页 223 · PDF 241

## §5.5.1 接触相容性

无滑动条件如何把手与物体速度相连？

在相同接触坐标和分量选择下，Jₕq̇=GᵀVₒ。左侧由各指关节产生，右侧由物体运动诱导。

复核　比较两侧残差。点接触没有约束的局部自转不能随意添入等式。

§5.5.1 · Finger kinematics · 书页 234 · PDF 252

## §5.6.2 滚动接触

纯滚动时接触点在两曲面上的坐标固定吗？

瞬时接触处材料点的切向相对速度为零，但接触位置会迁移。其演化受两个表面的局部曲率和相对转动影响。

复核　用滚动圆盘作反例。记录弧长和转角并按 s=Rθ 核验。

§5.6.2 · Contact kinematics · 书页 248 · PDF 266

<!-- review:start -->
## 本站补讲与交互复算

### [捏住三角板，手指能偏多少？](https://books.jcsun.cc/checks/tolerance.html)

改变摩擦系数，检查整个位置误差框是否落在允许区域内。只检查中心点会高估容差。

图 5.13 · 书 233–234 / PDF 251–252
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 5 | Multifingered Hand Kinematics | 211 | 229 |
| 5.1 | Introduction to Grasping | 211 | 229 |
| 5.2 | Grasp Statics | 214 | 232 |
| 5.2.1 | Contact models | 214 | 232 |
| 5.2.2 | The grasp map | 218 | 236 |
| 5.3 | Force-Closure | 223 | 241 |
| 5.3.1 | Formal definition | 223 | 241 |
| 5.3.2 | Constructive force-closure conditions | 224 | 242 |
| 5.4 | Grasp Planning | 229 | 247 |
| 5.4.1 | Bounds on number of required contacts | 229 | 247 |
| 5.4.2 | Constructing force-closure grasps | 232 | 250 |
| 5.5 | Grasp Constraints | 234 | 252 |
| 5.5.1 | Finger kinematics | 234 | 252 |
| 5.5.2 | Properties of a multifingered grasp | 237 | 255 |
| 5.5.3 | Example: Two SCARA fingers grasping a box | 240 | 258 |
| 5.6 | Rolling Contact Kinematics | 242 | 260 |
| 5.6.1 | Surface models | 243 | 261 |
| 5.6.2 | Contact kinematics | 248 | 266 |
| 5.6.3 | Grasp kinematics with rolling | 253 | 271 |
| 5.7 | Summary | 256 | 274 |
| 5.8 | Bibliography | 257 | 275 |
| 5.9 | Exercises | 259 | 277 |
