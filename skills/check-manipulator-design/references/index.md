# 机器人学导论

<!-- study:start -->
## 精读入口

只读与当前问题相关的条目。先核对适用条件，再检查边界与反例。

### 机器人能否按时做好一个工件？

1. [分清散布和偏移](readings/1.md)
2. [把停机计入产出](readings/1.1.md)
3. [反求运动时间](readings/1.2.md)
4. [对齐传感器坐标](readings/1.3.md)

### 相机看到了孔，如何让笔尖对准它？

1. [画出测量轴](readings/2.md)
2. [检查右手系](readings/2.2.md)
3. [改写孔坐标](readings/2.3.md)
4. [反算测量值](readings/2.6.md)
5. [解出工具偏移](readings/2.7.md)
6. [检查姿态跳变](readings/2.8.md)
7. [复核两孔间距](readings/2.9.md)

### 从电机读数算出工位中的笔尖

1. [辨认模型终点](readings/3.md)
2. [量两轴距离](readings/3.2.md)
3. [画改进DH标架](readings/3.4.md)
4. [复核偏移符号](readings/3.5.md)
5. [拆解耦合传动](readings/3.6.md)
6. [列出标定项](readings/3.8.md)
7. [换回工位坐标](readings/3.9.md)
8. [估算量化误差](readings/3.10.md)

### 同一个孔位，哪一支关节解可以用？

1. [扣除工具](readings/4.md)
2. [检查内孔](readings/4.2.md)
3. [恢复两肘形](readings/4.4.md)
4. [分离腕姿](readings/4.6.md)
5. [识别耦合限位](readings/4.7.md)
6. [回算误差](readings/4.9.md)
7. [选择展开角](readings/4.11.md)

### 为什么换参考点后功率仍相等？

1. [比较速度与力](readings/5.md)
2. [辨认观察者](readings/5.2.md)
3. [合成相对运动](readings/5.3.md)
4. [从肩递推到尖端](readings/5.6.md)
5. [构造速度列](readings/5.7.md)
6. [回传力矩](readings/5.9.md)
7. [核对虚功](readings/5.10.md)
8. [比较两端功率](readings/5.11.md)

### 从静止托举到加速起动

1. [分清两类力矩](readings/6.md)
2. [补全加速度](readings/6.2.md)
3. [确认参考轴](readings/6.3.md)
4. [求质心力矩](readings/6.4.md)
5. [递推两根杆](readings/6.5.md)
6. [按项复算](readings/6.7.md)
7. [用速度反号查错](readings/6.8.md)
8. [预测下一时刻](readings/6.12.md)

### 直线点胶时，为什么两个端点都可达还不够？

1. [比较两种中点](readings/7.md)
2. [规定过点要求](readings/7.2.md)
3. [选择时间律](readings/7.3.md)
4. [生成工具直线](readings/7.4.md)
5. [检查可达性](readings/7.5.md)
6. [检查力矩](readings/7.8.md)
7. [查整臂碰撞](readings/7.9.md)

### 给长工具选机械臂，怎样看懂样本？

1. [算腕部力矩](readings/8.md)
2. [分析任务维数](readings/8.2.md)
3. [检查灵巧性](readings/8.4.md)
4. [比较减速比](readings/8.6.md)
5. [求受力挠度](readings/8.7.md)
6. [估计量化](readings/8.8.md)
7. [解释传感器读数](readings/8.9.md)

### 跟踪误差从哪里来？

1. [区分实际与目标](readings/9.md)
2. [核对负反馈](readings/9.2.md)
3. [代回初值](readings/9.3.md)
4. [配置极点](readings/9.4.md)
5. [比较增益单位](readings/9.5.md)
6. [补偿目标加速度](readings/9.6.md)
7. [抑制恒定扰动](readings/9.7.md)
8. [检查采样](readings/9.8.md)
9. [区分控制周期](readings/9.10.md)

### 从单轴补偿到多轴跟踪

1. [检查负载](readings/10.md)
2. [消去立方项](readings/10.2.md)
3. [分析轴间耦合](readings/10.3.md)
4. [计算力矩](readings/10.4.md)
5. [估计残差](readings/10.5.md)
6. [证明收敛](readings/10.7.md)
7. [比较两种映射](readings/10.8.md)
8. [检查参数辨识](readings/10.9.md)

