# 鲁棒控制精要

<!-- study:start -->
## 精读入口

只读与当前问题相关的条目。先核对适用条件，再检查边界与反例。

### 第 1 章 · 鲁棒性问题

1. [从名义闭环到最坏情形](readings/1.md)
2. [不确定性、外扰与性能输出](readings/1.1.md)
3. [选取分析与综合工具](readings/1.2.md)
4. [如何核对鲁棒控制文献的假设](readings/1.3.md)
5. [把省略的证明补出来](readings/1.4.md)

### 第 2 章 · 矩阵工具

1. [选对矩阵的尺度](readings/2.md)
2. [线性子空间与输入冗余](readings/2.1.md)
3. [特征值、特征向量与重根](readings/2.2.md)
4. [分块求逆与消元](readings/2.3.md)
5. [不变子空间与模态分离](readings/2.4.md)
6. [向量范数与诱导增益](readings/2.5.md)
7. [奇异值分解与最坏方向](readings/2.6.md)
8. [半正定与方向性检验](readings/2.7.md)
9. [从代数恒等式到数值算法](readings/2.8.md)
10. [练习串讲 · 从列空间到低秩更新](readings/2.9.md)

### 第 3 章 · 线性系统

1. [从状态到可测通道](readings/3.md)
2. [微分方程与传递函数](readings/3.1.md)
3. [隐藏模态与内部稳定](readings/3.2.md)
4. [观测器与分离原理](readings/3.3.md)
5. [串联、并联、求逆与共轭](readings/3.4.md)
6. [最小实现与共用状态](readings/3.5.md)
7. [多变量极点、零点与方向](readings/3.6.md)
8. [读系统理论时如何核对稳定假设](readings/3.7.md)
9. [练习串讲 · 从特征方向到留数](readings/3.8.md)

### 第 4 章 · 信号空间与范数

1. [两种性能范数的选择](readings/4.md)
2. [希尔伯特空间与正交误差](readings/4.1.md)
3. [从虚轴边界到稳定空间](readings/4.2.md)
4. [用格拉米矩阵求 H₂](readings/4.3.md)
5. [峰值增益的下界与证书](readings/4.4.md)
6. [从脉冲能量读到噪声方差](readings/4.5.md)
7. [练习串讲 · 拼接输出后的范数](readings/4.6.md)

### 第 5 章 · 内部稳定性

1. [闭环稳定要过的三关](readings/5.md)
2. [为什么必须反馈](readings/5.1.md)
3. [适定性与代数环](readings/5.2.md)
4. [内部稳定与危险消去](readings/5.3.md)
5. [稳定环上的互质分解](readings/5.4.md)
6. [跨文献核对反馈符号](readings/5.5.md)
7. [练习串讲 · 逐个断点注入扰动](readings/5.6.md)

### 第 6 章 · 性能规格与限制

1. [把性能愿望写成可检验的约束](readings/6.md)
2. [不同断环位置的灵敏度](readings/6.1.md)
3. [加权性能与混合灵敏度](readings/6.2.md)
4. [从容差曲线选权函数](readings/6.3.md)
5. [幅值斜率、相位与非最小相位零点](readings/6.4.md)
6. [灵敏度积分与过渡带代价](readings/6.5.md)
7. [右半平面插值约束](readings/6.6.md)
8. [从单环整形到多变量整形](readings/6.7.md)
9. [练习串讲 · 由超调和调节时间估计带宽](readings/6.8.md)

### 第 7 章 · 平衡降阶

1. [选择该保留的状态](readings/7.md)
2. [李雅普诺夫方程与能量](readings/7.1.md)
3. [平衡实现与联合尺度](readings/7.2.md)
4. [平衡截断的稳定性与误差界](readings/7.3.md)
5. [频率加权与相对误差](readings/7.4.md)
6. [阅读降阶文献时的证书清单](readings/7.5.md)
7. [练习串讲 · 从零能量方向找冗余状态](readings/7.6.md)

### 第 8 章 · 不确定性与鲁棒性

