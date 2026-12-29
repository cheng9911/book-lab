---
name: analyze-dexterous-manipulation
description: 用《机器人操作的数学导论》的方法处理抓取平衡与内力分解、从螺旋轴到功率校验、非完整运动的回路试验等任务。适用于方案选择、代码核验、推导和技术审阅。
---

# 机器人操作的数学导论

先确定用户的目标、已知条件、记号和验收指标。信息不全时给出参数化结论，标明需要补测的数据。

## 按任务选读

- 需要查询全书时，从[章节定位表](references/index.md)按节号进入。全书含 9 章、附录 A 与 B。收到具体工程问题时，只读下列对应的参考页。历史应用按 1994 年语境理解，原书符号与本站推演有分歧时列出对应定义、页码及可重现反例。
- 审查坐标与程序接口时，先约定线分量和角分量次序、主动或被动变换、参考点与单位。用[雅可比转置](references/readings/A.1.3.md)做功率检查，按[共轭与余伴随](references/readings/A.2.5.md)换架。旋转轴代入[轴上固定点](references/readings/A.3.1.md)，工具偏移对比[奇异值](references/readings/A.3.2.md)和[完整六维体积](references/readings/A.3.3.md)。复核软件时用[四轴 SCARA](references/readings/B.md)分别检查零位、单动腕关节和纯升降。


- 设计非完整运动时，明确必须恢复的状态、允许改变的终点和输入限值。先辨别[单面积](references/readings/8.2.md)与[双面积](references/readings/8.2.1.md)，按[链深选择频率](references/readings/8.2.3.md)。变换后[回代真实车速](references/readings/8.3.2.md)，区分[驻值与全局最优](references/readings/8.3.3.md)。换指位时分别验收[两个接触点和相对角](references/readings/8.4.2.md)，以[曲面面积核对相位](references/readings/8.4.3.md)。报告[终点与过程余量](references/readings/8.5.md)。
- 讨论应用设想时分别检查[采样时刻与基座状态](references/readings/9.1.md)、[固定孔限制的方向](references/readings/9.2.md)和[尺度效应](references/readings/9.3.md)。原书展望仅作历史背景。


- 评审滚动、停车与浮动基座时先[由速度约束选输入](references/readings/7.1.md)，明确有无漂移、能否反向、状态是否含轮面角。写出[括号顺序与符号](references/readings/7.2.2.md)，在[局部可控条件](references/readings/7.2.3.md)下按[增长向量](references/readings/7.4.1.md)记录实际秩，分开报告一般构型与奇异点。用[精确回路和缩步残差](references/readings/7.5.md)核验，不把间接方向当成独立速度输入。遇到冗余末端闭合但关节未复位，排查[几何偏移](references/readings/7.6.md)。


- 多指系统启动打滑时，先列[各部件自由体方程](references/readings/6.1.md)，用[乘子恢复反力](references/readings/6.1.2.md)或[沿允许方向投影](references/readings/6.1.3.md)。检查[内部速度](references/readings/6.3.1.md)与[物体不可行方向](references/readings/6.3.2.md)。逐指扣除惯性和偏置，核对[实际接触力](references/readings/6.2.2.md)、[拉索预紧范围](references/readings/6.4.3.md)与[控制器的补偿分工](references/readings/6.5.2.md)。按[抬升验算](references/readings/6.6.md)同时报告合力、力矩残差和最紧摩擦余量，超界时重查接触模式。


- 评审多指操作时先选[能传递哪些力与矩](references/readings/5.2.1.md)，把单指载荷按[同一取矩点](references/readings/5.2.2.md)拼接。分别检查[严格内力与力闭合](references/readings/5.3.1.md)、[手指运动相容](references/readings/5.5.2.md)和[实际压力与速率余量](references/readings/5.7.md)。报告最紧接触或失败方向。滚动时先核对[两侧曲率、尺度与外法向](references/readings/5.6.2.md)，再[更新几何和残差](references/readings/5.6.3.md)。摩擦未测时提供参数化边界。


- 估算驱动力矩时给出各杆质量、质心、惯量参考系、重力方向和外力施加点。由[分杆动能](references/readings/4.3.md)构造惯量，分别报告[加速、速度耦合与重力](references/readings/4.3.2.md)和外力矩。用[动能差分与输入功率](references/readings/4.7.md)交叉检查。书 175 重力项的复核属本站推导。
- 控制审阅先统一误差方向、量纲和参考时钟。对照[计算力矩](references/readings/4.5.2.md)和[增强 PD](references/readings/4.5.3.md)，说明模型误差、饱和与有效区域。证明收敛要给出[稳定性层次与条件](references/readings/4.4.1.md)。处理[导槽](references/readings/4.6.3.md)时明确接触侧、法向符号与切向映射。


- 规划机械臂构型时，先将目标[退回腕心](references/readings/3.2.4.md)，写出[零位与空间轴](references/readings/3.2.2.md)，用[两杆分支](references/readings/3.3.1.md)或[轴线子问题](references/readings/3.3.2.md)求解。逐支回代并报告位置、姿态、限位与连续性，不能以某个初值不收敛断言无解。
- 评审可动方向时，写明[雅可比的任务、单位和参考点](references/readings/3.4.1.md)。以[几何力臂与位置差分](references/readings/3.6.md)独立对账。对[并联支链](references/readings/3.5.2.md)分开报告自由状态可动方向、锁驱动残余运动和每条支链的秩。


- 先定位装配失败发生在几何、驱动还是接触。对[销孔配合](references/readings/1.md)比较径向间隙与偏心，对[两指夹持](references/readings/1.2.md)分别算两侧剩余摩擦容量。对[移动底盘](references/readings/1.3.3.md)区分瞬时约束和有限位移。
- 审核程序时写出变换的起止坐标系、参考点、单位和分量顺序。本书速度与力均将线量放在前面。用[空间与本体速度](references/readings/2.4.2.md)还原同一材料点的速度，按[力矩换点](references/readings/2.5.1.md)移动参考点。最后[改变平移与力偶](references/readings/2.6.md)，同时报告功率差、力矩和线速度。只核对总功率可能漏掉成对符号错误。


- [抓取平衡与内力分解](references/guide-1.md)。先给出接触位置、局部法向、摩擦系数和物体上的外扳手。把接触分量变到同一物体系，按“力在前”拼接 G。
- [从螺旋轴到功率校验](references/guide-2.md)。零位记录单位轴方向、轴上点和工具位姿。转轴用 v=−ω×q，移动轴用单位平移与零角量。
- [非完整运动的回路试验](references/guide-3.md)。先写 Pfaff 约束 A(q)q̇=0，在当前区域取零空间基，并验证 A gᵢ=0。

其他问题从[章节定位表](references/index.md)找到匹配的章，仅读取相关文件。

## 交付与复核

1. 写明模型假设、变量、单位和适用范围，再给出推导或可执行步骤。
2. 用对应手册的例子回算一个已知结果。更改一项边界条件，说明方法何时失效。
3. 审稿或检查代码时给出误差来源、最小复现和修正后预期。区分书中方法、自己推导与工程建议，附节号及 PDF 起始页。
