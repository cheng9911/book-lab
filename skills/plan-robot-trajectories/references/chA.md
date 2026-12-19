# 附录A 数值计算

书页 457–466 · PDF 460–469

## 把公式写成稳定的程序

系数表用于核对，工程实现要明确局部时间、系数升降序和导数单位。分段问题优先利用带状结构，并用原始约束回代。

§A.1–A.3 查归一化系数、4-3-4 及线性系统。§A.4–A.5 实现多项式和普通或循环三对角系统求解。

## 思考与复算

验证 f(0)、f(1) 及端点导数。系数次序写反往往能在第一个断言暴露。

## 原书小节定位

- §A.1　Parameters of normalized polynomials qN (τ ) · 书页 457 · PDF 460
- §A.2　Parameters of the Trajectory ‘4-3-4’ · 书页 461 · PDF 464
- §A.3　Solution of the Equation M k = q · 书页 461 · PDF 464
- §A.4　Efficient Evaluation of Polynomial Functions · 书页 463 · PDF 466
- §A.5　Numerical Solution of Tridiagonal Systems · 书页 464 · PDF 467
- §A.5.1　Tridiagonal systems · 书页 464 · PDF 467
- §A.5.2　Cyclic tridiagonal systems · 书页 465 · PDF 468

## 系数方程 · linear system

§A.3 · 书页 461 · PDF 464

**拼接多项式怎样系统构造方程？**

把每段系数排成向量。给定值写成一行基函数，连续条件写成前段末值减后段初值等于零。

局部归一化后 k 阶导数行带 T段 的负 k 次幂。解完要回代原物理量。

## 霍纳求值 · Horner

§A.4 · 书页 463 · PDF 466

**如何降低多项式在线计算量？**

从最高次系数开始，每步累积 y←yu+aᵢ，按次数递减直到常数项。

导数系数先按幂次乘出，再用相同方法求值。离线用直接展开式交叉核对。

## 三对角求解 · tridiagonal

§A.5 · 书页 464 · PDF 467

**普通三对角系统怎样在线性复杂度内求解？**

非零且稳定的主元条件下，前向消去次对角线，再反向回代。每行只接触相邻行。

周期系统有首尾耦合项，要用循环三对角方法或通用求解器。监控小主元和残差。
