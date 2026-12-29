# 第12节 编程语言与系统

<!-- study:start -->
## 按问题精读

- [§12 机器人程序怎样描述工作单元](readings/12.md)
- [§12.1 操作界面背后有哪些信息](readings/12.1.md)
- [§12.2 三个编程层次](readings/12.2.md)
- [§12.3 并行装配与节拍](readings/12.3.md)
- [§12.4 一条移动命令需要什么能力](readings/12.4.md)
- [§12.5 为什么单独测试能过，连起来却失败](readings/12.5.md)
<!-- study:end -->

## §12.4 机器人语言

一条移动命令还隐含哪些状态？

工具、工件系、插补方式、速度、终点容差和外部信号共同决定执行结果。

复核　将同一目标分别用关节点到点与工具直线重放，检查扫掠区域。

§12.4 · Requirements Of A Robot Programming Language · 书页 344 · PDF 352

<!-- review:start -->
## 本站补讲与交互复算

### §12.2 示教、显式编程和任务级编程怎样区分？

同样是抓取螺栓，示教记录人选好的位置，显式程序规定抓取顺序、信号判断和失败分支，任务级描述则要求系统自行选择抓点和路径。区分时问一句，工件换了朝向，由谁决定下一次怎么抓？有循环指令的示教器仍可能依赖人逐点规划。

The Three Levels of Robot Programming · 起页 340 / PDF 348
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 12 | Robot programming languages and systems | 339 | 347 |
| 12.1 | Introduction | 339 | 347 |
| 12.2 | The Three Levels of Robot Programming | 340 | 348 |
| 12.3 | A Sample Application | 342 | 350 |
| 12.4 | Requirements Of A Robot Programming Language | 344 | 352 |
| 12.5 | Problems Peculiar To Robot Programming Languages | 347 | 355 |
