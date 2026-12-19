# 第6节 反馈线性化

## §6.1 动态抵消

如何把 ẋ=f(x)+b(x)u 变成积分器？

若 b 已知且在工作域内非零，选 u=(v−f)/b 得 ẋ=v。

复核　检查 b 的下界与执行器限幅。b 趋零时可能需要不可实现的输入。

§6.1 · Intuitive Concepts · 书页 208 · PDF 224

## §6.4 零动态

输出已完全线性化，为何内部还会发散？

对输出求导到输入首次出现得到相对阶。若小于状态维数，剩余内部状态仍有自己的动态。

复核　令输出及其低阶导数恒零，求保持零输出所需输入，再分析内部系统。

§6.4 · Input-Output Linearization of SISO Systems · 书页 246 · PDF 262

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 6 | Feedback Linearization | 207 | 223 |
| 6.1 | Intuitive Concepts | 208 | 224 |
| 6.4 | Input-Output Linearization of SISO Systems | 246 | 262 |
