# 第13节 离线编程

<!-- study:start -->
## 按问题精读

- [§13 从虚拟工作站到实际程序](readings/13.md)
- [§13.1 哪些工作可以提前做](readings/13.1.md)
- [§13.2 让模拟器复现控制器的选择](readings/13.2.md)
- [§13.3 Pilot 怎样模拟不确定的零件](readings/13.3.md)
- [§13.4 先找可行布局，再优化路径](readings/13.4.md)
<!-- study:end -->

## §13.2 离线编程

仿真通过后为什么还会整体偏移？

离线模型与现场工装、基座和工具间的注册误差会传入所有目标。

复核　比较多组姿态的误差方向，区分固定工装偏移和随腕转动的工具偏移。

§13.2 · Central Issues In Olp Systems · 书页 355 · PDF 363

<!-- review:start -->
## 本站补讲与交互复算

### §13.3 夹爪松开后，仿真器如何知道零件该往哪走？

若程序另写一句让零件移动到料盘，画面正确也检验不了释放动作。Pilot 案例提出的目标是让仿真环境根据抓持状态、重力和接触关系推演结果。试着移走料盘，若零件仍停在原高度，先查绑定关系和脚本中预设的落点。这里检验的是模型假设。

The 'Pilot' Simulator · 起页 360 / PDF 368
<!-- review:end -->

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 13 | Off-line programming systems | 353 | 361 |
| 13.1 | Introduction | 353 | 361 |
| 13.2 | Central Issues In Olp Systems | 355 | 363 |
| 13.3 | The 'Pilot' Simulator | 360 | 368 |
| 13.4 | Automating Subtasks In Olp Systems | 367 | 375 |
