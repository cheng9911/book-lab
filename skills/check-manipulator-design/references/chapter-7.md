# 第7节 轨迹生成

<!-- study:start -->
## 按问题精读

- [§7 端点相同，路径可以不同](readings/7.md)
- [§7.1 把运动任务写成可验收的要求](readings/7.1.md)
- [§7.2 经由点要不要停](readings/7.2.md)
- [§7.3 三次、五次与抛物线过渡](readings/7.3.md)
- [§7.4 让工具沿直线走](readings/7.4.md)
- [§7.5 直线路径的三道关](readings/7.5.md)
- [§7.6 每个周期生成什么](readings/7.6.md)
- [§7.7 把工艺写进运动指令](readings/7.7.md)
- [§7.8 沿路径分配驱动力矩](readings/7.8.md)
- [§7.9 只看笔尖会漏掉什么碰撞](readings/7.9.md)
<!-- study:end -->

## §7.3 三次轨迹

静止起停的三次位置律如何缩放？

τ=t/T，q=q₀+Δq(3τ²−2τ³)。峰速为 1.5倍位移绝对值除以 T，峰加速度为 6倍位移绝对值除以 T²。

复核　接上静止段时端点加速度有跳变。若要连续加速度，可增加端点约束并提高次数。

§7.3 · Joint-Space Schemes · 书页 203 · PDF 211

## §7.4 笛卡尔插值

只检查起点终点的逆解会漏掉什么？

中间点可能落入工作空间空洞、跨越分支或逼近奇异。关节空间直插也不保证工具直线。

复核　对整段检查可达、分支连续、关节速度和碰撞。

§7.4 · Cartesian-Space Schemes · 书页 216 · PDF 224

<!-- review:start -->
## 本站补讲与交互复算

### §7.2 给定起点和终点，是否确定了整段运动？

两轴都从 0° 走到 90°，可以同时运动，也可以先后运动。两种方案的末端路径通常不同。还要指定在哪个空间插值、经由点是否必须精确穿过、是否允许停顿。焊缝跟踪应检查工具相对工件的轨迹误差，只查关节终点不足以验收。

General Considerations in Path Description and Generation · 起页 201 / PDF 209

### [标了 35°，为什么轴没走到？](https://books.jcsun.cc/checks/via.html)

比较抛物线过渡与穿点样条。拖动时刻，找出速度过零的位置并核对实际峰值。

例 7.4 · 书 208–217、222–224 / PDF 216–225、230–232
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 7 | Trajectory generation | 201 | 209 |
| 7.1 | Introduction | 201 | 209 |
| 7.2 | General Considerations in Path Description and Generation | 201 | 209 |
| 7.3 | Joint-Space Schemes | 203 | 211 |
| 7.4 | Cartesian-Space Schemes | 216 | 224 |
| 7.5 | Geometric Problems With Cartesian Paths | 219 | 227 |
| 7.6 | Path Generation At Run Time | 222 | 230 |
| 7.7 | Description Of Paths With A Robot Programming Language | 224 | 232 |
| 7.8 | Planning Paths When Using The Dynamic Model | 224 | 232 |
| 7.9 | Collision-Free Path Planning | 225 | 233 |
