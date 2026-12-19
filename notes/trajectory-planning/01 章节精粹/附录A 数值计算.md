# 附录A 数值计算

书页 457–466 · PDF 460–469

## 把公式写成稳定的程序

系数表用于核对，工程实现要明确局部时间、系数升降序和导数单位。分段问题优先利用带状结构，并用原始约束回代。

§A.1–A.3 查归一化系数、4-3-4 及线性系统。§A.4–A.5 实现多项式和普通或循环三对角系统求解。

## 思考与复算

验证 f(0)、f(1) 及端点导数。系数次序写反往往能在第一个断言暴露。

## 本章概念

- [[系数方程]] · §A.3 · 书页 461 · PDF 464
- [[霍纳求值]] · §A.4 · 书页 463 · PDF 466
- [[三对角求解]] · §A.5 · 书页 464 · PDF 467

[[实践03 多点插值与边界条件]] · [[全书总览地图]]

## 原书小节定位

- §A.1　Parameters of normalized polynomials qN (τ ) · 书页 457 · PDF 460
- §A.2　Parameters of the Trajectory ‘4-3-4’ · 书页 461 · PDF 464
- §A.3　Solution of the Equation M k = q · 书页 461 · PDF 464
- §A.4　Efficient Evaluation of Polynomial Functions · 书页 463 · PDF 466
- §A.5　Numerical Solution of Tridiagonal Systems · 书页 464 · PDF 467
- §A.5.1　Tridiagonal systems · 书页 464 · PDF 467
- §A.5.2　Cyclic tridiagonal systems · 书页 465 · PDF 468
