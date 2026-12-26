# 第5节 速度与静力学

<!-- study:start -->
## 按问题精读

- [§5 末端往哪儿走，手上能使多大力](readings/5.md)
- [§5.1 先说清雅可比输出的速度](readings/5.1.md)
- [§5.1.1 从基座逐根找到当前关节轴](readings/5.1.1.md)
- [§5.1.2 从工具往回看关节轴](readings/5.1.2.md)
- [§5.1.3 用五根纸条看懂同一列的两种写法](readings/5.1.3.md)
- [§5.1.4 两个雅可比怎样互相验算](readings/5.1.4.md)
- [§5.1.5 姿态坐标变化率等于角速度吗](readings/5.1.5.md)
- [§5.1.6 反求关节速度之前先判可达性](readings/5.1.6.md)
- [§5.2 静止推墙，电机力矩怎么算](readings/5.2.md)
- [§5.3 失去一个方向，究竟是哪种奇异](readings/5.3.md)
- [§5.4 同面积的速度椭圆，哪一个更好用](readings/5.4.md)
- [§5.5 从任务要求反查关节能力](readings/5.5.md)
- [§5.6 给两个雅可比函数准备一份手算对照](readings/5.6.md)
- [§5.7 带着机构问题读章末参考文献](readings/5.7.md)
- [§5.8 从轮心速度到力椭球的二十七道练习](readings/5.8.md)
<!-- study:end -->

## §5.1 空间雅可比

为何空间雅可比第一列恒定？

第 i 个空间轴只受此前关节的变换影响。第一个轴固定在基座，其前缀变换是单位阵。

复核　在两个构型用 log(T新 T旧⁻¹)/Δθ 检验各列，先将矩阵还原为六向量。

§5.1 · Manipulator Jacobian · 书页 176 · PDF 196

## §5.3 秩损失

四轴臂的六行雅可比行列式能判奇异吗？

矩形矩阵没有行列式。判断秩是否低于该机构通常能达到的最大值，并分析丢失的任务方向。

复核　混合角速度和线速度时，特征长度会影响奇异值的相对大小。

§5.3 · Singularity Analysis · 书页 189 · PDF 209

## §5.4 速度椭球

为何最大速度方向可能是弱力方向？

在满行秩、单位关节速率球与单位力矩球的假设下，两个椭球主轴相同，半轴长度互为倒数。

复核　单关节独立盒约束映射通常并非椭球。用实际限值复检。

§5.4 · Manipulability · 书页 194 · PDF 214

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 5 | Velocity Kinematics and Statics | 169 | 189 |
| 5.1 | Manipulator Jacobian | 176 | 196 |
| 5.1.1 | Space Jacobian | 176 | 196 |
| 5.1.2 | Body Jacobian | 181 | 201 |
| 5.1.3 | Visualizing the Space and Body Jacobian | 183 | 203 |
| 5.1.4 | Relationship between the Space and Body Jacobian | 185 | 205 |
| 5.1.5 | Alternative Notions of the Jacobian | 185 | 205 |
| 5.1.6 | Looking Ahead to Inverse Velocity Kinematics | 187 | 207 |
| 5.2 | Statics of Open Chains | 188 | 208 |
| 5.3 | Singularity Analysis | 189 | 209 |
| 5.4 | Manipulability | 194 | 214 |
| 5.5 | Summary | 198 | 218 |
| 5.6 | Software | 199 | 219 |
| 5.7 | Notes and References | 199 | 219 |
| 5.8 | Exercises | 200 | 220 |
