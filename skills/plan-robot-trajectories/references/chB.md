# 附录B 样条与贝塞尔计算

书页 467–487 · PDF 470–490

## 把控制多边形变成可求导的曲线

先定义次数、节点向量和控制点。用基函数解插值条件，再用控制点差分求导。若在线计算预算紧，可预先转换成逐段幂基。

§B.1 从基函数、求值、导数到 pp 形式。§B.2 引入有理权重。§B.3 用 Bézier 递推和控制柄解释端点导数。

## 思考与复算

将所有控制点同时平移一个向量。若结果没有同量平移，先查基函数和是否为 1，再查端点索引。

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

## 节点重数 · multiplicity

§B.1 · 书页 467 · PDF 470

**次数 p 的 B 样条在重数 m 的内节点通常达到几阶连续？**

通常保证 C^(p−m)，这里 1≤m≤p。三次样条简单节点为 C²，双节点降到 C¹。

区分次数 p 和有些软件所称的阶数 p+1。端点夹持重数不能按内节点规则解释。

## 样条导数 · derivative of a B-spline

§B.1.4 · 书页 475 · PDF 478

**为什么相邻控制点距离小也可能导数很大？**

导数控制点为 p(Pᵢ₊₁−Pᵢ)/(Uᵢ₊ₚ₊₁−Uᵢ₊₁)，节点跨度很小时会放大差分。

导数曲线次数降一，节点向量首尾各去一个。处理零跨度并注明导数相对于哪个参数。

## 有理样条 · NURBS

§B.2 · 书页 481 · PDF 484

**NURBS 与普通 B 样条的公式差别是什么？**

把每个基函数乘权重，再除以加权基函数之和。相等正权重时退化为普通 B 样条。

有理形式可精确表示圆弧。求导必须考虑分母随参数的变化。

## 贝塞尔递推 · de Casteljau

§B.3 · 书页 483 · PDF 486

**怎样用反复线性插值求 Bézier 曲线上的点？**

把每对相邻控制点替换为 (1−u)Pᵢ+uPᵢ₊₁，逐层减少一个点，直到只剩一个。

保留每层首末点还能用于分割曲线。验证 u=0 和 1 精确返回首末控制点。
