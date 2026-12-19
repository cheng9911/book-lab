# 工程书架 · Book Lab

[打开书架](https://cheng9911.github.io/book-lab/) · [轨迹规划学习台](https://cheng9911.github.io/book-lab/books/trajectory-planning/)

每本书有独立的学习台、笔记和配套资源。所有交互在浏览器本地运行，复习记录按书分开保存。

## 01　自动机械与机器人轨迹规划

Luigi Biagiotti 与 Claudio Melchiorri 著，*Trajectory Planning for Automatic Machines and Robots*，Springer，2008。[出版信息](https://doi.org/10.1007/978-3-540-85629-0)

- [学习台源码](books/trajectory-planning/) 含知识图谱、概念及小节检索、7 份实操手册、运动试算和闪卡。
- [90 篇 Obsidian 笔记](notes/trajectory-planning/) 可[打包下载](books/trajectory-planning/notes.zip)，在 Obsidian 打开解压的文件夹。
- [Anki 牌组](books/trajectory-planning/cards.apkg) 与 [TSV](books/trajectory-planning/cards.tsv) 含相同的 69 张卡，任选一种导入。
- [Codex Skill](skills/plan-robot-trajectories/SKILL.md) 可[独立下载](books/trajectory-planning/skill.zip)，把解压出的 plan-robot-trajectories 目录放到 Codex 的 skills 文件夹，在新会话中使用 `$plan-robot-trajectories`。

试算对称静止起停双 S 曲线，在仓库根目录执行下列命令。

```sh
python skills/plan-robot-trajectories/scripts/profile.py 0 100 200 500 5000 --kind s
```

仓库不含原书 PDF 或其全文数据。学习台支持选择自己的 PDF 在当前页面跳转，页码以 513 页版本为准。试算只用于运动学复核，具体应用还需要验证驱动及结构约束。

## 添加一本书

1. 新增 `books/<slug>/index.html` 和该书的数据与资源。用相对链接返回书架，为 localStorage 选择唯一键。
2. 在 `catalog.js` 增加条目，书名、作者和主题可用于搜索。shortcuts 指向书内锚点，resources 指向本书文件。
3. 笔记和技能分别放在 `notes/<slug>/`、`skills/<skill-name>/`。公开前检查压缩包、路径和数据范围。
4. 在根目录用 `python -m http.server 8080 --bind 127.0.0.1` 本地预览。推送到 main 后由 GitHub Pages 发布根目录。

