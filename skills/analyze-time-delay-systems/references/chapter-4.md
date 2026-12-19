# 第4节 性能分析

## §4.1 指数衰减

验证衰减率时为何滞后项会放大？

若 y=e^(αt)x，常时滞系统的滞后矩阵变为 e^(αh)A₁，当前矩阵则加 αI。

复核　只移动当前矩阵的特征值会漏掉指数因子。

§4.1 · Exponential and ISS · 书页 135 · PDF 152

## §4.3 能量增益

有初始历史时怎样读 L₂ 界？

从储能耗散不等式积分得到输出能量不超过 γ² 倍输入能量加初始历史储能。

复核　输入为零但过去非零也能产生输出，零历史增益不可直接套用。

§4.3 · L2-Gain Analysis of TDSs · 书页 147 · PDF 164

## 定位表

| 节 | 主题 | 书页 | PDF |
|---|---|---|---|
| 4 | Performance Analysis of TDSs | 135 | 152 |
| 4.1 | Exponential and ISS | 135 | 152 |
| 4.1.1 | Exponential Stability: The Lyapunov–Krasovskii Approach | 136 | 153 |
| 4.1.2 | Halanay's Inequality and the Exponential Stability | 138 | 155 |
| 4.1.3 | Input-to-State Stability | 141 | 158 |
| 4.2 | Passivity and Positive Realness | 144 | 161 |
| 4.2.1 | Passivity Analysis of LTV TDSs | 144 | 161 |
| 4.2.2 | Passivity and Positive Realness of LTI TDSs | 145 | 162 |
| 4.3 | L2-Gain Analysis of TDSs | 147 | 164 |
| 4.3.1 | H∞ -Norm of LTI Systems | 148 | 165 |
| 4.3.2 | Lyapunov-Based L2-Gain Analysis | 150 | 167 |
| 4.4 | The Input–Output Approach: Stability and L2-Gain Analysis | 152 | 169 |
| 4.4.1 | The Small-Gain Theorem and Simple StabilityConditions | 152 | 169 |
| 4.4.2 | Stability of Systems with Non-small Delays | 158 | 175 |
| 4.4.3 | L2-Gain Analysis of Linear TDSs with Norm-Bounded Uncertainties | 164 | 181 |
| 4.4.4 | Relation Between Input–Output and Exponential Stability | 166 | 183 |
| 4.5 | Systems with Infinite Delays: Stability and L2-Gain Analysis | 167 | 184 |
| 4.5.1 | Preliminaries and Problem Formulation | 168 | 185 |
| 4.5.1.1 | Applications with Gamma-Distributed Delays | 169 | 186 |
| 4.5.1.2 | Problem Formulation and Useful Inequalities | 170 | 187 |
| 4.5.2 | Integrable Kernels: Exponential Stability and L2-Gain Analysis | 172 | 189 |
| 4.5.3 | Gamma-Distributed Delay with a Gap: Exponential Stability | 177 | 194 |
| 4.5.3.1 | Gamma-Distributed Delay with a Gap and N=1 | 177 | 194 |
| 4.5.3.2 | Gamma-Distributed Delay with a Gap and N≥2 | 180 | 197 |
| 4.5.4 | Examples: Traffic Flow Models on the Ring | 184 | 201 |
| 4.6 | Exponential Stability of Singularly Perturbed TDSs | 185 | 202 |
| 4.7 | Exponential Stability of Diffusion Time-Delay PDEs | 191 | 208 |
| 4.7.1 | Diffusion PDE Under Study and Preliminaries | 191 | 208 |
| 4.7.2 | Delay-Independent Stability Conditions: Halanay's Inequality | 193 | 210 |
| 4.7.3 | Delay-Dependent Stability Conditions: Krasovskii Method Via the Descriptor Approach | 195 | 212 |