### 把销从自由空间送入孔内

1. [识别单边接触](readings/11.md)
2. [扣除惯性项](readings/11.1.md)
3. [判断几何干涉](readings/11.2.md)
4. [跟踪阶段](readings/11.3.md)
5. [选择约束方向](readings/11.4.md)
6. [写出力误差](readings/11.5.md)
7. [组合输出](readings/11.6.md)
8. [设计端部刚度](readings/11.7.md)

### 给装配单元编程，怎样避免混件与重复动作？

1. [定义完成条件](readings/12.md)
2. [记录工具](readings/12.1.md)
3. [分配决策](readings/12.2.md)
4. [计算节拍](readings/12.3.md)
5. [表达局部偏移](readings/12.4.md)
6. [检查异常恢复](readings/12.5.md)

### 仿真通过后还需验证什么？

1. [对齐事件](readings/13.md)
2. [比较停线成本](readings/13.1.md)
3. [复现控制器](readings/13.2.md)
4. [检查落姿分布](readings/13.3.md)
5. [筛选布局](readings/13.4.md)

### 从单位圆到两支逆解

1. [重建三轴旋转](readings/A.md)
2. [区分24套角序](readings/B.md)
3. [代回正弦与余弦](readings/C.md)

### 按节查阅

- [§1 从贴标看机器人系统](readings/1.md)
- [§1.1 机械臂值得上产线吗](readings/1.1.md)
- [§1.2 从点位到执行力矩](readings/1.2.md)
- [§1.3 下标是坐标的单位标签](readings/1.3.md)
- [§2 从相机读数到机器人目标](readings/2.md)
- [§2.1 把抓取要求写完整](readings/2.1.md)
- [§2.2 用三根轴构造姿态](readings/2.2.md)
- [§2.3 同一点换两种坐标](readings/2.3.md)
- [§2.4 真正移动一个点](readings/2.4.md)
- [§2.5 同一矩阵的三种读法](readings/2.5.md)
- [§2.6 变换连乘与求逆](readings/2.6.md)
- [§2.7 用闭环求工具偏置](readings/2.7.md)
- [§2.8 欧拉角、轴角与四元数](readings/2.8.md)
- [§2.9 点和自由向量](readings/2.9.md)
- [§2.10 先合矩阵还是先转点](readings/2.10.md)
- [§3 编码器到笔尖的三段链](readings/3.md)
- [§3.1 正运动学到底求什么](readings/3.1.md)
- [§3.2 连杆长度量哪一段](readings/3.2.md)
- [§3.3 四个参数谁在变化](readings/3.3.md)
- [§3.4 画出 Craig 改进 DH 标架](readings/3.4.md)
- [§3.5 从四步变换得到矩阵](readings/3.5.md)
- [§3.6 电机角、关节角与工具位姿](readings/3.6.md)
- [§3.7 PUMA 与连杆驱动的差别](readings/3.7.md)
- [§3.8 给五个标架分工](readings/3.8.md)
- [§3.9 在工位中找到工具尖](readings/3.9.md)
- [§3.10 快速计算与误差预算](readings/3.10.md)
- [§4 从孔位反求关节角](readings/4.md)
- [§4.1 位姿方程为什么难倒推](readings/4.1.md)
- [§4.2 工作空间的内孔和外沿](readings/4.2.md)
- [§4.3 机构允许的任务子空间](readings/4.3.md)
- [§4.4 同一道题用两种方法求解](readings/4.4.md)
- [§4.5 半角代换漏掉的解](readings/4.5.md)
- [§4.6 球腕如何分开位置与姿态](readings/4.6.md)
- [§4.7 工业臂的分支与限位](readings/4.7.md)
- [§4.8 把工件目标交给腕部](readings/4.8.md)
- [§4.9 SOLVE 与 WHERE 互查](readings/4.9.md)
- [§4.10 重复性与绝对准确度](readings/4.10.md)
- [§4.11 从候选解到连续指令](readings/4.11.md)
- [§5 速度和力共用一张表](readings/5.md)
- [§5.1 位置关系为什么能局部线性化](readings/5.1.md)
- [§5.2 谁在观察，谁在表达](readings/5.2.md)
- [§5.3 平移、转动和相对滑动](readings/5.3.md)
- [§5.4 从旋转矩阵读出角速度](readings/5.4.md)
- [§5.5 一根杆为何要同时记录两种速度](readings/5.5.md)
- [§5.6 从肩到尖端递推速度](readings/5.6.md)
- [§5.7 逐列构造雅可比](readings/5.7.md)
- [§5.8 伸直附近的速度代价](readings/5.8.md)
- [§5.9 沿连杆回传静力](readings/5.9.md)
- [§5.10 转置从虚功而来](readings/5.10.md)
- [§5.11 传感器和工具的功率核对](readings/5.11.md)
- [§6 从静力到动力学](readings/6.md)
- [§6.1 正动力学与逆动力学](readings/6.1.md)
- [§6.2 匀速转动为何也有加速度](readings/6.2.md)
- [§6.3 同样质量为何难转程度不同](readings/6.3.md)
- [§6.4 牛顿方程与欧拉方程](readings/6.4.md)
- [§6.5 牛顿–欧拉递推求驱动力矩](readings/6.5.md)
- [§6.6 递推结果怎样变成惯量矩阵](readings/6.6.md)
- [§6.7 把两杆方程完整展开](readings/6.7.md)
- [§6.8 用结构检查动力学代码](readings/6.8.md)
- [§6.9 用能量推导伸缩臂](readings/6.9.md)
- [§6.10 笛卡尔方向上的等效质量](readings/6.10.md)
- [§6.11 从实测曲线分离摩擦](readings/6.11.md)
- [§6.12 从驱动力矩模拟下一步](readings/6.12.md)
- [§6.13 递推、展开和查表怎样选](readings/6.13.md)
- [§7 端点相同，路径可以不同](readings/7.md)
- [§7.1 把运动任务写成可验收的要求](readings/7.1.md)
- [§7.2 经由点要不要停](readings/7.2.md)
- [§7.3 三次、五次与抛物线过渡](readings/7.3.md)
- [§7.4 让工具沿直线走](readings/7.4.md)
- [§7.5 直线路径的三道关](readings/7.5.md)
- [§7.6 每个周期生成什么](readings/7.6.md)
- [§7.7 把工艺写进运动指令](readings/7.7.md)
- [§7.8 沿路径分配驱动力矩](readings/7.8.md)
- [§7.9 只看笔尖会漏掉什么碰撞](readings/7.9.md)
- [§8 从任务倒推机构](readings/8.md)
- [§8.1 哪些误差由本体负责](readings/8.1.md)
- [§8.2 任务到底需要几根轴](readings/8.2.md)
- [§8.3 选定位机构还是选手腕](readings/8.3.md)
- [§8.4 工作空间大就一定好用吗](readings/8.4.md)
- [§8.5 冗余关节与闭链平台](readings/8.5.md)
- [§8.6 减速器怎样交换速度与力矩](readings/8.6.md)
- [§8.7 刚度怎样变成笔尖偏差](readings/8.7.md)
- [§8.8 编码器的一格有多大](readings/8.8.md)
- [§8.9 力传感器到底测到了什么](readings/8.9.md)
- [§9 有轨迹还需要什么](readings/9.md)
- [§9.1 什么时候能单轴近似](readings/9.1.md)
- [§9.2 反馈的符号和量纲](readings/9.2.md)
- [§9.3 二阶响应与初值复核](readings/9.3.md)
- [§9.4 用反馈改变刚度和阻尼](readings/9.4.md)
- [§9.5 分开模型补偿和反馈](readings/9.5.md)
- [§9.6 跟踪一条加速轨迹](readings/9.6.md)
- [§9.7 恒定扰动与积分](readings/9.7.md)
- [§9.8 采样以后还稳定吗](readings/9.8.md)
- [§9.9 从电机电流到单轴误差](readings/9.9.md)
- [§9.10 路径更新与伺服更新](readings/9.10.md)
- [§10 从单轴调节到整臂控制](readings/10.md)
- [§10.1 先设计希望得到的运动](readings/10.1.md)
- [§10.2 消去已知非线性](readings/10.2.md)
- [§10.3 多轴命令如何解耦](readings/10.3.md)
- [§10.4 计算力矩跟踪](readings/10.4.md)
- [§10.5 模型过期与力矩误差](readings/10.5.md)
- [§10.6 独立关节反馈和重力补偿](readings/10.6.md)
- [§10.7 能量下降能否证明收敛](readings/10.7.md)
- [§10.8 在工具坐标里闭环](readings/10.8.md)
- [§10.9 跟踪准确等于学会了负载吗](readings/10.9.md)
- [§11 接触后怎样改变目标](readings/11.md)
- [§11.1 接触力与自由运动](readings/11.1.md)
- [§11.2 装配中的位置不确定性](readings/11.2.md)
- [§11.3 哪些约束来自工件](readings/11.3.md)
- [§11.4 混合控制要解决的矛盾](readings/11.4.md)
- [§11.5 从质量弹簧推到力误差](readings/11.5.md)
- [§11.6 位置环和力环怎样配合](readings/11.6.md)
- [§11.7 笛卡尔刚度与柔顺](readings/11.7.md)
- [§12 机器人程序怎样描述工作单元](readings/12.md)
- [§12.1 操作界面背后有哪些信息](readings/12.1.md)
- [§12.2 三个编程层次](readings/12.2.md)
- [§12.3 并行装配与节拍](readings/12.3.md)
- [§12.4 一条移动命令需要什么能力](readings/12.4.md)
- [§12.5 为什么单独测试能过，连起来却失败](readings/12.5.md)
- [§13 从虚拟工作站到实际程序](readings/13.md)
- [§13.1 哪些工作可以提前做](readings/13.1.md)
- [§13.2 让模拟器复现控制器的选择](readings/13.2.md)
- [§13.3 Pilot 怎样模拟不确定的零件](readings/13.3.md)
- [§13.4 先找可行布局，再优化路径](readings/13.4.md)
- [§A 把三角恒等式变成几何检查](readings/A.md)
- [§B 不背表也能构造 24 套角序](readings/B.md)
- [§C 逆解里的象限、两支和退化](readings/C.md)

