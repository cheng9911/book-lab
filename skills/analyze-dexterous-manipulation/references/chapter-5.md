# 第5节 多指手运动学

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
