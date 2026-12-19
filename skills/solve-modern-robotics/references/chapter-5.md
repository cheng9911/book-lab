# 第5节 速度与静力学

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
