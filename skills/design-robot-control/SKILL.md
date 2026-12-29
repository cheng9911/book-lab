---
name: design-robot-control
description: 用《机器人学：建模、规划与控制》的方法分析机械臂运动学、驱动力矩、接触与视觉反馈、移动底盘和无碰路径。适用于方案选择、代码核验、推导和技术审阅。
---

# 机器人学：建模、规划与控制

先确定用户的目标、已知条件、记号和验收指标。信息不全时给出参数化结论，标明需要补测的数据。

## 按任务选读

- [诊断冗余臂跟踪漂移](references/guide-1.md)。收集雅可比定义、任务单位、积分步长和关节界。先把位置与姿态分开。
- [估算接触力和阻抗](references/guide-2.md)。注明位移正向、机器人刚度、环境刚度、期望惯量和允许接触力。
- [视觉伺服的方向校核](references/guide-3.md)。记录相机内参、目标像素、时间戳、深度和手眼变换。先选静止目标，固定旋转。

- [诊断抓取误差](references/readings/1.5.md)。先对齐曝光、参考与执行的时间和坐标。用独立观测拆出目标估计、规划和跟踪三项偏差，检查相消情形。
- [机械臂选型](references/readings/1.2.1.md)与[移动底盘](references/readings/1.2.2.md)。核对腕心、内孔、关节限位与速度约束。用直行、单轮静止和原地旋转检查左右轮符号。
- [从负载到时长](references/readings/1.5.1.md)。先给出力作用对象和方向，再按[所选时间律](references/readings/1.5.2.md)核对峰速与加速度。最后用[推力和阻力](references/readings/1.5.3.md)把可行范围传回规划层。注明减速端是否另验。
- [平面单应性](references/readings/10.4.4.md)。区分像素和归一化坐标，明确变换方向和法向。缺实际尺度时仅报告平移与平面距离之比，给出共线、纯旋转和离面点的检查。原 PDF 页图待复核，区分本版文本定位与独立推导。

## 深入推导与审查

按问题只读取对应的精读片段。每次给出一个可否决错误结论的边界检查。

- 定义坐标与逆解时读 [DH](references/readings/2.8.2.md) 和[逆解筛选](references/readings/2.12.md)。标记旋转次序、偏置、腕心与肘支，用正解检验候选并限制跨采样点跳支。
- 诊断速度放大读[阻尼逆](references/readings/3.5.2.md)和[奇异值](references/readings/A.8.md)。同时报告轴速、跟踪残差与任务尺度。换力作用点时用[功率](references/readings/3.8.2.md)复查。
- 检查[点到点轨迹](references/readings/4.2.1.md)、[惯量匹配](references/readings/5.2.3.md)与[实时预算](references/readings/6.3.md)。从最坏轴速、母线、电流和最坏延迟逐项追溯限制。
- 校核[逆动力学递推](references/readings/7.5.2.md)和[双算法对算](references/readings/7.5.3.md)。分别算静止、加速和反向外载。核对[关节线性化](references/readings/8.5.2.md)时写明模型误差和输入饱和。
- 处理[混合力与运动](references/readings/9.7.md)先区分分离、冲击与持续接触。取可靠的法向、刚度范围和内环接口，再查[离散调力](references/readings/9.4.1.md)的误差变化。
- 处理[视觉伺服](references/readings/10.3.2.md)要区分相机运动和物体运动。检查[深度误差](references/readings/10.8.2.md)、视野和时延。
- [里程计](references/readings/11.7.md)先查左右轮单位和直线极限。遇到不能侧移的问题再查[李括号](references/readings/D.1.md)。规划时先扩张[障碍](references/readings/12.2.2.md)，再查[采样失败](references/readings/12.5.md)与 [A* 代价](references/readings/E.3.md)。验证连续边、车身轮廓与执行方向。

其他问题从[章节定位表](references/index.md)找到匹配的章，仅读取相关文件。

## 交付与复核

1. 写明模型假设、变量、单位和适用范围，再给出推导或可执行步骤。
2. 用对应手册的例子回算一个已知结果。更改一项边界条件，说明方法何时失效。
3. 审稿或检查代码时给出误差来源、最小复现和修正后预期。区分书中方法、自己推导与工程建议，附节号及 PDF 起始页。
