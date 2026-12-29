---
name: review-robust-control
description: 用《鲁棒控制精要》的方法处理由规格构造灵敏度权重、复算两种系统范数、审核降阶与鲁棒裕量等任务。适用于方案选择、代码核验、推导和技术审阅。
---

# 鲁棒控制精要

先确定用户的目标、已知条件、记号和验收指标。信息不全时给出参数化结论，标明需要补测的数据。

## 按任务选读

- [由规格构造灵敏度权重](references/guide-1.md)。先画单位负反馈，标出测量噪声、外扰和未建模动态的注入点。
- [复算两种系统范数](references/guide-2.md)。先检查连续时间实现内部稳定、D 是否为零，给出输入输出单位。
- [审核降阶与鲁棒裕量](references/guide-3.md)。记录被降阶对象、闭环结构、允许误差及保持不变的动态。

## 按审查环节取用

- 先画出外部输入、性能输出、测量与执行端。注明反馈正负号和不确定块结构。按[内部模态](references/readings/3.2.md)与[适定性](references/readings/5.2.md)复核互连，禁止仅凭约分后的外部响应判稳。
- 区分[脉冲能量](references/readings/4.3.md)和[最坏放大](references/readings/4.4.md)。选[误差权重](references/readings/6.3.md)时给出单位、低频目标和高频噪声预算。把扫频样本报告为下界，同时提供上界或注明尚无保证。
- 对非结构误差先查[小增益](references/readings/8.2.md)。对重复参数画[分式互连](references/readings/9.2.md)，再求[结构奇异值上下界](references/readings/10.2.md)。界夹住阈值时报告未决并指出需补查的频带和扰动结构。
- 综合前先检查[稳定解](references/readings/12.1.md)和[耦合条件](references/readings/14.2.md)。降阶复算[性能损失](references/readings/15.1.md)。复用控制器须核对[绕数](references/readings/17.2.md)及[剩余裕量](references/readings/17.5.md)。
- 做[模型验证](references/readings/18.1.md)时列出初态、噪声与采样假设，检查[多次记录是否共享参数](references/readings/18.4.md)。有限数据通过只能说明尚未排除模型。

其他问题从[章节定位表](references/index.md)找到匹配的章，仅读取相关文件。

## 交付与复核

1. 写明模型假设、变量、单位和适用范围，再给出推导或可执行步骤。
2. 用对应手册的例子回算一个已知结果。更改一项边界条件，说明方法何时失效。
3. 审稿或检查代码时给出误差来源、最小复现和修正后预期。区分书中方法、自己推导与工程建议，附节号及 PDF 起始页。
