# 第7节 非完整行为

<!-- study:start -->
## 按问题精读

- [§7 车轮不能横滑，为什么还能挪到旁边](readings/7.md)
- [§7.1 从不许侧滑到两个可用输入](readings/7.1.md)
- [§7.2 允许方向能否拼成一张曲面](readings/7.2.md)
- [§7.2.1 从一支速度箭头到一段流](readings/7.2.1.md)
- [§7.2.2 李括号怎样量出动作次序的影响](readings/7.2.2.md)
- [§7.2.3 从满秩走到小时间局部可控](readings/7.2.3.md)
- [§7.3 轮子、汽车、跳跃机器人和滚动指尖](readings/7.3.md)
- [§7.4 能到达之后，为什么还要分层](readings/7.4.md)
- [§7.4.1 如何读增长向量与非完整度](readings/7.4.1.md)
- [§7.4.2 同样两个输入，为什么轮子和指尖长得不同](readings/7.4.2.md)
- [§7.4.3 怎样少算重复的李括号](readings/7.4.3.md)
- [§7.5 用四段动作审查可控性结论](readings/7.5.md)
- [§7.6 机械臂画完一圈为何没有回到原姿势](readings/7.6.md)
- [§7.7 十七道题从可积性走到增长上界](readings/7.7.md)
<!-- study:end -->

## §7.2.2 李括号

如何用四段运动检验两个输入方向不可交换？

沿 g₁、g₂ 依次前进，再按同样顺序反向。小时间 ε 下，一阶位移相消，剩余主项与 ε² 及李括号有关。

复核　把步长减半，主项应约缩到四分之一。交换次序应改变主项符号。

§7.2.2 · Lie brackets and Frobenius’ theorem · 书页 323 · PDF 341

## §7.2.3 可控性秩条件

瞬时缺一个方向为什么仍可达？

无漂移、输入可双向且满足正则条件时，向量场及其迭代括号仍可能张成整个切空间。

复核　将瞬时输入矩阵秩和李代数秩分别计算。有漂移时不能照搬结论。

§7.2.3 · Nonlinear controllability · 书页 328 · PDF 346

<!-- review:start -->
## 本站补讲与交互复算

### [车轮从不横滑，为什么小车能侧移？](https://books.jcsun.cc/checks/bracket.html)

先转再走与先走再转，终点并不一样。把每段时间减半，观察李括号对应的二阶位移。

§7.2.2 · 书 323–324 / PDF 341–342

### [拖车模型中，转向角算不算一个状态？](https://books.jcsun.cc/checks/trailers.html)

在两种输入模型间切换。把首个夹角改成直角，检查秩停滞一层后能否继续增长。

练习 7.14–15 · 书 352–353 / PDF 370–371
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 7 | Nonholonomic Behavior in Robotic Systems | 317 | 335 |
| 7.1 | Introduction | 317 | 335 |
| 7.2 | Controllability and Frobenius’ Theorem | 321 | 339 |
| 7.2.1 | Vector fields and flows | 322 | 340 |
| 7.2.2 | Lie brackets and Frobenius’ theorem | 323 | 341 |
| 7.2.3 | Nonlinear controllability | 328 | 346 |
| 7.3 | Examples of Nonholonomic Systems | 332 | 350 |
| 7.4 | Structure of Nonholonomic Systems | 339 | 357 |
| 7.4.1 | Classification of nonholonomic distributions | 340 | 358 |
| 7.4.2 | Examples of nonholonomic systems, continued | 341 | 359 |
| 7.4.3 | Philip Hall basis | 344 | 362 |
| 7.5 | Summary | 346 | 364 |
| 7.6 | Bibliography | 347 | 365 |
| 7.7 | Exercises | 349 | 367 |