1. [把模型误差接回反馈环](readings/8.md)
2. [加性、乘性与结构化误差](readings/8.1.md)
3. [小增益定理的严格边界](readings/8.2.md)
4. [不同误差位置对应哪条闭环通道](readings/8.3.md)
5. [鲁棒性能的两项预算](readings/8.4.md)
6. [输入误差与输出指标错位](readings/8.5.md)
7. [多回路同时变化的危险](readings/8.6.md)
8. [从文献中辨认不确定集合](readings/8.7.md)
9. [练习串讲 · 实常数和动态满块的稳定半径](readings/8.8.md)

### 第 9 章 · 线性分式变换

1. [把参数分式改写为反馈互连](readings/9.md)
2. [上、下线性分式变换](readings/9.1.md)
3. [抽取重复不确定参数](readings/9.2.md)
4. [星积与模块化闭合](readings/9.3.md)
5. [跨文献比对分式约定](readings/9.4.md)
6. [练习串讲 · 选择矩阵与逆回差](readings/9.5.md)

### 第 10 章 · 结构奇异值

1. [结构奇异值与鲁棒综合](readings/10.md)
2. [统一描述扰动与性能](readings/10.1.md)
3. [最小致奇异扰动与 μ 的界](readings/10.2.md)
4. [结构鲁棒稳定与性能检验](readings/10.3.md)
5. [D–K 迭代的计算与验收](readings/10.4.md)
6. [阅读 μ 分析文献的假设](readings/10.5.md)
7. [反例练习与结构非线性](readings/10.6.md)

### 第 11 章 · 稳定控制器参数化

1. [把稳定化与性能设计分开](readings/11.md)
2. [稳定化控制器的存在条件](readings/11.1.md)
3. [Youla 参数与仿射闭环](readings/11.2.md)
4. [用互质分解保持贝祖恒等式](readings/11.3.md)
5. [对照状态空间与互质分解路线](readings/11.4.md)
6. [从指定控制器反求参数](readings/11.5.md)

### 第 12 章 · 代数 Riccati 方程

1. [代数 Riccati 方程的由来](readings/12.md)
2. [从稳定不变子空间提取解](readings/12.1.md)
3. [内函数、余内函数与保能量条件](readings/12.2.md)
4. [区分代数解、稳定解与数值精度](readings/12.3.md)
5. [谱因子与严格增益界练习](readings/12.4.md)

### 第 13 章 · H₂ 最优控制

1. [从调节代价到 H₂ 设计](readings/13.md)
2. [调节器的性能输出](readings/13.1.md)
3. [标准线性二次调节器](readings/13.2.md)
4. [扩展 LQR 的稳定性约束](readings/13.3.md)
5. [LQR 回路的裕量](readings/13.4.md)
6. [标准 H₂ 输出反馈](readings/13.5.md)
7. [最优代价和实际裕量](readings/13.6.md)
8. [如何读回路恢复的文献](readings/13.7.md)
9. [综合练习与成本复算](readings/13.8.md)

### 第 14 章 · H∞ 控制

1. [H∞ 设计在保证什么](readings/14.md)
2. [广义对象与可接受控制器](readings/14.1.md)
3. [双 Riccati 可行性与耦合](readings/14.2.md)
4. [最优边界与极限](readings/14.3.md)
5. [最小熵的性能解释](readings/14.4.md)
6. [最优控制器与奇异恢复](readings/14.5.md)
7. [非零直通与一般解](readings/14.6.md)
8. [放宽假设与正则化](readings/14.7.md)
9. [积分跟踪与加权性能](readings/14.8.md)
10. [H∞ 滤波与估计误差](readings/14.9.md)
11. [Riccati 与 LMI 文献的对读](readings/14.10.md)
12. [综合练习与滤波回路](readings/14.11.md)

### 第 15 章 · 控制器降阶

1. [控制器降阶的对象](readings/15.md)
2. [保持 H∞ 性能的降阶](readings/15.1.md)
3. [怎样比较降阶文献的保证](readings/15.2.md)
4. [综合练习与最小可用阶次](readings/15.3.md)

### 第 16 章 · H∞ 回路成形

1. [以回路形状表达设计意图](readings/16.md)
2. [归一化互质因子裕量](readings/16.1.md)
3. [前置和后置补偿器](readings/16.2.md)
4. [为什么整形能限制闭环](readings/16.3.md)
5. [交越频率和非最小相位限制](readings/16.4.md)
6. [读懂裕量报告的单位](readings/16.5.md)
7. [综合练习与增益选择](readings/16.6.md)

