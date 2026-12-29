---
name: check-manipulator-design
description: 用《机器人学导论》的方法处理审查 DH 模型与工具偏置、按限速选择运动时间、从负载到闭环等任务。适用于方案选择、代码核验、推导和技术审阅。
---

# 机器人学导论

先确定用户的目标、已知条件、记号和验收指标。信息不全时给出参数化结论，标明需要补测的数据。

## 按任务选读

- [审查 DH 模型与工具偏置](references/guide-1.md)。收集轴向草图、零位、传动比、法兰到工具的变换及三组测量。
- [按限速选择运动时间](references/guide-2.md)。给出各轴位移、速度和加速度上限，假定三次静止起停，所有轴共用时长。
- [从负载到闭环](references/guide-3.md)。先区分外载和驱动力矩，建立单轴等效惯量与阻尼模型。
- [测量与换系](references/readings/2.3.md)。先用零点与三根轴分开检查标定，确认测量已从像素还原为长度。遇到角度跳变再读[姿态奇异性](references/readings/2.8.md)。
- [Craig 改进 DH](references/readings/3.5.md)。用单轴扰动检查原点、扭角、固定工具与驱动耦合。照[工位回算](references/readings/3.9.md)验证实际工具所在位置。
- [筛选逆解](references/readings/4.4.md)。先扣有方向的工具偏置，再恢复全部肘形和腕姿。按[正向回代](references/readings/4.9.md)与[连续角检查](references/readings/4.11.md)列出每支位置与姿态残差、关节和驱动行程以及淘汰原因。对 L‑3 不直接采用书 124 式 (4.106) 的矛盾区间，见[独立复核](references/readings/4.7.md)。

- [速度与静力](references/readings/5.7.md)。逐列说明关节轴、末端参考点和表达轴。换传感器参考点时[比较两端功率](references/readings/5.11.md)，先统一线速度和角速度排列，再看是否漏了力臂项。
- [驱动力矩](references/readings/6.5.md)。从静止重力项开始，再逐轴加速，比较[惯量矩阵列](references/readings/6.6.md)。分清环境对机器人与机器人对环境的力。用[速度反号](references/readings/6.8.md)检查耦合与摩擦，注明质量分布与单位。

- [轨迹生成](references/readings/7.3.md)。先列端点与途经点约束，再验[几何可达与奇异性](references/readings/7.5.md)、[各轴力矩区间交集](references/readings/7.8.md)与整臂扫掠体。
- [机构选型](references/readings/8.6.md)。把负载、转子与刚度统一折到同一侧，分开报告[载荷挠度](references/readings/8.7.md)与传感器分辨率。
- [关节伺服](references/readings/9.5.md)。展开到驱动力端核对补偿与增益单位。记录目标加速度、扰动、饱和与[保持周期](references/readings/9.8.md)，检查所有闭环状态。

其他问题从[章节定位表](references/index.md)找到匹配的章，仅读取相关文件。

## 交付与复核

1. 写明模型假设、变量、单位和适用范围，再给出推导或可执行步骤。
2. 用对应手册的例子回算一个已知结果。更改一项边界条件，说明方法何时失效。
3. 审稿或检查代码时给出误差来源、最小复现和修正后预期。区分书中方法、自己推导与工程建议，附节号及 PDF 起始页。
