# 第7节 闭链

<!-- study:start -->
## 按问题精读

- [§7 闭链运动学与装配分支](readings/7.md)
- [§7.1 位姿与驱动读数之间的两个方向](readings/7.1.md)
- [§7.1.1 平面三腿平台的逆解、正解与分支](readings/7.1.1.md)
- [§7.1.2 Stewart–Gough 六腿平台的位置解](readings/7.1.2.md)
- [§7.1.3 一般并联机构怎样闭合三条支链](readings/7.1.3.md)
- [§7.2 闭链的微分运动学](readings/7.2.md)
- [§7.2.1 六腿平台的速度、轴力与功率](readings/7.2.1.md)
- [§7.2.2 从被动关节速度到平台雅可比](readings/7.2.2.md)
- [§7.3 闭链的三类奇异与四杆装配判据](readings/7.3.md)
- [§7.4 用一组平台数据复查全章](readings/7.4.md)
- [§7.5 怎样读懂“最多四十解”](readings/7.5.md)
- [§7.6 闭链八题的建模、推算与复核](readings/7.6.md)
<!-- study:end -->

## §7.2 闭链微分

主动关节速度何时唯一决定被动速度？

对闭环约束求导得 Aₐq̇ₐ+Aₚq̇ₚ=0。Aₚ 方且可逆时可直接解，其他情形检查相容性和零空间。

复核　代回完整环路并监视约束漂移。别在分支相交点沿用固定逆矩阵。

§7.2 · Differential Kinematics · 书页 250 · PDF 270

<!-- review:start -->
## 本站补讲与交互复算

### §7.1.1 三条伸缩腿读数相同，平台姿态就唯一吗？

平面 3×RPR 的每条腿用两端转轴和中间移动副连接机架与平台。固定铰为 a，平台铰在自身坐标为 b，给定位姿 (p,R) 后，腿长为 ‖p + Rb − a‖。对同心、对应顶点径向对齐的两正三角形，平台转 ±θ 后各腿长度平方都只含 cos θ，两种姿态读数相同。还需初始装配信息或独立姿态测量来判别。

3×RPR Planar Parallel Mechanism · 起页 245 / PDF 265

### [给定一个输入角，四杆能拼成几种形状？](https://books.jcsun.cc/checks/four-bar.html)

用两圆交点复核式 7.25 后的判据。依次比较相交、相切、相离与同心的装配分支。

§7.3 · 书 255 / PDF 275
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 7 | Kinematics of Closed Chains | 243 | 263 |
| 7.1 | Inverse and Forward Kinematics | 245 | 265 |
| 7.1.1 | 3×RPR Planar Parallel Mechanism | 245 | 265 |
| 7.1.2 | Stewart–Gough Platform | 247 | 267 |
| 7.1.3 | General Parallel Mechanisms | 249 | 269 |
| 7.2 | Differential Kinematics | 250 | 270 |
| 7.2.1 | Stewart–Gough Platform | 250 | 270 |
| 7.2.2 | General Parallel Mechanisms | 252 | 272 |
| 7.3 | Singularities | 254 | 274 |
| 7.4 | Summary | 259 | 279 |
| 7.5 | Notes and References | 260 | 280 |
| 7.6 | Exercises | 261 | 281 |