### 第 17 章 · 间隙度量

1. [模型距离与控制器复用](readings/17.md)
2. [从图投影定义间隙](readings/17.1.md)
3. [ν 间隙的两个关卡](readings/17.2.md)
4. [球面几何与弦距离](readings/17.3.md)
5. [面向对象族的回路整形](readings/17.4.md)
6. [降阶和对象变化共用的裕量](readings/17.5.md)
7. [间隙文献的比较条件](readings/17.6.md)
8. [综合练习与名义模型选择](readings/17.7.md)

### 第 18 章 · 模型验证

1. [验证模型与不确定性结构](readings/18.md)
2. [从有限样本检验动态模型](readings/18.1.md)
3. [实参数和复扰动的混合 μ](readings/18.2.md)
4. [读模型验证与混合 μ 的报告](readings/18.3.md)
5. [综合练习与联合数据复核](readings/18.4.md)

### 按节查阅

- [§1 从名义闭环到最坏情形](readings/1.md)
- [§1.1 不确定性、外扰与性能输出](readings/1.1.md)
- [§1.2 选取分析与综合工具](readings/1.2.md)
- [§1.3 如何核对鲁棒控制文献的假设](readings/1.3.md)
- [§1.4 把省略的证明补出来](readings/1.4.md)
- [§2 选对矩阵的尺度](readings/2.md)
- [§2.1 线性子空间与输入冗余](readings/2.1.md)
- [§2.2 特征值、特征向量与重根](readings/2.2.md)
- [§2.3 分块求逆与消元](readings/2.3.md)
- [§2.4 不变子空间与模态分离](readings/2.4.md)
- [§2.5 向量范数与诱导增益](readings/2.5.md)
- [§2.6 奇异值分解与最坏方向](readings/2.6.md)
- [§2.7 半正定与方向性检验](readings/2.7.md)
- [§2.8 从代数恒等式到数值算法](readings/2.8.md)
- [§2.9 练习串讲 · 从列空间到低秩更新](readings/2.9.md)
- [§3 从状态到可测通道](readings/3.md)
- [§3.1 微分方程与传递函数](readings/3.1.md)
- [§3.2 隐藏模态与内部稳定](readings/3.2.md)
- [§3.3 观测器与分离原理](readings/3.3.md)
- [§3.4 串联、并联、求逆与共轭](readings/3.4.md)
- [§3.5 最小实现与共用状态](readings/3.5.md)
- [§3.6 多变量极点、零点与方向](readings/3.6.md)
- [§3.7 读系统理论时如何核对稳定假设](readings/3.7.md)
- [§3.8 练习串讲 · 从特征方向到留数](readings/3.8.md)
- [§4 两种性能范数的选择](readings/4.md)
- [§4.1 希尔伯特空间与正交误差](readings/4.1.md)
- [§4.2 从虚轴边界到稳定空间](readings/4.2.md)
- [§4.3 用格拉米矩阵求 H₂](readings/4.3.md)
- [§4.4 峰值增益的下界与证书](readings/4.4.md)
- [§4.5 从脉冲能量读到噪声方差](readings/4.5.md)
- [§4.6 练习串讲 · 拼接输出后的范数](readings/4.6.md)
- [§5 闭环稳定要过的三关](readings/5.md)
- [§5.1 为什么必须反馈](readings/5.1.md)
- [§5.2 适定性与代数环](readings/5.2.md)
- [§5.3 内部稳定与危险消去](readings/5.3.md)
- [§5.4 稳定环上的互质分解](readings/5.4.md)
- [§5.5 跨文献核对反馈符号](readings/5.5.md)
- [§5.6 练习串讲 · 逐个断点注入扰动](readings/5.6.md)
- [§6 把性能愿望写成可检验的约束](readings/6.md)
- [§6.1 不同断环位置的灵敏度](readings/6.1.md)
- [§6.2 加权性能与混合灵敏度](readings/6.2.md)
- [§6.3 从容差曲线选权函数](readings/6.3.md)
- [§6.4 幅值斜率、相位与非最小相位零点](readings/6.4.md)
- [§6.5 灵敏度积分与过渡带代价](readings/6.5.md)
- [§6.6 右半平面插值约束](readings/6.6.md)
- [§6.7 从单环整形到多变量整形](readings/6.7.md)
- [§6.8 练习串讲 · 由超调和调节时间估计带宽](readings/6.8.md)
- [§7 选择该保留的状态](readings/7.md)
- [§7.1 李雅普诺夫方程与能量](readings/7.1.md)
- [§7.2 平衡实现与联合尺度](readings/7.2.md)
- [§7.3 平衡截断的稳定性与误差界](readings/7.3.md)
- [§7.4 频率加权与相对误差](readings/7.4.md)
- [§7.5 阅读降阶文献时的证书清单](readings/7.5.md)
- [§7.6 练习串讲 · 从零能量方向找冗余状态](readings/7.6.md)
- [§8 把模型误差接回反馈环](readings/8.md)
- [§8.1 加性、乘性与结构化误差](readings/8.1.md)
- [§8.2 小增益定理的严格边界](readings/8.2.md)
- [§8.3 不同误差位置对应哪条闭环通道](readings/8.3.md)
- [§8.4 鲁棒性能的两项预算](readings/8.4.md)
- [§8.5 输入误差与输出指标错位](readings/8.5.md)
- [§8.6 多回路同时变化的危险](readings/8.6.md)
- [§8.7 从文献中辨认不确定集合](readings/8.7.md)
- [§8.8 练习串讲 · 实常数和动态满块的稳定半径](readings/8.8.md)
- [§9 把参数分式改写为反馈互连](readings/9.md)
- [§9.1 上、下线性分式变换](readings/9.1.md)
- [§9.2 抽取重复不确定参数](readings/9.2.md)
- [§9.3 星积与模块化闭合](readings/9.3.md)
- [§9.4 跨文献比对分式约定](readings/9.4.md)
- [§9.5 练习串讲 · 选择矩阵与逆回差](readings/9.5.md)
- [§10 结构奇异值与鲁棒综合](readings/10.md)
- [§10.1 统一描述扰动与性能](readings/10.1.md)
- [§10.2 最小致奇异扰动与 μ 的界](readings/10.2.md)
- [§10.3 结构鲁棒稳定与性能检验](readings/10.3.md)
- [§10.4 D–K 迭代的计算与验收](readings/10.4.md)
- [§10.5 阅读 μ 分析文献的假设](readings/10.5.md)
- [§10.6 反例练习与结构非线性](readings/10.6.md)
- [§11 把稳定化与性能设计分开](readings/11.md)
- [§11.1 稳定化控制器的存在条件](readings/11.1.md)
- [§11.2 Youla 参数与仿射闭环](readings/11.2.md)
- [§11.3 用互质分解保持贝祖恒等式](readings/11.3.md)
- [§11.4 对照状态空间与互质分解路线](readings/11.4.md)
- [§11.5 从指定控制器反求参数](readings/11.5.md)
- [§12 代数 Riccati 方程的由来](readings/12.md)
- [§12.1 从稳定不变子空间提取解](readings/12.1.md)
- [§12.2 内函数、余内函数与保能量条件](readings/12.2.md)
- [§12.3 区分代数解、稳定解与数值精度](readings/12.3.md)
- [§12.4 谱因子与严格增益界练习](readings/12.4.md)
- [§13 从调节代价到 H₂ 设计](readings/13.md)
- [§13.1 调节器的性能输出](readings/13.1.md)
- [§13.2 标准线性二次调节器](readings/13.2.md)
- [§13.3 扩展 LQR 的稳定性约束](readings/13.3.md)
- [§13.4 LQR 回路的裕量](readings/13.4.md)
- [§13.5 标准 H₂ 输出反馈](readings/13.5.md)
- [§13.6 最优代价和实际裕量](readings/13.6.md)
- [§13.7 如何读回路恢复的文献](readings/13.7.md)
- [§13.8 综合练习与成本复算](readings/13.8.md)
- [§14 H∞ 设计在保证什么](readings/14.md)
- [§14.1 广义对象与可接受控制器](readings/14.1.md)
- [§14.2 双 Riccati 可行性与耦合](readings/14.2.md)
- [§14.3 最优边界与极限](readings/14.3.md)
- [§14.4 最小熵的性能解释](readings/14.4.md)
- [§14.5 最优控制器与奇异恢复](readings/14.5.md)
- [§14.6 非零直通与一般解](readings/14.6.md)
- [§14.7 放宽假设与正则化](readings/14.7.md)
- [§14.8 积分跟踪与加权性能](readings/14.8.md)
- [§14.9 H∞ 滤波与估计误差](readings/14.9.md)
- [§14.10 Riccati 与 LMI 文献的对读](readings/14.10.md)
- [§14.11 综合练习与滤波回路](readings/14.11.md)
- [§15 控制器降阶的对象](readings/15.md)
- [§15.1 保持 H∞ 性能的降阶](readings/15.1.md)
- [§15.2 怎样比较降阶文献的保证](readings/15.2.md)
- [§15.3 综合练习与最小可用阶次](readings/15.3.md)
- [§16 以回路形状表达设计意图](readings/16.md)
- [§16.1 归一化互质因子裕量](readings/16.1.md)
- [§16.2 前置和后置补偿器](readings/16.2.md)
- [§16.3 为什么整形能限制闭环](readings/16.3.md)
- [§16.4 交越频率和非最小相位限制](readings/16.4.md)
- [§16.5 读懂裕量报告的单位](readings/16.5.md)
- [§16.6 综合练习与增益选择](readings/16.6.md)
- [§17 模型距离与控制器复用](readings/17.md)
- [§17.1 从图投影定义间隙](readings/17.1.md)
- [§17.2 ν 间隙的两个关卡](readings/17.2.md)
- [§17.3 球面几何与弦距离](readings/17.3.md)
- [§17.4 面向对象族的回路整形](readings/17.4.md)
- [§17.5 降阶和对象变化共用的裕量](readings/17.5.md)
- [§17.6 间隙文献的比较条件](readings/17.6.md)
- [§17.7 综合练习与名义模型选择](readings/17.7.md)
- [§18 验证模型与不确定性结构](readings/18.md)
- [§18.1 从有限样本检验动态模型](readings/18.1.md)
- [§18.2 实参数和复扰动的混合 μ](readings/18.2.md)
- [§18.3 读模型验证与混合 μ 的报告](readings/18.3.md)
- [§18.4 综合练习与联合数据复核](readings/18.4.md)