## 版本与导读
<!-- study:end -->

Introduction to Robotics: Mechanics and Control · John J. Craig · 2005

Pearson Prentice Hall · 第三版 · 国际版 · PDF 408 页

从改进 DH 建模、逆解分支到伺服和离线编程，逐层核查工业机械臂的几何、力矩和任务接口。第三版。

页码指向本版本相关章节起点。练习、复算和工程检查由书架整理。

- [第1节 机器人与任务](chapter-1.md)　PDF 9　坐标标记
- [第2节 空间描述与变换](chapter-2.md)　PDF 27　点与方向 → 变换方程 → 姿态表示
- [第3节 机械臂运动学](chapter-3.md)　PDF 70　改进 DH → 执行器空间
- [第4节 逆运动学](chapter-4.md)　PDF 109　代数消元 → 重复定位
- [第5节 雅可比与静力](chapter-5.md)　PDF 143　几何雅可比 → 奇异构型 → 虚功法
- [第6节 机械臂动力学](chapter-6.md)　PDF 173　移轴定理 → 牛顿欧拉递推
- [第7节 轨迹生成](chapter-7.md)　PDF 209　三次轨迹 → 笛卡尔插值
- [第8节 机构设计](chapter-8.md)　PDF 238　末端刚度
- [第9节 线性控制](chapter-9.md)　PDF 270　二阶响应 → 控制律分解
- [第10节 非线性控制](chapter-10.md)　PDF 298　能量法
- [第11节 力控制](chapter-11.md)　PDF 325　混合位置与力
- [第12节 编程语言与系统](chapter-12.md)　PDF 347　机器人语言
- [第13节 离线编程](chapter-13.md)　PDF 361　离线编程
- [附录A 三角恒等式](chapter-A.md)　PDF 380　半角代换
- [附录B 角度约定](chapter-B.md)　PDF 382　角序核验
- [附录C 逆解公式](chapter-C.md)　PDF 385　单角求解
