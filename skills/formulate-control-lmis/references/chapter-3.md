# 第3节 缩放与椭球

<!-- study:start -->
## 按问题精读

- [§3 从矩阵尺度到几何近似](readings/3.md)
- [§3.1 双边缩放改善条件数](readings/3.1.md)
- [§3.2 正定矩阵条件数的变量替换](readings/3.2.md)
- [§3.3 相似缩放下的最小范数](readings/3.3.md)
- [§3.4 对角加权后的正定性](readings/3.4.md)
- [§3.5 正定矩阵补全与解析中心](readings/3.5.md)
- [§3.6 多面体范数的二次近似](readings/3.6.md)
- [§3.7 椭球包络的内外选择](readings/3.7.md)
<!-- study:end -->

## §3.1 对角缩放

调整坐标能改变哪些数值性质？

相似缩放保留特征值，却可能改变奇异值与条件数。用正对角变量限制缩放结构，给定候选界后检验可行性。

复核　缩放后范数小不代表原物理单位下峰值小，必须映回。

§3.1 · Minimizing Condition Number by Scaling · 书页 37 · PDF 49

## §3.7 椭球形状

xᵀPx≤1 的长轴朝哪里？

正定 P 的特征向量确定主轴，半轴长为相应特征值的负二分之一次幂。

复核　P=diag(4,1) 时半轴为 0.5 和 1。采用 Q=P⁻¹ 记法则改用平方根。

§3.7 · Ellipsoidal Approximation · 书页 42 · PDF 54

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 3 | Some Matrix Problems | 37 | 49 |
| 3.1 | Minimizing Condition Number by Scaling | 37 | 49 |
| 3.2 | Minimizing Condition Number of a Positive-Definite Matrix | 38 | 50 |
| 3.3 | Minimizing Norm by Scaling | 38 | 50 |
| 3.4 | Rescaling a Matrix Positive-Definite | 39 | 51 |
| 3.5 | Matrix Completion Problems | 40 | 52 |
| 3.6 | Quadratic Approximation of a Polytopic Norm | 41 | 53 |
| 3.7 | Ellipsoidal Approximation | 42 | 54 |
