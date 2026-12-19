# 第7章 结构振动与频域设计

书页 265–338 · PDF 271–344

## 末端停稳为何比指令结束更晚

先明确在哪个位置观察误差。比较运动中最大变形、停后残振和真正可进入下一工序的时间。再将加速度谱与结构模态重叠分析，最后选择修改输入或改变前馈。

§7.1–7.2 从单、多自由度及非线性模型到时域比较。§7.3 从单次谱到周期谐波和时间缩放。§7.4 比较 Polydyne、输入整形、滤波和模型逆。图 7.46 与 7.67 分别说明频率误差和模型失配。

## 思考与复算

以标称频率及上下偏差三种情况比较原曲线与整形曲线。若整形增加的等待长于节省的稳定时间，则生产节拍反而变慢。

## 原书小节定位

- §7.1　Models for Analysis of Vibrations · 书页 265 · PDF 271
- §7.1.1　Linear model with one degree of freedom · 书页 266 · PDF 272
- §7.1.2　Linear model with n degrees of freedom · 书页 267 · PDF 273
- §7.1.3　Nonlinear model with one degree of freedom · 书页 269 · PDF 275
- §7.1.4　Nonlinear model with n degrees of freedom · 书页 270 · PDF 276
- §7.2　Analysis of the Trajectories in the Time Domain · 书页 271 · PDF 277
- §7.3　Analysis of the Trajectories in the Frequency Domain · 书页 285 · PDF 291
- §7.3.1　Frequency spectrum of some elementary trajectories · 书页 287 · PDF 293
- §7.3.2　Numerical computation of the frequency spectrum of generic trajectories · 书页 294 · PDF 300
- §7.3.3　Harmonic content of periodic trajectories · 书页 299 · PDF 305
- §7.3.4　Scaling and frequency properties of a trajectory · 书页 303 · PDF 309
- §7.4　Frequency Modifications of Trajectories · 书页 304 · PDF 310
- §7.4.1　Polydyne and splinedyne functions · 书页 305 · PDF 311
- §7.4.2　Input filtering and shaping · 书页 318 · PDF 324
- §7.4.3　Feedforward based on the inversion of the plant dynamics · 书页 330 · PDF 336

## 柔性模态 · vibrations

§7.1 · 书页 265 · PDF 271

**单自由度基座激励模型里，为什么关注命令加速度？**

基座位移 y，负载位移 x，相对变形 z=x−y。弹簧阻尼并联时 z″+2ζωₙz′+ωₙ²z=−y″。

要确认模型输入是实际基座运动还是控制指令。多个共振峰或明显非线性时扩充模型。

## 残余振动 · residual vibration

§7.2 · 书页 271 · PDF 277

**两个动作的结束位置相同，残振为什么不同？**

柔性系统在命令结束时还有相对位移和速度。二者共同决定后续自由响应。

统一负载、初态和结束后观察窗口，分别量运动中误差、停后最大振幅与稳定时间。

## 加速度频谱 · acceleration spectrum

§7.3.1 · 书页 287 · PDF 293

**为什么峰加速度小的运动仍可能激起较大振动？**

振动还取决于输入在结构模态附近的频谱和系统增益。孤立峰值无法描述频率分布。

比较相同位移和节拍下的加速度谱，再在可疑模态附近结合频响或时域响应验证。

## 周期谐波 · harmonic content

§7.3.3 · 书页 299 · PDF 305

**单次运动谱与周期生产线的激励有什么区别？**

单次有限时长激励有连续频谱。按周期 P 重复后，谱线位于 k/P Hz，系数由全周期波形决定。

回程和停歇都影响谱线。不能用单程耗时代替完整周期。

## 频谱缩放 · frequency properties

§7.3.4 · 书页 303 · PDF 309

**放慢运动为何可能让某个模态更响？**

若时长乘 r，a新(t)=a旧(t/r)/r²，连续傅里叶谱 A新(ω)=A旧(rω)/r。谱峰与谱零点都会移动。

即使总幅度趋势下降，特定频率也可能离开原来的零点。检查一段节拍范围。

## Polydyne 补偿 · polydyne

§7.4.1 · 书页 305 · PDF 311

**若希望柔性负载按指定多项式运动，应从哪端设计？**

先设定负载的期望输出，再利用动力学方程反求驱动输入。Splinedyne 将构造推广到分段样条。

逆算涉及更高阶导数，检查接点、前后静止条件和输入峰值，并测试模型偏差。

## 输入整形 · input shaping

§7.4.2 · 书页 318 · PDF 324

**ZV 与 ZVD 为什么在延迟和鲁棒性上有取舍？**

ZV 用延时加权副本抵消标称模态的残振。ZVD 还压平标称频率附近的敏感度，通常需要更长序列。

无阻尼单模态时 ZV 两个等权脉冲相隔半周期。频率不确定时比较整段误差带，计入最后一个脉冲的延迟。

## 逆模型前馈 · feedforward

§7.4.3 · 书页 330 · PDF 336

**为什么理想逆模型未必能直接实现？**

被控对象的逆可能不因果、不稳定或需要高阶微分。高频误差和模型偏差还会被放大。

审查相对阶、零点、可用预览及带宽。对比标称与偏差模型下的跟踪误差和控制量峰值。
