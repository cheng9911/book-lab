# 第5节 内部稳定性

<!-- study:start -->
## 按问题精读

- [§5 闭环稳定要过的三关](readings/5.md)
- [§5.1 为什么必须反馈](readings/5.1.md)
- [§5.2 适定性与代数环](readings/5.2.md)
- [§5.3 内部稳定与危险消去](readings/5.3.md)
- [§5.4 稳定环上的互质分解](readings/5.4.md)
- [§5.5 跨文献核对反馈符号](readings/5.5.md)
- [§5.6 练习串讲 · 逐个断点注入扰动](readings/5.6.md)
<!-- study:end -->

## §5.2 适定性

负反馈中直接通道会引发什么？

若对象和控制器均有直接项，瞬时输入输出存在代数环。按负反馈约定检查 I+DₚDₖ 的可逆性。

复核　可逆只说明代数关系能解，还要单独检验动态稳定。

§5.2 · Well-Posedness of Feedback Loop · 书页 66 · PDF 80

## §5.3 内部稳定

只看参考到输出的 T 会漏什么？

在各接口注入独立扰动，检查通往内部信号的闭环映射，并排除不稳定的隐含约消。

复核　SISO 中至少对照 S、T、PS、KS，在有冗余实现时另查状态极点。

§5.3 · Internal Stability · 书页 68 · PDF 82

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 5 | Internal Stability | 65 | 79 |
| 5.1 | Feedback Structure | 65 | 79 |
| 5.2 | Well-Posedness of Feedback Loop | 66 | 80 |
| 5.3 | Internal Stability | 68 | 82 |
| 5.4 | Coprime Factorization over RH∞ | 71 | 85 |
| 5.5 | Notes and References | 77 | 91 |
| 5.6 | Problems | 77 | 91 |
