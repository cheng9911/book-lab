# 第5节 执行器与传感器

<!-- study:start -->
## 按问题精读

- [§5 从工艺力到驱动链](readings/5.md)
- [§5.1 减速比与惯量折算](readings/5.1.md)
- [§5.1.1 传动与间隙](readings/5.1.1.md)
- [§5.1.2 伺服电机的工作点](readings/5.1.2.md)
- [§5.1.3 功率放大与调制](readings/5.1.3.md)
- [§5.1.4 电源与再生能量](readings/5.1.4.md)
- [§5.2 驱动系统的动态环节](readings/5.2.md)
- [§5.2.1 电驱动机电耦合](readings/5.2.1.md)
- [§5.2.2 液压驱动](readings/5.2.2.md)
- [§5.2.3 传动对动态的影响](readings/5.2.3.md)
- [§5.2.4 位置伺服与内环](readings/5.2.4.md)
- [§5.3 内部传感与可观测量](readings/5.3.md)
- [§5.3.1 位置编码](readings/5.3.1.md)
- [§5.3.2 速度测量](readings/5.3.2.md)
- [§5.4 外部感知与时刻](readings/5.4.md)
- [§5.4.1 六维力传感](readings/5.4.1.md)
- [§5.4.2 距离与往返时间](readings/5.4.2.md)
- [§5.4.3 相机的空间分辨率](readings/5.4.3.md)
<!-- study:end -->

## §5.1 惯量折算

减速比增大是否总能改善加速性能？

设 n=电机速率/关节速率。由动能相等，电机惯量折到关节侧增至 n²Jm，负载折到电机侧为 JL/n²。

复核　同时核查最高转速、输出力矩与效率。两侧惯量不能直接相加。

§5.1 · Joint Actuating System · 书页 191 · PDF 210

## §5.3 编码器测速

低速差分为何像脉冲？

每个计数对应有限角增量。采样窗内可能连续没有计数，再突然多出一个。

复核　计算一计数除以采样周期得到等效速度台阶。扩大窗口会增加延迟。

§5.3 · Proprioceptive Sensors · 书页 209 · PDF 228

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 5 | Actuators and Sensors | 191 | 210 |
| 5.1 | Joint Actuating System | 191 | 210 |
| 5.1.1 | Transmissions | 192 | 211 |
| 5.1.2 | Servomotors | 193 | 212 |
| 5.1.3 | Power Amplifiers | 197 | 216 |
| 5.1.4 | Power Supply | 198 | 217 |
| 5.2 | Drives | 198 | 217 |
| 5.2.1 | Electric Drives | 198 | 217 |
| 5.2.2 | Hydraulic Drives | 202 | 221 |
| 5.2.3 | Transmission Effects | 204 | 223 |
| 5.2.4 | Position Control | 206 | 225 |
| 5.3 | Proprioceptive Sensors | 209 | 228 |
| 5.3.1 | Position Transducers | 210 | 229 |
| 5.3.2 | Velocity Transducers | 214 | 233 |
| 5.4 | Exteroceptive Sensors | 215 | 234 |
| 5.4.1 | Force Sensors | 215 | 234 |
| 5.4.2 | Range Sensors | 219 | 238 |
| 5.4.3 | Vision Sensors | 225 | 244 |
