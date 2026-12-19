# 工程书架 · Book Lab

[打开书架](https://books.jcsun.cc/) · [轨迹规划学习台](https://books.jcsun.cc/books/trajectory-planning/) · [新增书籍与更新数据的工作流](WORKFLOW.md)

每本书有独立的学习台、笔记和配套资源。所有交互在浏览器本地运行，复习记录按书分开保存。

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

以下 8 本为导读版，尚未按新版教材标准逐章重写。

[上游分类与文件清单](sources/README.md) · [检索全部来源](https://books.jcsun.cc/sources/)

| 学习台 | 笔记 | 技能 | 闪卡 | 实操 |
|---|---|---|---:|---:|
| [机器人操作的数学导论](https://books.jcsun.cc/books/robotic-manipulation/) | [章节与概念](notes/robotic-manipulation/) | [analyze-dexterous-manipulation](skills/analyze-dexterous-manipulation/SKILL.md) | 27 | 3 |
| [现代机器人学](https://books.jcsun.cc/books/modern-robotics/) | [章节与概念](notes/modern-robotics/) | [solve-modern-robotics](skills/solve-modern-robotics/SKILL.md) | 27 | 3 |
| [机器人学导论](https://books.jcsun.cc/books/craig-robotics/) | [章节与概念](notes/craig-robotics/) | [check-manipulator-design](skills/check-manipulator-design/SKILL.md) | 25 | 3 |
| [机器人学：建模、规划与控制](https://books.jcsun.cc/books/robotics-modelling/) | [章节与概念](notes/robotics-modelling/) | [design-robot-control](skills/design-robot-control/SKILL.md) | 29 | 3 |
| [鲁棒控制精要](https://books.jcsun.cc/books/robust-control/) | [章节与概念](notes/robust-control/) | [review-robust-control](skills/review-robust-control/SKILL.md) | 23 | 3 |
| [系统与控制理论中的线性矩阵不等式](https://books.jcsun.cc/books/lmi-control/) | [章节与概念](notes/lmi-control/) | [formulate-control-lmis](skills/formulate-control-lmis/SKILL.md) | 18 | 3 |
| [应用非线性控制](https://books.jcsun.cc/books/applied-nonlinear-control/) | [章节与概念](notes/applied-nonlinear-control/) | [analyze-nonlinear-feedback](skills/analyze-nonlinear-feedback/SKILL.md) | 19 | 3 |
| [时滞系统导论](https://books.jcsun.cc/books/time-delay-systems/) | [章节与概念](notes/time-delay-systems/) | [analyze-time-delay-systems](skills/analyze-time-delay-systems/SKILL.md) | 18 | 3 |
