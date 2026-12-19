# 附录B 样条与贝塞尔计算

书页 467–487 · PDF 470–490

## 把控制多边形变成可求导的曲线

先定义次数、节点向量和控制点。用基函数解插值条件，再用控制点差分求导。若在线计算预算紧，可预先转换成逐段幂基。

§B.1 从基函数、求值、导数到 pp 形式。§B.2 引入有理权重。§B.3 用 Bézier 递推和控制柄解释端点导数。

## 思考与复算

将所有控制点同时平移一个向量。若结果没有同量平移，先查基函数和是否为 1，再查端点索引。

## 本章概念

- [[节点重数]] · §B.1 · 书页 467 · PDF 470
- [[样条导数]] · §B.1.4 · 书页 475 · PDF 478
- [[有理样条]] · §B.2 · 书页 481 · PDF 484
- [[贝塞尔递推]] · §B.3 · 书页 483 · PDF 486

[[实践06 空间路径、姿态与进给]] · [[全书总览地图]]

## 原书小节定位

- §B.1　B-spline Functions · 书页 467 · PDF 470
- §B.1.1　B-spline basis functions · 书页 467 · PDF 470
- §B.1.2　Definition and properties of B-splines · 书页 471 · PDF 474
- §B.1.3　Evaluation of a B-spline curve · 书页 474 · PDF 477
- §B.1.4　Derivative of a B-spline curve · 书页 475 · PDF 478
- §B.1.5　Conversion from B-form to Piecewise Polynomial form (pp-form) · 书页 479 · PDF 482
- §B.2　Definition and Properties of Nurbs · 书页 481 · PDF 484
- §B.3　Definition and Properties of Bézier Curves · 书页 483 · PDF 486
- §B.3.1　Evaluation of a Bézier curve · 书页 484 · PDF 487
- §B.3.2　Derivatives of a Bézier curve · 书页 486 · PDF 489