## 版本与导读
<!-- study:end -->

Essentials of Robust Control · Kemin Zhou · 1999

所读电子稿标注 1999-05-25 · 上游书单列 1998 年版 · PDF 425 页

由内部稳定走向加权性能、模型不确定性与 μ 分析。用一阶算例区分能量、最坏增益和结构化裕量，再检查降阶闭环。

页码指向本版本相关章节起点。练习、复算和工程检查由书架整理。

- [第1节 鲁棒性问题](chapter-1.md)　PDF 15　鲁棒性命题
- [第2节 矩阵工具](chapter-2.md)　PDF 25　增益方向
- [第3节 线性系统](chapter-3.md)　PDF 41　隐藏模态
- [第4节 信号空间与范数](chapter-4.md)　PDF 59　两种范数 → 格拉姆矩阵
- [第5节 内部稳定性](chapter-5.md)　PDF 79　适定性 → 内部稳定
- [第6节 性能规格与限制](chapter-6.md)　PDF 95　加权灵敏度 → 水床效应
- [第7节 平衡降阶](chapter-7.md)　PDF 119　平衡坐标 → 截断误差
- [第8节 不确定性与鲁棒性](chapter-8.md)　PDF 143　不确定性位置 → 小增益判据
- [第9节 线性分式变换](chapter-9.md)　PDF 179　线性分式变换
- [第10节 结构奇异值](chapter-10.md)　PDF 197　结构奇异值
- [第11节 稳定控制器参数化](chapter-11.md)　PDF 235　Youla 参数
- [第12节 代数 Riccati 方程](chapter-12.md)　PDF 247　稳定化解
- [第13节 H₂ 最优控制](chapter-13.md)　PDF 267　H₂ 设计目标
- [第14节 H∞ 控制](chapter-14.md)　PDF 283　H∞ 可行性
- [第15节 控制器降阶](chapter-15.md)　PDF 319　控制器降阶
- [第16节 H∞ 回路成形](chapter-16.md)　PDF 329　回路成形
- [第17节 间隙度量](chapter-17.md)　PDF 363　ν 间隙
- [第18节 模型验证](chapter-18.md)　PDF 391　模型验证
