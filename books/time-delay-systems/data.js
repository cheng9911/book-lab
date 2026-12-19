const bookData = {
 "meta": {
  "title": "时滞系统导论",
  "original": "Introduction to Time-Delay Systems: Analysis and Control",
  "authors": "Emilia Fridman",
  "year": "2014",
  "slug": "time-delay-systems",
  "summary": "从初始历史和特征根出发，选择时滞相关或无关的稳定性条件，分析采样、丢包、输入饱和对闭环的影响。",
  "skill": "analyze-time-delay-systems",
  "pub": "Springer · 2014 · DOI 10.1007/978-3-319-09393-2",
  "pages": 378,
  "field": "复杂动态系统 · 时滞系统"
 },
 "ch": {
  "1": {
   "id": "1",
   "t": "历史状态与解",
   "b": 1,
   "e": 22,
   "q": "相同的 50 ms 为什么可能给出不同闭环？",
   "a": "传感滞后作用于测量历史，执行滞后作用于过去控制输入。两者穿过非线性、时变或采样环节时通常不能任意移动。 对 ẋ(t)=Ax(t)+A₁x(t−h)，第一段右端已使用负时间数据。必须给出区间 [−h,0] 上的初始历史。 系统可能为中立型，需要分析差分算子及历史的相容条件。普通滞后型的稳定结论不能直接移植。",
   "r": "时滞位置 → 历史函数 → 滞后型与中立型",
   "x": "逐项标明导数阶次。检查差分部分在高频下是否仍稳定。",
   "c": [
    "1.1",
    "1.2",
    "1.3"
   ],
   "g": 0,
   "toc": {
    "1": [
     "Introduction",
     1,
     20
    ],
    "1.1": [
     "Models with Time-Delay",
     1,
     20
    ],
    "1.1.1": [
     "Showering Person",
     1,
     20
    ],
    "1.1.2": [
     "Sampled-Data Control and NCSs",
     3,
     22
    ],
    "1.1.3": [
     "Congestion Control in Communication Networks",
     5,
     24
    ],
    "1.1.4": [
     "Drilling System Model",
     6,
     25
    ],
    "1.1.5": [
     "Long Line with Tunnel Diode and Models of Lasers",
     9,
     28
    ],
    "1.1.6": [
     "Vehicular Traffic Flows",
     10,
     29
    ],
    "1.1.7": [
     "Neural Networks, Population Dynamics, and Epidemic Models",
     11,
     30
    ],
    "1.2": [
     "Solution Concept, the Step Method and the State of TDS",
     13,
     32
    ],
    "1.2.1": [
     "Classification of TDSs and the Step Method for Retarded Differential Equations (RDEs)",
     14,
     33
    ],
    "1.2.2": [
     "The Step Method for Neutral Type Differential Equations (NDEs)",
     16,
     35
    ],
    "1.3": [
     "General Functional-Differential Equations",
     17,
     36
    ],
    "1.3.1": [
     "Initial Value (Cauchy) Problem for General RDEs",
     17,
     36
    ],
    "1.3.2": [
     "Initial Value Problem for NDEs",
     19,
     38
    ],
    "1.4": [
     "TDSs and Infinite-Dimensional Systems",
     20,
     39
    ],
    "1.4.1": [
     "TDSs and PDE",
     20,
     39
    ],
    "1.4.2": [
     "TDSs and Abstract Systems in Hilbert or Banach Spaces",
     20,
     39
    ],
    "1.5": [
     "A Historical Note",
     22,
     41
    ]
   }
  },
  "2": {
   "id": "2",
   "t": "线性时滞系统",
   "b": 23,
   "e": 49,
   "q": "线性定常时滞为什么会出现无限多个根？",
   "a": "代入指数解后有 det(sI−A−A₁e^(−sh))=0。指数使特征式一般不再是有限次多项式。 取 a>0，令 s=jω。实部给 cos(ωh)=0，虚部给 ω=a sin(ωh)。首次正频交点为 ω=a、h=π/(2a)。",
   "r": "特征方程 → 临界时滞",
   "x": "由零时滞稳定再查穿越方向。临界点已有纯虚根，不能算渐近稳定。",
   "c": [
    "2.2",
    "2.3"
   ],
   "g": 0,
   "toc": {
    "2": [
     "Linear TDSs",
     23,
     42
    ],
    "2.1": [
     "Linear TDSs: Fundamental Matrix and Solution",
     23,
     42
    ],
    "2.1.1": [
     "LTI TDSs: The Variation-of-Constants Formula",
     23,
     42
    ],
    "2.1.2": [
     "General LTI RDE and the Variation-of-Constants Formula",
     25,
     44
    ],
    "2.1.3": [
     "Adjoint Equation and the Variation-of-Constants Formula for LTV RDE",
     26,
     45
    ],
    "2.2": [
     "LTI TDSs: Characteristic Equation and Transfer Function",
     29,
     48
    ],
    "2.2.1": [
     "A Simple RDE and Its Characteristic Roots",
     29,
     48
    ],
    "2.2.2": [
     "A General LTI RDE and Its Characteristic Roots",
     29,
     48
    ],
    "2.2.3": [
     "A Simple Neutral Differential Equation",
     31,
     50
    ],
    "2.2.4": [
     "LTI NDE: Characteristic Roots and ExponentialStability",
     32,
     51
    ],
    "2.2.5": [
     "On Robustness of Stability of NDE with Respect to Small Delays",
     33,
     52
    ],
    "2.2.6": [
     "NDE with Strongly Stable Difference Operators",
     35,
     54
    ],
    "2.2.7": [
     "Transfer Function Matrix of a TDS",
     36,
     55
    ],
    "2.3": [
     "Effects of the Delay on Stability: A Frequency Domain Analysis",
     36,
     55
    ],
    "2.3.1": [
     "Destabilizing and Stabilizing Effects of the Delay",
     36,
     55
    ],
    "2.3.2": [
     "Direct Method for Stability of Single DelayCharacteristic Equation",
     37,
     56
    ],
    "2.4": [
     "On Controllability and Observability of TDSs",
     43,
     62
    ],
    "2.4.1": [
     "Controllability",
     43,
     62
    ],
    "2.4.2": [
     "Observability",
     46,
     65
    ],
    "2.4.3": [
     "Stabilizability and Detectability",
     48,
     67
    ]
   }
  },
  "3": {
   "id": "3",
   "t": "稳定性判据",
   "b": 51,
   "e": 133,
   "q": "为什么 Lyapunov 函数常改成泛函？",
   "a": "当前状态相同的两条轨迹可能有不同的未来。泛函可以同时衡量当前值与过去区间。 取 V=xᵀPx 加历史二次积分。固定 h 时导数矩阵的块为 AᵀP+PA+Q、PA₁、A₁ᵀP 和 −Q。若 P,Q 正定且整体负定，则得到与 h 数值无关的充分条件。 用 x(t)−x(t−h) 等于区间内导数积分，把时滞长度引入估计，借助积分不等式构造可检验条件。 ∫[t−h(t),t] f(s)ds 求导得 f(t)−(1−ḣ(t))f(t−h(t))。 只保留端点差时可能损失区间形状信息。Wirtinger 型估计能用额外积分量收紧某些二次积分界。",
   "r": "历史能量 → 无关时滞的条件 → 时滞相关条件 → 变化率 → 积分松弛",
   "x": "同时记录允许时滞、矩阵规模和求解精度。更多变量不保证更有效。",
   "c": [
    "3.1",
    "3.3",
    "3.6",
    "3.7",
    "3.10"
   ],
   "g": 1,
   "toc": {
    "3": [
     "Lyapunov-Based Stability Analysis",
     51,
     69
    ],
    "3.1": [
     "General TDS and the Direct Lyapunov Method",
     51,
     69
    ],
    "3.1.1": [
     "The Stability Notions and Preliminaries",
     52,
     70
    ],
    "3.1.2": [
     "Lyapunov–Krasovskii Approach: RDE",
     53,
     71
    ],
    "3.1.3": [
     "Lyapunov–Razumikhin Approach: RDE",
     55,
     73
    ],
    "3.1.4": [
     "Lyapunov–Krasovskii Approach: NDE",
     57,
     75
    ],
    "3.2": [
     "A Linear Matrix Inequality Approach to Stability",
     59,
     77
    ],
    "3.2.1": [
     "Stability of Linear Uncertain Systemsand Simple LMIs",
     59,
     77
    ],
    "3.2.2": [
     "Standard LMI Problems",
     61,
     79
    ],
    "3.2.3": [
     "Schur Complement Lemma and S-Procedure",
     62,
     80
    ],
    "3.3": [
     "Delay-Independent Conditions for Linear TDSs",
     63,
     81
    ],
    "3.3.1": [
     "LMIs Via the Krasovskii Approach: RDE",
     63,
     81
    ],
    "3.3.2": [
     "LMIs Via the Razumikhin Approach: RDE",
     64,
     82
    ],
    "3.3.3": [
     "Robust Stability of Linear RDE with Polytopic Type or Norm-Bounded Uncertainties",
     67,
     85
    ],
    "3.3.4": [
     "LMIs Via the Krasovskii Approach: NDE",
     69,
     87
    ],
    "3.4": [
     "Lyapunov–Krasovskii Method for Linear Descriptor TDSs",
     70,
     88
    ],
    "3.4.1": [
     "Preliminaries on Descriptor Systems",
     71,
     89
    ],
    "3.4.2": [
     "Descriptor Systems with Discrete Delays",
     73,
     91
    ],
    "3.4.3": [
     "The Direct Lyapunov–Krasovskii Methodfor Descriptor Delay Systems",
     74,
     92
    ],
    "3.4.4": [
     "LMIs for the Delay-Independent Stability",
     76,
     94
    ],
    "3.4.5": [
     "LMI for the Strong Stability of the Difference Operator",
     77,
     95
    ],
    "3.5": [
     "Delay-Dependent Criteria: Preliminaries",
     79,
     97
    ],
    "3.5.1": [
     "Model Transformations and the Descriptor Method",
     80,
     98
    ],
    "3.5.2": [
     "The Descriptor Method for Uncertain Systems",
     82,
     100
    ],
    "3.5.3": [
     "The Descriptor Method: Neutral Type Systems",
     83,
     101
    ],
    "3.5.4": [
     "Singularly Perturbed Systems and the Descriptor Method",
     84,
     102
    ],
    "3.5.5": [
     "Free-Weighting Matrices Technique and Integral Inequalities",
     86,
     104
    ],
    "3.6": [
     "Delay-Dependent Conditions: The Krasovskii Method",
     88,
     106
    ],
    "3.6.1": [
     "Simple Delay-Dependent Conditions",
     88,
     106
    ],
    "3.6.2": [
     "Improved Delay-Dependent Conditions",
     90,
     108
    ],
    "3.6.3": [
     "Further Improvement: A Reciprocally ConvexApproach",
     95,
     113
    ],
    "3.6.4": [
     "About the Reduced-Order LMI Conditions",
     99,
     117
    ],
    "3.7": [
     "Interval or Non-small Time-Varying Delay",
     101,
     119
    ],
    "3.8": [
     "Stability of Linear Systems with Distributed Delays",
     103,
     121
    ],
    "3.9": [
     "General Lyapunov Functionals for LTI Retarded Systems",
     108,
     126
    ],
    "3.9.1": [
     "Necessary Stability Conditions and General Lyapunov Functionals",
     109,
     127
    ],
    "3.9.2": [
     "About the Discretized Lyapunov Functional Method",
     114,
     132
    ],
    "3.9.3": [
     "Simple, Augmented, and General Lyapunov Functionals",
     115,
     133
    ],
    "3.10": [
     "Wirtinger's Inequality, Its Extensions, and Augmented Lyapunov Functionals",
     118,
     136
    ],
    "3.10.1": [
     "Wirtinger-Based Integral Inequalities",
     119,
     137
    ],
    "3.10.2": [
     "Stability of Linear Systems with Constant Delays Via Augmented Lyapunov Functionals",
     121,
     139
    ],
    "3.11": [
     "About the Stability Analysis of Nonlinear TDSs",
     125,
     143
    ],
    "3.11.1": [
     "Stability in the First Approximation",
     125,
     143
    ],
    "3.12": [
     "Notes",
     133,
     151
    ]
   }
  },
  "4": {
   "id": "4",
   "t": "性能分析",
   "b": 135,
   "e": 198,
   "q": "验证衰减率时为何滞后项会放大？",
   "a": "若 y=e^(αt)x，常时滞系统的滞后矩阵变为 e^(αh)A₁，当前矩阵则加 αI。 从储能耗散不等式积分得到输出能量不超过 γ² 倍输入能量加初始历史储能。",
   "r": "指数衰减 → 能量增益",
   "x": "输入为零但过去非零也能产生输出，零历史增益不可直接套用。",
   "c": [
    "4.1",
    "4.3"
   ],
   "g": 1,
   "toc": {
    "4": [
     "Performance Analysis of TDSs",
     135,
     152
    ],
    "4.1": [
     "Exponential and ISS",
     135,
     152
    ],
    "4.1.1": [
     "Exponential Stability: The Lyapunov–Krasovskii Approach",
     136,
     153
    ],
    "4.1.2": [
     "Halanay's Inequality and the Exponential Stability",
     138,
     155
    ],
    "4.1.3": [
     "Input-to-State Stability",
     141,
     158
    ],
    "4.2": [
     "Passivity and Positive Realness",
     144,
     161
    ],
    "4.2.1": [
     "Passivity Analysis of LTV TDSs",
     144,
     161
    ],
    "4.2.2": [
     "Passivity and Positive Realness of LTI TDSs",
     145,
     162
    ],
    "4.3": [
     "L2-Gain Analysis of TDSs",
     147,
     164
    ],
    "4.3.1": [
     "H∞ -Norm of LTI Systems",
     148,
     165
    ],
    "4.3.2": [
     "Lyapunov-Based L2-Gain Analysis",
     150,
     167
    ],
    "4.4": [
     "The Input–Output Approach: Stability and L2-Gain Analysis",
     152,
     169
    ],
    "4.4.1": [
     "The Small-Gain Theorem and Simple StabilityConditions",
     152,
     169
    ],
    "4.4.2": [
     "Stability of Systems with Non-small Delays",
     158,
     175
    ],
    "4.4.3": [
     "L2-Gain Analysis of Linear TDSs with Norm-Bounded Uncertainties",
     164,
     181
    ],
    "4.4.4": [
     "Relation Between Input–Output and Exponential Stability",
     166,
     183
    ],
    "4.5": [
     "Systems with Infinite Delays: Stability and L2-Gain Analysis",
     167,
     184
    ],
    "4.5.1": [
     "Preliminaries and Problem Formulation",
     168,
     185
    ],
    "4.5.1.1": [
     "Applications with Gamma-Distributed Delays",
     169,
     186
    ],
    "4.5.1.2": [
     "Problem Formulation and Useful Inequalities",
     170,
     187
    ],
    "4.5.2": [
     "Integrable Kernels: Exponential Stability and L2-Gain Analysis",
     172,
     189
    ],
    "4.5.3": [
     "Gamma-Distributed Delay with a Gap: Exponential Stability",
     177,
     194
    ],
    "4.5.3.1": [
     "Gamma-Distributed Delay with a Gap and N=1",
     177,
     194
    ],
    "4.5.3.2": [
     "Gamma-Distributed Delay with a Gap and N≥2",
     180,
     197
    ],
    "4.5.4": [
     "Examples: Traffic Flow Models on the Ring",
     184,
     201
    ],
    "4.6": [
     "Exponential Stability of Singularly Perturbed TDSs",
     185,
     202
    ],
    "4.7": [
     "Exponential Stability of Diffusion Time-Delay PDEs",
     191,
     208
    ],
    "4.7.1": [
     "Diffusion PDE Under Study and Preliminaries",
     191,
     208
    ],
    "4.7.2": [
     "Delay-Independent Stability Conditions: Halanay's Inequality",
     193,
     210
    ],
    "4.7.3": [
     "Delay-Dependent Stability Conditions: Krasovskii Method Via the Descriptor Approach",
     195,
     212
    ]
   }
  },
  "5": {
   "id": "5",
   "t": "控制器设计",
   "b": 199,
   "e": 242,
   "q": "输入延迟 h 已知时如何预测 x(t+h)？",
   "a": "对 ẋ=Ax+Bu(t−h)，预测值为 e^(Ah)x(t) 加 ∫[t−h,t] e^(A(t−s))Bu(s)ds。积分只需要过去输入。 大信号区控制力无法按线性反馈无限增长。可找落在允许输入区域内的不变集，给出初始历史的可接受范围。",
   "r": "预测补偿 → 饱和与吸引域",
   "x": "既要检查当前状态，也要检查输入缓冲区中的历史命令。",
   "c": [
    "5.1",
    "5.4"
   ],
   "g": 0,
   "toc": {
    "5": [
     "Control Design for TDSs",
     199,
     216
    ],
    "5.1": [
     "The Predictor-Based Design and LQR",
     199,
     216
    ],
    "5.1.1": [
     "Predictor-Based Control: Constant Input Delay",
     199,
     216
    ],
    "5.1.2": [
     "The Predictor-Based Design and the ReductionApproach",
     200,
     217
    ],
    "5.1.3": [
     "Infinite Horizon LQR: Constant Input Delay",
     202,
     219
    ],
    "5.1.4": [
     "Infinite Horizon LQR: Constant State Delay",
     203,
     220
    ],
    "5.1.5": [
     "Extension to H∞ Control: Constant State Delay",
     207,
     224
    ],
    "5.2": [
     "LMI-Based Design: Time-Varying Delays",
     209,
     226
    ],
    "5.2.1": [
     "State-Feedback Control: An Uncertain Input Delay",
     209,
     226
    ],
    "5.2.2": [
     "H∞ Filtering: A Time-Varying Measurement Delay",
     212,
     229
    ],
    "5.3": [
     "H∞ Control Via Descriptor Discretized Lyapunov Functional Method",
     215,
     232
    ],
    "5.3.1": [
     "L2-Gain Analysis",
     216,
     233
    ],
    "5.3.2": [
     "H∞ Control",
     222,
     239
    ],
    "5.4": [
     "Control of TDSs Under Actuator Saturation",
     225,
     242
    ],
    "5.4.1": [
     "Delay-Dependent Methods and the First Delay Interval",
     227,
     244
    ],
    "5.4.2": [
     "Solution Bounds Via the Lyapunov–Krasovskii Method",
     227,
     244
    ],
    "5.4.3": [
     "Control Under Actuator Saturation: RegionalStabilization",
     232,
     249
    ],
    "5.4.4": [
     "Generalized Sector Condition",
     238,
     255
    ],
    "5.5": [
     "Notes",
     241,
     258
    ],
    "5.5.1": [
     "Stability and Control of Systems with State-Dependent Delay",
     241,
     258
    ]
   }
  },
  "6": {
   "id": "6",
   "t": "离散时滞",
   "b": 243,
   "e": 272,
   "q": "固定一步延迟如何变为普通离散系统？",
   "a": "xₖ₊₁=Axₖ+A₁xₖ₋₁ 时取增广状态 (xₖ,xₖ₋₁)，块矩阵为 [A,A₁;I,0]。",
   "r": "离散增广",
   "x": "检查谱半径小于 1。延迟切换时逐个矩阵稳定不保证任意切换稳定。",
   "c": [
    "6.1"
   ],
   "g": 0,
   "toc": {
    "6": [
     "Discrete-Time Delay Systems",
     243,
     260
    ],
    "6.1": [
     "Stability and Performance Analysis of Discrete-Time TDSs",
     243,
     260
    ],
    "6.1.1": [
     "Analysis of Discrete-Time Delay Systems Via Augmentation",
     244,
     261
    ],
    "6.1.2": [
     "Transfer Function of Discrete-Time TDS",
     245,
     262
    ],
    "6.1.3": [
     "LMI Stability Conditions: The Direct Lyapunov Method",
     246,
     263
    ],
    "6.1.3.1": [
     "Delay-Independent Conditions in the Case of Time-Varying Delays",
     246,
     263
    ],
    "6.1.3.2": [
     "The Lyapunov–Krasovskii Method and Delay-Dependent LMIs",
     247,
     264
    ],
    "6.1.4": [
     "l2-Gain Analysis Via the Krasovskii Approach",
     251,
     268
    ],
    "6.1.5": [
     "Exponential and Input-to-State Stability",
     252,
     269
    ],
    "6.1.5.1": [
     "The Discrete-Time Halanay Inequality",
     255,
     272
    ],
    "6.1.6": [
     "The Input–Output Approach to Stabilityof Discrete-Time TDSs",
     255,
     272
    ],
    "6.2": [
     "Control of Discrete-Time Delay Systems",
     259,
     276
    ],
    "6.2.1": [
     "Infinite Horizon LQR for LTI Discrete-Time Delay Systems",
     259,
     276
    ],
    "6.2.2": [
     "The Predictor-Based Design and the ReductionApproach",
     261,
     278
    ],
    "6.2.3": [
     "LMI-Based Design: Time-Varying Delays",
     263,
     280
    ],
    "6.3": [
     "Control of Discrete-Time Delay Systems with Input Saturation",
     266,
     283
    ],
    "6.3.1": [
     "Solution Bounds Via Delay-Dependent Lyapunov–Krasovskii Methods",
     266,
     283
    ],
    "6.3.2": [
     "State-Feedback Control with Input Saturation",
     270,
     287
    ],
    "6.4": [
     "Notes",
     272,
     289
    ]
   }
  },
  "7": {
   "id": "7",
   "t": "采样与网络控制",
   "b": 273,
   "e": 349,
   "q": "保持器怎样改写成时滞模型？",
   "a": "在 [tₖ,tₖ₊₁) 内，Kx(tₖ)=Kx(t−τ)，其中 τ=t−tₖ。延迟以斜率 1 增长并在采样时复位。 在执行器更新之间，数据年龄由当前时刻减去正在使用样本的生成时刻得到。它包含传输、等待和连续丢包导致的保持。 每次更新通常只刷新一部分通道，其余值继续保持。可按调度模式写出各通道误差与复位。",
   "r": "采样锯齿时滞 → 数据年龄 → 轮询调度",
   "x": "分别记录各通道最大年龄及一次完整轮询周期。",
   "c": [
    "7.1",
    "7.5",
    "7.6"
   ],
   "g": 2,
   "toc": {
    "7": [
     "Sampled-Data and NCSs: A Time-Delay Approach",
     273,
     290
    ],
    "7.1": [
     "Preliminaries on Sampled-Data Control",
     273,
     290
    ],
    "7.1.1": [
     "Discretization of LTI Sampled-Data Systems",
     274,
     291
    ],
    "7.1.2": [
     "Effects of Sampling on Stability",
     275,
     292
    ],
    "7.1.3": [
     "Three Main Approaches to Sampled-Data Control",
     278,
     295
    ],
    "7.2": [
     "Stability and L2-Gain Analysis of Sampled-Data Systems",
     279,
     296
    ],
    "7.2.1": [
     "Time-Dependent Lyapunov Functional Method",
     281,
     298
    ],
    "7.2.2": [
     "Simple Stability Conditions: Variable Sampling",
     282,
     299
    ],
    "7.2.3": [
     "An Improved Sampled-Data Analysis",
     286,
     303
    ],
    "7.3": [
     "Sampled-Data Control of Switched Affine Systems",
     292,
     309
    ],
    "7.3.1": [
     "Stabilization by Continuous State-Dependent Switching",
     292,
     309
    ],
    "7.3.2": [
     "Practical Stabilization by Sampled-Data Switching",
     294,
     311
    ],
    "7.4": [
     "Wirtinger's Inequality and Sampled-Data Control",
     299,
     316
    ],
    "7.4.1": [
     "Input–Output Approach to Stability Via Wirtinger's Inequality",
     301,
     318
    ],
    "7.4.2": [
     "Wirtinger-Based Lyapunov Functionals and LMIs: Variable Sampling and Constant Input/Output Delay",
     302,
     319
    ],
    "7.5": [
     "A Time-Delay Model of an NCS: Sampling, Packet Dropouts, and Communication Delays",
     309,
     326
    ],
    "7.6": [
     "NCSs Under Scheduling Protocols: Round Robin Protocol",
     314,
     331
    ],
    "7.6.1": [
     "NCSs Under RR Protocol and the Switched System Model",
     315,
     332
    ],
    "7.6.2": [
     "Stability and L2-Gain Analysis of NCSs: Variable ηk",
     320,
     337
    ],
    "7.6.3": [
     "Stability and L2-Gain Analysis of NCSs: Constant η",
     324,
     341
    ],
    "7.6.4": [
     "Examples",
     327,
     344
    ],
    "7.7": [
     "NCSs Under TOD Protocol",
     330,
     347
    ],
    "7.7.1": [
     "NCS Under TOD Protocol and the Hybrid Time-Delay Model",
     331,
     348
    ],
    "7.7.2": [
     "ISS Under TOD and Quantization",
     335,
     352
    ],
    "7.7.3": [
     "Examples",
     340,
     357
    ],
    "7.8": [
     "Discrete-Time NCSs",
     342,
     359
    ],
    "7.8.1": [
     "NCSs Under TOD Protocol and a Hybrid Time-Delay Model",
     342,
     359
    ],
    "7.8.2": [
     "Partial Exponential Stability of the Discrete-Time Hybrid Delayed System",
     345,
     362
    ],
    "7.9": [
     "Notes",
     349,
     366
    ]
   }
  }
 },
 "c": {
  "1.1": {
   "i": "1.1",
   "k": "1",
   "t": "时滞位置",
   "en": "Models with Time-Delay",
   "q": "相同的 50 ms 为什么可能给出不同闭环？",
   "a": "传感滞后作用于测量历史，执行滞后作用于过去控制输入。两者穿过非线性、时变或采样环节时通常不能任意移动。",
   "w": "给每个信号标明生成、读取与执行时刻，先画带时间戳的方框图。",
   "b": 1,
   "p": 20,
   "l": [
    "1.2",
    "1.3",
    "7.6"
   ]
  },
  "1.2": {
   "i": "1.2",
   "k": "1",
   "t": "历史函数",
   "en": "Solution Concept, the Step Method and the State of TDS",
   "q": "为什么只给 x(0) 不足以开始求解？",
   "a": "对 ẋ(t)=Ax(t)+A₁x(t−h)，第一段右端已使用负时间数据。必须给出区间 [−h,0] 上的初始历史。",
   "w": "找两条在零时刻相等、在 −h 处不同的历史。若 A₁ 没有消去差异，初始右导数就不同。",
   "b": 13,
   "p": 32,
   "l": [
    "1.1",
    "1.3",
    "2.2"
   ]
  },
  "1.3": {
   "i": "1.3",
   "k": "1",
   "t": "滞后型与中立型",
   "en": "General Functional-Differential Equations",
   "q": "延迟项中出现过去的最高阶导数意味着什么？",
   "a": "系统可能为中立型，需要分析差分算子及历史的相容条件。普通滞后型的稳定结论不能直接移植。",
   "w": "逐项标明导数阶次。检查差分部分在高频下是否仍稳定。",
   "b": 17,
   "p": 36,
   "l": [
    "1.1",
    "1.2",
    "2.2"
   ]
  },
  "2.2": {
   "i": "2.2",
   "k": "2",
   "t": "特征方程",
   "en": "LTI TDSs: Characteristic Equation and Transfer Function",
   "q": "线性定常时滞为什么会出现无限多个根？",
   "a": "代入指数解后有 det(sI−A−A₁e^(−sh))=0。指数使特征式一般不再是有限次多项式。",
   "w": "h=0 应恢复 A+A₁ 的普通特征方程。有限阶近似可能掩盖高频根。",
   "b": 29,
   "p": 48,
   "l": [
    "2.3",
    "1.2",
    "1.3"
   ]
  },
  "2.3": {
   "i": "2.3",
   "k": "2",
   "t": "临界时滞",
   "en": "Effects of the Delay on Stability: A Frequency Domain Analysis",
   "q": "怎样找 ẋ=−a x(t−h) 的首次失稳点？",
   "a": "取 a>0，令 s=jω。实部给 cos(ωh)=0，虚部给 ω=a sin(ωh)。首次正频交点为 ω=a、h=π/(2a)。",
   "w": "由零时滞稳定再查穿越方向。临界点已有纯虚根，不能算渐近稳定。",
   "b": 36,
   "p": 55,
   "l": [
    "2.2",
    "3.3",
    "3.6",
    "4.1",
    "3.1"
   ]
  },
  "3.1": {
   "i": "3.1",
   "k": "3",
   "t": "历史能量",
   "en": "General TDS and the Direct Lyapunov Method",
   "q": "为什么 Lyapunov 函数常改成泛函？",
   "a": "当前状态相同的两条轨迹可能有不同的未来。泛函可以同时衡量当前值与过去区间。",
   "w": "对固定 h，积分项 ∫[t−h,t] xᵀQx 的导数为当前项减去滞后端点项。",
   "b": 51,
   "p": 69,
   "l": [
    "3.3",
    "3.6",
    "3.7",
    "3.10",
    "2.3"
   ]
  },
  "3.3": {
   "i": "3.3",
   "k": "3",
   "t": "无关时滞的条件",
   "en": "Delay-Independent Conditions for Linear TDSs",
   "q": "未知常值时滞可以怎样初筛？",
   "a": "取 V=xᵀPx 加历史二次积分。固定 h 时导数矩阵的块为 AᵀP+PA+Q、PA₁、A₁ᵀP 和 −Q。若 P,Q 正定且整体负定，则得到与 h 数值无关的充分条件。",
   "w": "不可行时改用有界时滞信息，不据此宣告系统不稳定。",
   "b": 63,
   "p": 81,
   "l": [
    "3.1",
    "3.6",
    "3.7",
    "3.10",
    "2.3"
   ]
  },
  "3.6": {
   "i": "3.6",
   "k": "3",
   "t": "时滞相关条件",
   "en": "Delay-Dependent Conditions: The Krasovskii Method",
   "q": "已知 h 的上界能带来什么？",
   "a": "用 x(t)−x(t−h) 等于区间内导数积分，把时滞长度引入估计，借助积分不等式构造可检验条件。",
   "w": "数值二分前确认条件随候选上界单调。所得通常是可证明的下界。",
   "b": 88,
   "p": 106,
   "l": [
    "3.1",
    "3.3",
    "3.7",
    "3.10",
    "2.3"
   ]
  },
  "3.7": {
   "i": "3.7",
   "k": "3",
   "t": "变化率",
   "en": "Interval or Non-small Time-Varying Delay",
   "q": "时变下限求导漏掉哪个系数？",
   "a": "∫[t−h(t),t] f(s)ds 求导得 f(t)−(1−ḣ(t))f(t−h(t))。",
   "w": "当 ḣ=1，延迟端点在时间轴上静止。此时不能再靠原来的负项证明下降。",
   "b": 101,
   "p": 119,
   "l": [
    "3.1",
    "3.3",
    "3.6",
    "3.10",
    "7.1"
   ]
  },
  "3.10": {
   "i": "3.10",
   "k": "3",
   "t": "积分松弛",
   "en": "Wirtinger's Inequality, Its Extensions, and Augmented Lyapunov Functionals",
   "q": "为什么引入区间平均状态？",
   "a": "只保留端点差时可能损失区间形状信息。Wirtinger 型估计能用额外积分量收紧某些二次积分界。",
   "w": "同时记录允许时滞、矩阵规模和求解精度。更多变量不保证更有效。",
   "b": 118,
   "p": 136,
   "l": [
    "3.1",
    "3.3",
    "3.6",
    "3.7",
    "4.1"
   ]
  },
  "4.1": {
   "i": "4.1",
   "k": "4",
   "t": "指数衰减",
   "en": "Exponential and ISS",
   "q": "验证衰减率时为何滞后项会放大？",
   "a": "若 y=e^(αt)x，常时滞系统的滞后矩阵变为 e^(αh)A₁，当前矩阵则加 αI。",
   "w": "只移动当前矩阵的特征值会漏掉指数因子。",
   "b": 135,
   "p": 152,
   "l": [
    "4.3",
    "2.3",
    "3.3",
    "3.6",
    "3.10"
   ]
  },
  "4.3": {
   "i": "4.3",
   "k": "4",
   "t": "能量增益",
   "en": "L2-Gain Analysis of TDSs",
   "q": "有初始历史时怎样读 L₂ 界？",
   "a": "从储能耗散不等式积分得到输出能量不超过 γ² 倍输入能量加初始历史储能。",
   "w": "输入为零但过去非零也能产生输出，零历史增益不可直接套用。",
   "b": 147,
   "p": 164,
   "l": [
    "4.1",
    "5.1"
   ]
  },
  "5.1": {
   "i": "5.1",
   "k": "5",
   "t": "预测补偿",
   "en": "The Predictor-Based Design and LQR",
   "q": "输入延迟 h 已知时如何预测 x(t+h)？",
   "a": "对 ẋ=Ax+Bu(t−h)，预测值为 e^(Ah)x(t) 加 ∫[t−h,t] e^(A(t−s))Bu(s)ds。积分只需要过去输入。",
   "w": "延迟失配、积分离散化和输入饱和都会改变预测误差。使用实际施加的输入记录。",
   "b": 199,
   "p": 216,
   "l": [
    "5.4",
    "4.3"
   ]
  },
  "5.4": {
   "i": "5.4",
   "k": "5",
   "t": "饱和与吸引域",
   "en": "Control of TDSs Under Actuator Saturation",
   "q": "为什么执行器受限后常要求局部结论？",
   "a": "大信号区控制力无法按线性反馈无限增长。可找落在允许输入区域内的不变集，给出初始历史的可接受范围。",
   "w": "既要检查当前状态，也要检查输入缓冲区中的历史命令。",
   "b": 225,
   "p": 242,
   "l": [
    "5.1",
    "6.1"
   ]
  },
  "6.1": {
   "i": "6.1",
   "k": "6",
   "t": "离散增广",
   "en": "Stability and Performance Analysis of Discrete-Time TDSs",
   "q": "固定一步延迟如何变为普通离散系统？",
   "a": "xₖ₊₁=Axₖ+A₁xₖ₋₁ 时取增广状态 (xₖ,xₖ₋₁)，块矩阵为 [A,A₁;I,0]。",
   "w": "检查谱半径小于 1。延迟切换时逐个矩阵稳定不保证任意切换稳定。",
   "b": 243,
   "p": 260,
   "l": [
    "5.4",
    "7.1"
   ]
  },
  "7.1": {
   "i": "7.1",
   "k": "7",
   "t": "采样锯齿时滞",
   "en": "Preliminaries on Sampled-Data Control",
   "q": "保持器怎样改写成时滞模型？",
   "a": "在 [tₖ,tₖ₊₁) 内，Kx(tₖ)=Kx(t−τ)，其中 τ=t−tₖ。延迟以斜率 1 增长并在采样时复位。",
   "w": "要求 ḣ 严格小于 1 的判据不能直接用于采样锯齿。",
   "b": 273,
   "p": 290,
   "l": [
    "7.5",
    "7.6",
    "3.7",
    "6.1"
   ]
  },
  "7.5": {
   "i": "7.5",
   "k": "7",
   "t": "数据年龄",
   "en": "A Time-Delay Model of an NCS: Sampling, Packet Dropouts, and Communication Delays",
   "q": "网络延迟等于闭环使用数据的年龄吗？",
   "a": "在执行器更新之间，数据年龄由当前时刻减去正在使用样本的生成时刻得到。它包含传输、等待和连续丢包导致的保持。",
   "w": "用时间戳重建实际采用顺序，不能把晚到的过期包当新数据。",
   "b": 309,
   "p": 326,
   "l": [
    "7.1",
    "7.6",
    "3.7"
   ]
  },
  "7.6": {
   "i": "7.6",
   "k": "7",
   "t": "轮询调度",
   "en": "NCSs Under Scheduling Protocols: Round Robin Protocol",
   "q": "轮询下各传感器的延迟能用一个常数替代吗？",
   "a": "每次更新通常只刷新一部分通道，其余值继续保持。可按调度模式写出各通道误差与复位。",
   "w": "分别记录各通道最大年龄及一次完整轮询周期。",
   "b": 314,
   "p": 331,
   "l": [
    "7.1",
    "7.5",
    "3.7",
    "1.1"
   ]
  }
 },
 "g": [
  {
   "t": "从历史函数复现实验",
   "l": [
    "1.2",
    "1.3",
    "2.2"
   ],
   "a": [
    "输入固定时滞、历史曲线和方程，先界定是否有延迟导数。",
    "按时滞长度分段。在第一个区间把滞后项当已知输入，下一段复用上一段的连续解。",
    "ẋ=−x(t−1)，历史恒为 1。0 至 1 秒有 x=1−t，1 至 2 秒有 x=(t−1)²/2−(t−1)，所以 x(2)=−0.5。",
    "在 t=1 检查两侧的值与一阶导数。若用固定步长数值法，减半步长并比较 x(2)。"
   ]
  },
  {
   "t": "给时滞裕度定性",
   "l": [
    "2.3",
    "3.3",
    "3.6",
    "4.1"
   ],
   "a": [
    "先确认常值还是变化时滞、初始稳定性、需要的衰减率。",
    "标量系统可以找虚轴交点。一般系统先试无关时滞判据，再利用时滞上界收紧估计。",
    "ẋ=−2x(t−h) 的首次交点在 h=π/4 秒。根导数在交点的实部为 4/(1+4h²)，为正，随 h 增加穿向右半平面。",
    "将 h=0.7 与 0.8 分列在阈值两侧。若某充分条件只保证 0.6，应报告认证范围，不应改写理论临界值。"
   ]
  },
  {
   "t": "核算网络闭环的样本年龄",
   "l": [
    "7.1",
    "7.5",
    "7.6",
    "3.7"
   ],
   "a": [
    "收集采样周期、时钟基准、处理时延、最长连续丢包数及执行器保持方式。",
    "固定周期 T，最多连续丢 N 包，按序采用且成功包总延迟不超过 d。更新前最坏年龄可用 (N+1)T+d 上界估计。",
    "T=10 ms，N=2，d=4 ms，最坏年龄上界 34 ms。无丢包也仍有 14 ms。",
    "若时钟不同步、旧包能覆盖新包或队列可无限积压，需先修正假设。把年龄序列与稳定性判据允许的时变模式逐条对照。"
   ]
  }
 ]
};
