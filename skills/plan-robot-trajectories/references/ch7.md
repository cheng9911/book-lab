# 结构振动与频域设计

## 末端停稳为何比指令结束更晚

先明确在哪个位置观察误差。比较运动中最大变形、停后残振和真正可进入下一工序的时间。再将加速度谱与结构模态重叠分析，最后选择修改输入或改变前馈。

§7.1–7.2 从单、多自由度及非线性模型到时域比较。§7.3 从单次谱到周期谐波和时间缩放。§7.4 比较 Polydyne、输入整形、滤波和模型逆。图 7.46 与 7.67 分别说明频率误差和模型失配。

**本章任务**　以标称频率及上下偏差三种情况比较原曲线与整形曲线。若整形增加的等待长于节省的稳定时间，则生产节拍反而变慢。

## 7.1 柔性模态

基座位移 y，负载位移 x，相对变形 z=x−y。弹簧阻尼并联时 z″+2ζωₙz′+ωₙ²z=−y″。

[展开教程与实验](lessons/7.1.md)

> 书页 265 · PDF 271 · Models for Analysis of Vibrations

## 7.1.1 单自由度线性模型

将主要弹性变形集中到一个质量、弹簧和阻尼器。先明确弹簧与阻尼器连接的是基座还是固定参考系，这会改变激励项。用实测自由衰减的周期与包络分别校验刚度和阻尼。

> 书页 266 · PDF 272 · Linear model with one degree of freedom

## 7.1.2 多自由度线性模型

多个弹性部件需要质量、阻尼和刚度矩阵。求固有频率以后，还应查看激励方向在各模态上的投影和传感器的观测位置。某处测不到峰值，不能说明该模态没有被激发。

> 书页 267 · PDF 273 · Linear model with n degrees of freedom

## 7.1.3 单自由度非线性模型

若恢复力随变形呈非线性，应围绕指定平衡点取局部斜率作为等效刚度，再比较不同振幅下的周期。振幅改变导致频率明显变化时，单一标称周期的整形方案需要扩大验证区间。

> 书页 269 · PDF 275 · Nonlinear model with one degree of freedom

## 7.1.4 多自由度非线性模型

姿态变化会改变惯量和模态耦合。在若干代表性构型分别线性化，只能给局部判断。还应按实际轨迹积分非线性方程，沿程比较最大挠度、驱动力及停机后的振动。

> 书页 270 · PDF 276 · Nonlinear model with n degrees of freedom

## 7.2 残余振动

柔性系统在命令结束时还有相对位移和速度。二者共同决定后续自由响应。

[展开教程与实验](lessons/7.2.md)

> 书页 271 · PDF 277 · Analysis of the Trajectories in the Time Domain

## 7.3 频域看运动规律

先区分只执行一次的有限时长运动和连续重复的生产周期。前者关注连续频谱，后者重点查谐波线。结构传递函数决定哪些频率被放大，命令谱本身不能直接代替负载响应。

> 书页 285 · PDF 291 · Analysis of the Trajectories in the Frequency Domain

## 7.3.1 加速度频谱

振动还取决于输入在结构模态附近的频谱和系统增益。孤立峰值无法描述频率分布。

[展开教程与实验](lessons/7.3.1.md)

> 书页 287 · PDF 293 · Frequency spectrum of some elementary trajectories

## 7.3.2 数值计算频谱

若已知连续加速度采样，可在任意关注频率直接把各样本乘复指数并按采样间隔积分。FFT 更适合同时求整组规则频率。两者对照时，先统一时间原点、采样间隔、窗函数和幅值尺度。

> 书页 294 · PDF 300 · Numerical computation of the frequency spectrum of generic trajectories

## 7.3.3 周期谐波

单次有限时长激励有连续频谱。按周期 P 重复后，谱线位于 k/P Hz，系数由全周期波形决定。

[展开教程与实验](lessons/7.3.3.md)

> 书页 299 · PDF 305 · Harmonic content of periodic trajectories

## 7.3.4 频谱缩放

若时长乘 r，a新(t)=a旧(t/r)/r²，连续傅里叶谱 A新(ω)=A旧(rω)/r。谱峰与谱零点都会移动。

[展开教程与实验](lessons/7.3.4.md)

> 书页 303 · PDF 309 · Scaling and frequency properties of a trajectory

## 7.4 改变输入频谱

三条思路各有适用条件。可从希望得到的负载输出反推基座轨迹，可把指令分成时间副本抵消模态，也可设计带限的逆模型。先看模型可靠性，再看能否提供预览和允许附加时长。

> 书页 304 · PDF 310 · Frequency Modifications of Trajectories

## 7.4.1 Polydyne 补偿

先设定负载的期望输出，再利用动力学方程反求驱动输入。Splinedyne 将构造推广到分段样条。

[展开教程与实验](lessons/7.4.1.md)

> 书页 305 · PDF 311 · Polydyne and splinedyne functions

## 7.4.2 输入整形

ZV 用延时加权副本抵消标称模态的残振。ZVD 还压平标称频率附近的敏感度，通常需要更长序列。

[展开教程与实验](lessons/7.4.2.md)

> 书页 318 · PDF 324 · Input filtering and shaping

## 7.4.3 逆模型前馈

被控对象的逆可能不因果、不稳定或需要高阶微分。高频误差和模型偏差还会被放大。

[展开教程与实验](lessons/7.4.3.md)

> 书页 330 · PDF 336 · Feedforward based on the inversion of the plant dynamics


## 章节测试

无阻尼 8 Hz 模态的 ZV 延迟是多少毫秒？

**参考答案**　62.5。半周期为 1000/(2×8) 毫秒。

[返回索引](index.md)
