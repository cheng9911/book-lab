# 第7节 滑模控制

## §7.1 滑模面

怎样让二阶误差在滑模面上衰减？

取 s=ė+λe，λ>0。在 s=0 上误差按 ė=−λe 衰减。到达过程另用 s ṡ≤−η绝对值(s) 验证。

复核　到达时间界为初始绝对值(s₀)除以 η。先检查是否有足够的控制余量。

§7.1 · Sliding Surfaces · 书页 277 · PDF 293

## §7.2 边界层

把符号函数换成饱和函数有什么代价？

在厚度 φ 内平滑切换能缓解高频动作，但通常把精确滑动改成邻域保持。

复核　若最终绝对值(s)≤φ，则一阶滤波误差最终上界为 φ/λ。也要检查采样误差。

§7.2 · Continuous Approximations of Switching Control Laws · 书页 290 · PDF 306

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 7 | Sliding Control | 276 | 292 |
| 7.1 | Sliding Surfaces | 277 | 293 |
| 7.2 | Continuous Approximations of Switching Control Laws | 290 | 306 |
