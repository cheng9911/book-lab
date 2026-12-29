# 第3节 机械臂运动学

<!-- study:start -->
## 按问题精读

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
<!-- study:end -->

## §3.4 改进 DH

Craig 表中的 a 和 α 属于哪一段？

相邻变换按 Rx(αᵢ₋₁) Tx(aᵢ₋₁) Rz(θᵢ) Tz(dᵢ) 构造。关节 i 的轴沿 zᵢ。

复核　给轴编号再填表。直接把同一行送入标准 DH 函数会改变几何。

§3.4 · Convention For Affixing Frames To Links · 书页 67 · PDF 75

## §3.6 执行器空间

电机编码器就是关节角吗？

减速、传动耦合和零偏共同决定执行器坐标到关节坐标的映射。先完成该映射再作正解。

复核　只动一台电机，检查实测变化涉及哪些关节。

§3.6 · Actuator Space, Joint Space, And Cartesian Space · 书页 76 · PDF 84

<!-- review:start -->
## 本站补讲与交互复算

### §3.2 相邻两根轴相交，连杆长度就为零吗？

这里的长度量的是两根关节轴的公法线距离。两轴相交时该距离为零，实体支架仍可很长。扭转角沿选定公法线按右手法则量取。两轴平行时公法线可沿轴滑移，需再约定坐标原点。核查时先画轴线，再填改进 DH 表。

Link Description · 起页 62 / PDF 70

### §3.9 如何从编码器读数找到工件上的工具尖？

令 T_AB 把 B 坐标转到 A。基座 B、工位 S、腕 W、工具 T 满足 T_ST = T_BS⁻¹ T_BW T_WT。若三者轴平行，工位原点距基座 300 mm，腕心 420 mm，工具沿同轴伸出 50 mm，则工具在工位读数为 170 mm。用 300 + 170 = 420 + 50 反查变换方向。

Where Is the Tool? · 起页 91 / PDF 99

### [第三关节在转，为什么腕心没动？](https://books.jcsun.cc/checks/wrist.html)

把笔尖放在轴外和轴上分别试一次。比较工具偏移对位置和朝向的不同影响。

例 3.3 · 书 69–71、74–76 / PDF 77–79、82–84

### [六轴全归零，为什么查不出下标错误？](https://books.jcsun.cc/checks/puma-matrix.html)

分组转动关节，比较 PUMA 560 的逐段矩阵乘积与印刷展开式，再检查列向量长度。

§3.7 · 书 78–83 / PDF 86–91
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 3 | Manipulator kinematics | 62 | 70 |
| 3.1 | Introduction | 62 | 70 |
| 3.2 | Link Description | 62 | 70 |
| 3.3 | Link-Connection Description | 65 | 73 |
| 3.4 | Convention For Affixing Frames To Links | 67 | 75 |
| 3.5 | Manipulator Kinematics | 73 | 81 |
| 3.6 | Actuator Space, Joint Space, And Cartesian Space | 76 | 84 |
| 3.7 | Examples: Kinematics Of Two Industrial Robots | 77 | 85 |
| 3.8 | Frames With Standard Names | 89 | 97 |
| 3.9 | Where Is the Tool? | 91 | 99 |
| 3.10 | Computational Considerations | 91 | 99 |
