# 第10节 视觉伺服

<!-- study:start -->
## 按问题精读

- [§10 从像素到闭环](readings/10.md)
- [§10.1 视觉反馈的时间预算](readings/10.1.md)
- [§10.1.1 相机安装方式](readings/10.1.1.md)
- [§10.2 从图像到特征](readings/10.2.md)
- [§10.2.1 分割与边缘](readings/10.2.1.md)
- [§10.2.2 由区域解释目标](readings/10.2.2.md)
- [§10.3 位姿与重投影](readings/10.3.md)
- [§10.3.1 由已知几何求位姿](readings/10.3.1.md)
- [§10.3.2 点特征交互矩阵](readings/10.3.2.md)
- [§10.3.3 位姿的迭代修正](readings/10.3.3.md)
- [§10.4 双目视觉的尺度](readings/10.4.md)
- [§10.4.1 极线约束](readings/10.4.1.md)
- [§10.4.2 三角测距与误差](readings/10.4.2.md)
- [§10.4.3 两组空间点的绝对定向](readings/10.4.3.md)
- [§10.4.4 从平面单应性恢复哪些三维信息](readings/10.4.4.md)
- [§10.5 相机标定](readings/10.5.md)
- [§10.6 视觉伺服闭环](readings/10.6.md)
- [§10.7 基于位置的视觉伺服](readings/10.7.md)
- [§10.7.1 位姿误差到驱动力矩](readings/10.7.1.md)
- [§10.7.2 位姿误差到速度](readings/10.7.2.md)
- [§10.8 基于图像的视觉伺服](readings/10.8.md)
- [§10.8.1 图像势能与关节力矩](readings/10.8.1.md)
- [§10.8.2 图像速度与深度估计](readings/10.8.2.md)
- [§10.9 比较两种视觉闭环](readings/10.9.md)
- [§10.10 混合视觉特征](readings/10.10.md)
<!-- study:end -->

## §10.4 双目深度

远处目标的深度为何难估？

校正后的双目模型 Z=fb/d。视差 d 的固定误差使深度误差约为 fb·绝对视差误差/d²。

复核　焦距用像素、基线用米时 Z 为米。接近零视差时拒绝不可信深度。

§10.4 · Stereo Vision · 书页 433 · PDF 449

## §10.7 位置型视觉伺服

位置型反馈依赖哪些估计？

先从图像恢复相机与目标的相对位姿，再在任务空间构造运动误差。

复核　重投影误差小也可能有多解。查正深度、时序连续与视场。

§10.7 · Position-based Visual Servoing · 书页 445 · PDF 461

## §10.8 图像型视觉伺服

图像误差怎样变成相机速度？

设特征 s，局部有 ṡ=L v。取 v=−λL̂⁺(s−s*)，再按相机安装关系转换到机器人。

复核　先做单方向微动核对符号。深度估计、特征退化与视场都会限制收敛。

§10.8 · Image-based Visual Servoing · 书页 449 · PDF 465

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 10 | Visual Servoing | 407 | 423 |
| 10.1 | Vision for Control | 407 | 423 |
| 10.1.1 | Configuration of the Visual System | 409 | 425 |
| 10.2 | Image Processing | 410 | 426 |
| 10.2.1 | Image Segmentation | 411 | 427 |
| 10.2.2 | Image Interpretation | 416 | 432 |
| 10.3 | Pose Estimation | 418 | 434 |
| 10.3.1 | Analytical Solution | 419 | 435 |
| 10.3.2 | Interaction Matrix | 424 | 440 |
| 10.3.3 | Algorithmic Solution | 427 | 443 |
| 10.4 | Stereo Vision | 433 | 449 |
| 10.4.1 | Epipolar Geometry | 433 | 449 |
| 10.4.2 | Triangulation | 435 | 451 |
| 10.4.3 | Absolute Orientation | 436 | 452 |
| 10.4.4 | 3D Reconstruction from Planar Homography | 438 | 454 |
| 10.5 | Camera Calibration | 440 | 456 |
| 10.6 | The Visual Servoing Problem | 443 | 459 |
| 10.7 | Position-based Visual Servoing | 445 | 461 |
| 10.7.1 | PD Control with Gravity Compensation | 446 | 462 |
| 10.7.2 | Resolved-velocity Control | 447 | 463 |
| 10.8 | Image-based Visual Servoing | 449 | 465 |
| 10.8.1 | PD Control with Gravity Compensation | 449 | 465 |
| 10.8.2 | Resolved-velocity Control | 451 | 467 |
| 10.9 | Comparison Among Various Control Schemes | 453 | 469 |
| 10.10 | Hybrid Visual Servoing | 460 | 476 |
