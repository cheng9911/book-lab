# 工程书架 · Book Lab

[打开书架](https://books.jcsun.cc/) · [轨迹规划学习台](https://books.jcsun.cc/books/trajectory-planning/) · [新增书籍与更新数据的工作流](WORKFLOW.md)

每本书有独立的学习台、笔记和配套资源。所有交互在浏览器本地运行，复习记录按书分开保存。

[逐节查看全站内容覆盖表](COVERAGE.md) · 目录、图谱和节号搜索按发布内容逐项核对。仅定位、章导读和摘要卡都不计入精读篇数。

## 按问题精读

[《现代机器人学》第 1–4 章](https://books.jcsun.cc/books/modern-robotics/#route)的 50 个编号条目，从[销尖碰到孔心却插不进去](https://books.jcsun.cc/books/modern-robotics/#1)，讲到[自由度计数何时失效](https://books.jcsun.cc/books/modern-robotics/#2.2.2)、[轮子不能横滑却能走到侧方](https://books.jcsun.cc/books/modern-robotics/#2.4)与[工作空间边界](https://books.jcsun.cc/books/modern-robotics/#2.5)。前两章含 8 道自编迁移题、原书 32 题分组指引和 6 道选择题。

第 3 章用偏心夹具串起[旋转](https://books.jcsun.cc/books/modern-robotics/#3.2)、[运动旋量](https://books.jcsun.cc/books/modern-robotics/#3.3.2)和[力旋量](https://books.jcsun.cc/books/modern-robotics/#3.4)。在[八步路线](https://books.jcsun.cc/books/modern-robotics/#route)里拖动取矩点，解释为什么同一份 6 W 功率可以分成不同的平动与转动贡献。第 3 章另有 [10 道自编题与原书 49 题逐题指引](https://books.jcsun.cc/books/modern-robotics/#3.8)、[10 道章末选择题](https://books.jcsun.cc/books/modern-robotics/#test-3)和 [26 张增补卡](https://books.jcsun.cc/books/modern-robotics/#quiz-extra)。指引包含关键步骤与部分求值，未逐一解答全部子问。

[Anki 增补牌组](books/modern-robotics/rigid-cards.apkg)与 [TSV](books/modern-robotics/rigid-cards.tsv) 任选一种。旧牌组的标识与复习记录保留。附录 B.17–B.18 与 B.21 的旋转方向、练习 3.41 的式 3.102 符号见 §3.7、§3.8 的本站独立复核，未经出版方确认。

第 4 章沿着[两杆画笔正解](https://books.jcsun.cc/books/modern-robotics/#4)串起几何投影、两种指数积和[URDF 建模](https://books.jcsun.cc/books/modern-robotics/#4.2/model)。[拖动肩角和肘角](https://books.jcsun.cc/books/modern-robotics/#4/demo)，可以直接对比两种肘形的终点与朝向。用[第二组几何尺寸](https://books.jcsun.cc/books/modern-robotics/#4.3)解释 0.709 mm 高度差，再查[三语言局部算法](https://books.jcsun.cc/books/modern-robotics/#4.4/code)。[8 道自编题及原书 21 题指引](https://books.jcsun.cc/books/modern-robotics/#4.6)和 [8 道章末选择题](https://books.jcsun.cc/books/modern-robotics/#test-4)可单独练习。复杂机构保留关键轴与核验方法，部分子问未完整求解。

第 4 章可下载[两杆 URDF](books/modern-robotics/table_2r.urdf)、[10 张增补卡](books/modern-robotics/fk-cards.apkg)和 [TSV](books/modern-robotics/fk-cards.tsv)。URDF 已检查 XML 结构与连接关系，尚未导入机器人软件。

第 8 章 28 个编号已补精读。先在[水平杆实验](https://books.jcsun.cc/books/modern-robotics/#8.3)观察托物和加速的区别，再由[虚功率推导回传式](https://books.jcsun.cc/books/modern-robotics/#8.3.1)，[逐行核对力、力矩和代码](https://books.jcsun.cc/books/modern-robotics/#8.3.2)。[正动力学](https://books.jcsun.cc/books/modern-robotics/#8.5)用同一组参数反算。全章含 6 张交互图、[15 道原题指引](https://books.jcsun.cc/books/modern-robotics/#8.13)、[10 道章测题](https://books.jcsun.cc/books/modern-robotics/#test-8)及 28 张[网页闪卡](https://books.jcsun.cc/books/modern-robotics/#quiz-8)（[Anki](books/modern-robotics/dynamics-cards.apkg) 或 [TSV](books/modern-robotics/dynamics-cards.tsv)）。§8.7 和 §8.11 的维度疑点属本站复核意见。

第 1–13 章有 262 篇精读，附录 A–D 有 16 篇，合计覆盖站内 278 个目录条目。含章首、习题与参考文献导读，独立记录教学验收进度。下表中第 5–7、9 章的四条路线合计 58 节、23 个交互图、40 道章测、58 张新卡，另含 76 道原题指引。涉及一般空间机构的部分题保留向量形式、推算和检查点，尚未穷举所有子问。

| 路线 | 主要实验 | 章测与复习 |
|---|---|---|
| [速度与静力](https://books.jcsun.cc/books/modern-robotics/#5) | [方向与力矩](https://books.jcsun.cc/books/modern-robotics/#5.2/demo) · [速度和力椭圆](https://books.jcsun.cc/books/modern-robotics/#5.4/demo) | [章测](https://books.jcsun.cc/books/modern-robotics/#test-5) · [15 张卡](https://books.jcsun.cc/books/modern-robotics/#quiz-5) |
| [逆运动学](https://books.jcsun.cc/books/modern-robotics/#6) | [伸直时迭代为什么停滞](https://books.jcsun.cc/books/modern-robotics/#6.2.1/demo) | [章测](https://books.jcsun.cc/books/modern-robotics/#test-6) · [13 张卡](https://books.jcsun.cc/books/modern-robotics/#quiz-6) |
| [闭链运动学](https://books.jcsun.cc/books/modern-robotics/#7) | [装配分支与腿伸速](https://books.jcsun.cc/books/modern-robotics/#7.2/demo) · [两圆相交](https://books.jcsun.cc/books/modern-robotics/#7.3/demo) | [章测](https://books.jcsun.cc/books/modern-robotics/#test-7) · [12 张卡](https://books.jcsun.cc/books/modern-robotics/#quiz-7) |
| [轨迹生成](https://books.jcsun.cc/books/modern-robotics/#9) | [梯形](https://books.jcsun.cc/books/modern-robotics/#9.2.2.2/demo) · [双 S](https://books.jcsun.cc/books/modern-robotics/#9.2.2.3/demo) · [何时刹车](https://books.jcsun.cc/books/modern-robotics/#9.4.2/demo) | [章测](https://books.jcsun.cc/books/modern-robotics/#test-9) · [18 张卡](https://books.jcsun.cc/books/modern-robotics/#quiz-9) |
| [运动规划](https://books.jcsun.cc/books/modern-robotics/#10) | [验一整段路](https://books.jcsun.cc/books/modern-robotics/#10.2.2/demo) · [A* 重开](https://books.jcsun.cc/books/modern-robotics/#10.2.4.1/demo) · [换车后重建路图](https://books.jcsun.cc/books/modern-robotics/#10.5.2/demo) | [章测](https://books.jcsun.cc/books/modern-robotics/#test-10) · [40 张卡](https://books.jcsun.cc/books/modern-robotics/#quiz-10) |

第 10 章有 40 篇精读、12 张交互图和 15 道章测。沿[九步绕柱路线](https://books.jcsun.cc/books/modern-robotics/#10)，先看车身为什么在两端之间碰撞，再检查加宽车身以后哪些边失效。最后比较[同一控制点的折线和光滑曲线](https://books.jcsun.cc/books/modern-robotics/#10.8/demo)。可核对[固定路网的三语言示例](https://books.jcsun.cc/books/modern-robotics/#10.5.2/code)，下载 [Anki](books/modern-robotics/planning-cards.apkg) 或 [TSV](books/modern-robotics/planning-cards.tsv)。[18 道原题指引](https://books.jcsun.cc/books/modern-robotics/#10.11)包括推算、画图步骤和编程检查点，没有逐题独立程序或计时结果。算法 10.1 永久关闭节点的适用条件和书页 393 的雅可比转置维度为本站独立复核，未经出版方确认。

第 11 章 [机器人控制](https://books.jcsun.cc/books/modern-robotics/#11) 共 36 篇精读和 13 张交互图。从沿板画线出发，比较[跟踪误差](https://books.jcsun.cc/books/modern-robotics/#11.3.1.2/demo)、[双杆计算转矩](https://books.jcsun.cc/books/modern-robotics/#11.4.2.2/code)与[混合运动力控制](https://books.jcsun.cc/books/modern-robotics/#11.6.2/demo)。配有 [18 道原题指引](https://books.jcsun.cc/books/modern-robotics/#11.13)、[15 道章测](https://books.jcsun.cc/books/modern-robotics/#test-11)、[36 张复习卡](https://books.jcsun.cc/books/modern-robotics/#quiz-11)、[Anki](books/modern-robotics/control-cards.apkg) 与 [TSV](books/modern-robotics/control-cards.tsv)。式 11.58 的导数点在速度上，与式 11.57 一致。式 11.52–53 的单位阵及书 452 页的阻尼符号为本站独立复核意见，未经出版方确认。

第 12 章 [抓取与操作](https://books.jcsun.cc/books/modern-robotics/#12) 共 26 篇精读和 12 张交互图。先看[单点接触](https://books.jcsun.cc/books/modern-robotics/#12.1.2/demo)，再试[三角形的摩擦临界角](https://books.jcsun.cc/books/modern-robotics/#12.2.3.1/demo)，最后用[例 12.9](https://books.jcsun.cc/books/modern-robotics/#12.3/demo)求两指夹持的加速度范围。另有[三语言算例](https://books.jcsun.cc/books/modern-robotics/#12.3/code)、[31 道原题指引与 15 幅重绘图](https://books.jcsun.cc/books/modern-robotics/#12.6)、[15 道章测](https://books.jcsun.cc/books/modern-robotics/#test-12)、[26 张复习卡](https://books.jcsun.cc/books/modern-robotics/#quiz-12)、[Anki](books/modern-robotics/grasp-cards.apkg) 和 [TSV](books/modern-robotics/grasp-cards.tsv)。临界角为本站按指定几何条件独立推导，示意图估读值不作精确尺寸。

第 13 章 [轮式移动机器人](https://books.jcsun.cc/books/modern-robotics/#13) 共 24 篇精读和 12 张交互图。对比[四轮限速](https://books.jcsun.cc/books/modern-robotics/#13.2.1/demo)、[差速车转弯](https://books.jcsun.cc/books/modern-robotics/#13.3.1.2/demo)、[里程计](https://books.jcsun.cc/books/modern-robotics/#13.4/demo)与[移动操作](https://books.jcsun.cc/books/modern-robotics/#13.5/demo)。附[三语言四轮算例](https://books.jcsun.cc/books/modern-robotics/#13.2.1/code)、[34 道原题指引与 6 幅自绘图](https://books.jcsun.cc/books/modern-robotics/#13.8)、[15 道章测](https://books.jcsun.cc/books/modern-robotics/#test-13)、[24 张复习卡](https://books.jcsun.cc/books/modern-robotics/#quiz-13)、[Anki](books/modern-robotics/mobile-cards.apkg) 和 [TSV](books/modern-robotics/mobile-cards.tsv)。第 13.31 题明确列出自设条件，第 13.33 题给出误差曲线和数值核查，未制作影片。

附录包括 [A 公式选取](https://books.jcsun.cc/books/modern-robotics/#A)、[B 姿态表示](https://books.jcsun.cc/books/modern-robotics/#B)、[C 连杆参数](https://books.jcsun.cc/books/modern-robotics/#C) 和 [D 约束优化](https://books.jcsun.cc/books/modern-robotics/#D)。附 6 张交互图、26 道选择题和 16 张独立增补卡。可从[四元数双覆盖](https://books.jcsun.cc/books/modern-robotics/#B.3/demo)、[连杆末端工具偏置](https://books.jcsun.cc/books/modern-robotics/#C.3/demo)或[等式约束下的最小点](https://books.jcsun.cc/books/modern-robotics/#D/demo)开始。附录 B 与 D 的符号和维数疑点均为本站对本预印本的独立复核，未经出版方确认。[下载笔记、Skill 和各章增补牌组](https://books.jcsun.cc/books/modern-robotics/#downloads)。

书页 194 的叉积符号、式 7.25 后的不等式和 §7.5 的书目编号均标为本站复核，未经出版方确认。练习 6.9 的初值为 (0°,30°)，目标对应 (90°,120°)。练习 9.25 使用水平面和零重力项。本站含重力的转矩图只作扩展比较。

《机器人操作的数学导论》已覆盖第 1–9 章和附录 A、B，共 184 篇精读、178 道测验与 184 张增补闪卡。[从装配到非完整运动规划](https://books.jcsun.cc/books/robotic-manipulation/#route)提供十一条学习路线，[第 2 章习题](https://books.jcsun.cc/books/robotic-manipulation/#2.8)按原书题号提供 18 份推演。[第 3 章习题](https://books.jcsun.cc/books/robotic-manipulation/#3.8)含 22 道解题指引，部分多机构题只给构造与判据。[第 4 章习题](https://books.jcsun.cc/books/robotic-manipulation/#4.9)含 12 题推演，配套[双杆功率核对](https://books.jcsun.cc/books/robotic-manipulation/#4.7)。[第 5 章](https://books.jcsun.cc/books/robotic-manipulation/#5)从双指夹盒讲到滚动接触，提供 19 题解题指引，部分曲面题采用局部推导。[第 6 章](https://books.jcsun.cc/books/robotic-manipulation/#6)从启动打滑讲到抓取控制，逐题推演 7 道习题，区分原书与本站核算。[第 7 章](https://books.jcsun.cc/books/robotic-manipulation/#7)从无滑侧移讲到李括号与增长向量，含 17 题推演。拖车队取直列构型作复算。[第 8 章](https://books.jcsun.cc/books/robotic-manipulation/#8)讲解面积、倍频、坐标变换、最优输入与几何相位，含 14 道原题推演。[第 9 章](https://books.jcsun.cc/books/robotic-manipulation/#9)用机械台架理解原书的历史展望。[附录 A](https://books.jcsun.cc/books/robotic-manipulation/#A)用旋转杆、功率与体积解释李群和换架，[附录 B](https://books.jcsun.cc/books/robotic-manipulation/#B)按 SCARA 工具点复核螺旋计算。正文与附录均已写入站内目录，尚待整书人工验收。

Craig《机器人学导论》第 1–13 章和附录 A–C 共 127 篇精读。[十四条学习路线](https://books.jcsun.cc/books/craig-robotics/#route)从生产节拍进入测量换系，再由改进 DH 推到双杆逆解。目前有 68 幅交互图、127 道测试题、25 张原有卡和 127 张新增卡。可以先[转动测量系](https://books.jcsun.cc/books/craig-robotics/#2.3/demo)，再[核对工具尖](https://books.jcsun.cc/books/craig-robotics/#3.9/demo)，[比较两种肘形](https://books.jcsun.cc/books/craig-robotics/#4.4/demo)。接着[改变力传感器的参考点](https://books.jcsun.cc/books/craig-robotics/#5.11/demo)，再[比较静态和起动力矩](https://books.jcsun.cc/books/craig-robotics/#6.5/demo)。也可[检查直线路径](https://books.jcsun.cc/books/craig-robotics/#7.5/demo)、[比较减速比](https://books.jcsun.cc/books/craig-robotics/#8.6/demo)和[检查速度振荡](https://books.jcsun.cc/books/craig-robotics/#9.8/demo)。后续可[复算接触方向](https://books.jcsun.cc/books/craig-robotics/#11.6/demo)、[比较整线节拍](https://books.jcsun.cc/books/craig-robotics/#12.3/demo)、[核对逆解象限](https://books.jcsun.cc/books/craig-robotics/#C/demo)。书 377 式 (C.2)、(C.4) 的参数次序疑点见附录 C。书 124 式 (4.106) 的驱动上下界存在矛盾，详见 [§4.7](https://books.jcsun.cc/books/craig-robotics/#4.7) 的独立复核，未获出版方确认。

Siciliano《机器人学：建模、规划与控制》覆盖[12 章与附录 A–E 的 256 个目录项](https://books.jcsun.cc/books/robotics-modelling/#route)。可从[闭环逆解](https://books.jcsun.cc/books/robotics-modelling/#3.7)、[递推力矩](https://books.jcsun.cc/books/robotics-modelling/#7.5.3/demo)、[柔顺接触](https://books.jcsun.cc/books/robotics-modelling/#9.1/demo)、[双目深度](https://books.jcsun.cc/books/robotics-modelling/#10.4.2/demo)或[里程计](https://books.jcsun.cc/books/robotics-modelling/#11.7/demo)进入。67 幅参数图，256 道自检及对应章测，29 张原卡加 256 张分章卡。16 组三语言算例未执行。按留存的分页文本核对起页题名，未做 PDF 页图逐式复核或真人试读。

其余四本各精读一个专题，五本未全覆盖的书均保留导读版标识。各书精读正文、来源和答案同步到本书的 notes.zip 与 skill.zip。三语言示例未执行。

| 书名 | 专题 | 学完能回答的问题 |
|---|---|---|
| 机器人操作的数学导论 | [§2.4.2 空间速度、本体速度与功率](https://books.jcsun.cc/books/robotic-manipulation/#2.4.2) | 转台边缘的夹具在动，为什么空间速度的线性分量却是零？ |
| 机器人学导论 | [§9.3 二阶响应与初值复核](https://books.jcsun.cc/books/craig-robotics/#9.3) | 两条曲线最后都回到零，怎么知道哪条才是从静止释放的？ |
| 机器人学：建模、规划与控制 | [§5.1 减速比与惯量折算](https://books.jcsun.cc/books/robotics-modelling/#5.1) | 同一台电机换上更大的减速器，负载为什么可能反而加速更慢？ |
| 鲁棒控制精要 | [§3.2 隐藏模态与内部稳定](https://books.jcsun.cc/books/robust-control/#3.2) | 阶跃响应平稳，机箱里的某个状态还能越长越大吗？ |
| 系统与控制理论中的线性矩阵不等式 | [§2.6 舒尔补与严格可行性](https://books.jcsun.cc/books/lmi-control/#2.6) | 两个对角块都为正，整个矩阵为什么还会有负方向？ |
| 应用非线性控制 | [§3.3 临界线性化与局部稳定](https://books.jcsun.cc/books/applied-nonlinear-control/#3.3) | 线性化结果为零，原点到底会吸引还是排斥附近的状态？ |
| 时滞系统导论 | [§1.2 历史函数与分步法](https://books.jcsun.cc/books/time-delay-systems/#1.2) | 两台设备现在都显示 1，为什么下一秒一台到 0，另一台却到 0.5？ |

## [交互复算](https://books.jcsun.cc/checks/)

四本书共 20 个交互专题。打开后可以改参数、对照公式和检查边界。各书的原页核查计数按原书编号统计，包含章、节与附录。它与教材验收分开记录。

| 版本 | 原页核查 | 专题示例 |
|---|---:|---|
| 轨迹规划 · 2008 | 148 / 148 | [四次与五次转角过渡](https://books.jcsun.cc/checks/corner.html) |
| Murray 等 · 1994 | 184 / 184 | [四步换向与李括号](https://books.jcsun.cc/checks/bracket.html) |
| Modern Robotics · 第一版更新预印本 | 278 / 278 | [四杆机构装配分支](https://books.jcsun.cc/checks/four-bar.html) |
| Craig · 第三版 | 127 / 127 | [插销入孔与约束切换](https://books.jcsun.cc/checks/peg.html) |

《现代机器人学》补入 54 个小节，《机器人学导论》补入 18 个小节，章内和搜索结果可直接查阅本站补讲。同步更新四书笔记与 Skill。五节双 S 路线仍待真实试读，三种语言算例未作运行验证。

## 01　自动机械与机器人轨迹规划

Luigi Biagiotti 与 Claudio Melchiorri 著，*Trajectory Planning for Automatic Machines and Robots*，Springer，2008。[出版信息](https://doi.org/10.1007/978-3-540-85629-0)

- [在线教材](https://books.jcsun.cc/books/trajectory-planning/#route) 覆盖 9 章和 4 个附录，按原书 148 个编号小节编排。69 个知识点有逐项推导、参数图、算例与解答，其余 79 节收在各章导读。
- [五次多项式](https://books.jcsun.cc/books/trajectory-planning/#2.1.5) · [双 S 仿真](https://books.jcsun.cc/books/trajectory-planning/#3.4/6) · [输入整形](https://books.jcsun.cc/books/trajectory-planning/#7.4.2) · [知识图谱](https://books.jcsun.cc/books/trajectory-planning/atlas.html)
- [教材源码](books/trajectory-planning/chapters/) · [小节与证据页](books/trajectory-planning/references.json) · [代码包](books/trajectory-planning/codes.zip)。三个专题演示完整算法，其余示例复算各节参数图的标量关系。网页检索基于整理后的教材段落。
- [90 篇 Obsidian 笔记](notes/trajectory-planning/) 可[打包下载](books/trajectory-planning/notes.zip)，在 Obsidian 打开解压的文件夹。
- [Anki 牌组](books/trajectory-planning/cards.apkg) 与 [TSV](books/trajectory-planning/cards.tsv) 含相同的 69 张卡，任选一种导入。
- [Codex Skill](skills/plan-robot-trajectories/SKILL.md) 可[独立下载](books/trajectory-planning/skill.zip)，把解压出的 plan-robot-trajectories 目录放到 Codex 的 skills 文件夹，在新会话中使用 `$plan-robot-trajectories`。

试算对称静止起停双 S 曲线，在仓库根目录执行下列命令。

```sh
python skills/plan-robot-trajectories/scripts/profile.py 0 100 200 500 5000 --kind s
```

仓库不含原书 PDF 或其全文数据。学习台支持选择自己的 PDF 在当前页面跳转，页码以 513 页版本为准。试算只用于运动学复核，具体应用还需要验证驱动及结构约束。

## 维护书架

新增书籍、补充概念卡、勘误或换版时，请按 [工程书架维护工作流](WORKFLOW.md) 确定受影响的文件。文档包含目录和数据字段说明、发布前检查清单、飞书备份步骤及可复制的维护指令。

## 分批入库

[《鲁棒控制精要》](https://books.jcsun.cc/books/robust-control/#route)按 18 章 132 个目录项学习。可从[误差回路](https://books.jcsun.cc/books/robust-control/#8.2/demo)进入，再比较[结构缩放](https://books.jcsun.cc/books/robust-control/#10.2/demo)和[有限数据验证](https://books.jcsun.cc/books/robust-control/#18.1/demo)。36 幅参数图，18 组三语言示例。

[《系统与控制理论中的线性矩阵不等式》](https://books.jcsun.cc/books/lmi-control/#route)按 10 章 56 个目录项学习。可沿[共同衰减率](https://books.jcsun.cc/books/lmi-control/#1.1/demo)、[反馈恢复](https://books.jcsun.cc/books/lmi-control/#7/code)、[输入限幅](https://books.jcsun.cc/books/lmi-control/#7.2/demo)复核同一设计。25 幅参数图，10 组三语言示例。两书逐节配自检、章测和增补闪卡，起页按分页文本核对，原式页图仅抽查，教学示例未执行。

以下 8 本共用同一阅读器。《现代机器人学》和《机器人操作的数学导论》提供逐节精读，Craig《机器人学导论》已覆盖全目录，Siciliano 一书已覆盖 12 章和五个附录，《鲁棒控制精要》和《系统与控制理论中的线性矩阵不等式》已覆盖全目录，另两本提供导读和单个精读专题。表中闪卡数包含原牌组和各章独立增补牌组。

[上游分类与文件清单](sources/README.md) · [检索全部来源](https://books.jcsun.cc/sources/)

| 学习台 | 笔记 | 技能 | 闪卡 | 实操 |
|---|---|---|---:|---:|
| [机器人操作的数学导论](https://books.jcsun.cc/books/robotic-manipulation/) | [章节与概念](notes/robotic-manipulation/) | [analyze-dexterous-manipulation](skills/analyze-dexterous-manipulation/SKILL.md) | 211 | 3 |
| [现代机器人学](https://books.jcsun.cc/books/modern-robotics/) | [章节与概念](notes/modern-robotics/) | [solve-modern-robotics](skills/solve-modern-robotics/SKILL.md) | 291 | 3 |
| [机器人学导论](https://books.jcsun.cc/books/craig-robotics/) | [章节与概念](notes/craig-robotics/) | [check-manipulator-design](skills/check-manipulator-design/SKILL.md) | 152 | 3 |
| [机器人学：建模、规划与控制](https://books.jcsun.cc/books/robotics-modelling/) | [章节与概念](notes/robotics-modelling/) | [design-robot-control](skills/design-robot-control/SKILL.md) | 285 | 3 |
| [鲁棒控制精要](https://books.jcsun.cc/books/robust-control/) | [章节与概念](notes/robust-control/) | [review-robust-control](skills/review-robust-control/SKILL.md) | 155 | 3 |
| [系统与控制理论中的线性矩阵不等式](https://books.jcsun.cc/books/lmi-control/) | [章节与概念](notes/lmi-control/) | [formulate-control-lmis](skills/formulate-control-lmis/SKILL.md) | 74 | 3 |
| [应用非线性控制](https://books.jcsun.cc/books/applied-nonlinear-control/) | [章节与概念](notes/applied-nonlinear-control/) | [analyze-nonlinear-feedback](skills/analyze-nonlinear-feedback/SKILL.md) | 19 | 3 |
| [时滞系统导论](https://books.jcsun.cc/books/time-delay-systems/) | [章节与概念](notes/time-delay-systems/) | [analyze-time-delay-systems](skills/analyze-time-delay-systems/SKILL.md) | 18 | 3 |
