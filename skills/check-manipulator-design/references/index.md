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
- [§9.3 二阶响应与初值复核](readings/9.3.md)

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
