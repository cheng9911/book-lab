const bookData = {
 "meta": {
  "title": "机器人操作的数学导论",
  "original": "A Mathematical Introduction to Robotic Manipulation",
  "authors": "Richard M. Murray · Zexiang Li · S. Shankar Sastry",
  "year": "1994",
  "slug": "robotic-manipulation",
  "summary": "从刚体螺旋、抓取映射和接触约束，推到多指协调与非完整运动。两份不同文件名的 474 页电子版合并为一条记录。",
  "skill": "analyze-dexterous-manipulation",
  "pub": "CRC Press · 1994 电子版",
  "pages": 474,
  "field": "机器人与运动控制"
 },
 "ch": {
  "1": {
   "id": "1",
   "t": "操作任务",
   "b": 1,
   "e": 18,
   "q": "手指包住物体就能任意操纵它吗？",
   "a": "抓稳取决于接触能传递哪些力。可操纵还要求关节运动满足接触相容性，并产生要求的物体速度。",
   "r": "灵巧操作",
   "x": "分别列出受力平衡和运动约束。锁住手指再问物体是否还能运动。",
   "c": [
    "1.2"
   ],
   "g": 0,
   "toc": {
    "1": [
     "Introduction",
     1,
     19
    ],
    "1.1": [
     "Brief History",
     1,
     19
    ],
    "1.2": [
     "Multifingered Hands and Dextrous Manipulation",
     8,
     26
    ],
    "1.3": [
     "Outline of the Book",
     13,
     31
    ],
    "1.3.1": [
     "Manipulation using single robots",
     14,
     32
    ],
    "1.3.2": [
     "Coordinated manipulation using multifingered robot hands",
     15,
     33
    ],
    "1.3.3": [
     "Nonholonomic behavior in robotic systems",
     16,
     34
    ],
    "1.4": [
     "Bibliography",
     18,
     36
    ]
   }
  },
  "2": {
   "id": "2",
   "t": "刚体运动",
   "b": 19,
   "e": 80,
   "q": "单位轴 ω 转过 θ 如何构造旋转？",
   "a": "令 W 为 ω 的叉乘矩阵，R=I+sinθ W+(1−cosθ)W²。其来源是 W³=−W，使无穷级数归为三项。 本书按 ξ=(v,ω) 排列。轴上点速度为零，故 v=−ω×q。若螺距为 h，再加 hω。 右乘 g⁻¹ 得空间速度矩阵，左乘 g⁻¹ 得本体速度矩阵。二者由 Ad_g 关联。空间速度的线性分量一般不等于末端原点速度。 把力与速度都表达在同一坐标系、同一参考点，配对 f·v+τ·ω。结果为零时，两者互易。",
   "r": "旋转指数 → 刚体旋量 → 空间与本体速度 → 互易螺旋",
   "x": "速度若按 Ad_g 变换，力旋量要作逆转置变换。换系后功率必须不变。",
   "c": [
    "2.2.2",
    "2.3.2",
    "2.4.2",
    "2.5.3"
   ],
   "g": 1,
   "toc": {
    "2": [
     "Rigid Body Motion",
     19,
     37
    ],
    "2.1": [
     "Rigid Body Transformations",
     20,
     38
    ],
    "2.2": [
     "Rotational Motion in R3",
     22,
     40
    ],
    "2.2.1": [
     "Properties of rotation matrices",
     23,
     41
    ],
    "2.2.2": [
     "Exponential coordinates for rotation",
     27,
     45
    ],
    "2.2.3": [
     "Other representations",
     31,
     49
    ],
    "2.3": [
     "Rigid Motion in R3",
     34,
     52
    ],
    "2.3.1": [
     "Homogeneous representation",
     36,
     54
    ],
    "2.3.2": [
     "Exponential coordinates for rigid motion and twists",
     39,
     57
    ],
    "2.3.3": [
     "Screws: a geometric description of twists",
     45,
     63
    ],
    "2.4": [
     "Velocity of a Rigid Body",
     51,
     69
    ],
    "2.4.1": [
     "Rotational velocity",
     51,
     69
    ],
    "2.4.2": [
     "Rigid body velocity",
     53,
     71
    ],
    "2.4.3": [
     "Velocity of a screw motion",
     57,
     75
    ],
    "2.4.4": [
     "Coordinate transformations",
     58,
     76
    ],
    "2.5": [
     "Wrenches and Reciprocal Screws",
     61,
     79
    ],
    "2.5.1": [
     "Wrenches",
     61,
     79
    ],
    "2.5.2": [
     "Screw coordinates for a wrench",
     64,
     82
    ],
    "2.5.3": [
     "Reciprocal screws",
     66,
     84
    ],
    "2.6": [
     "Summary",
     70,
     88
    ],
    "2.7": [
     "Bibliography",
     72,
     90
    ],
    "2.8": [
     "Exercises",
     73,
     91
    ]
   }
  },
  "3": {
   "id": "3",
   "t": "机械臂运动学",
   "b": 81,
   "e": 154,
   "q": "为何可只在零位记录每根空间轴？",
   "a": "各关节指数依次作用于零位构型 g₀。上游关节已经通过左侧乘积带动下游转轴，无需逐次改写零位参数。 先检验两点到轴的距离与轴向投影是否一致，再在法平面用叉积的有向分量及点积做 atan2。 由 V=Jq̇ 和虚功相等得到 τ=JᵀF。若 F 表示环境反力，求平衡驱动力矩时需按平衡式确定符号。 对瞬时线性化模型，J(I−J†J)z=0，可叠加关节避限目标。有限步长会引入二阶漂移。",
   "r": "指数积 → Paden–Kahan 子问题 → 末端力映射 → 冗余自由度",
   "x": "比较整步与两次半步的位姿误差，并重新计算 J。阻尼逆构造的投影通常会泄漏。",
   "c": [
    "3.2.2",
    "3.3.2",
    "3.4.2",
    "3.5.1"
   ],
   "g": 1,
   "toc": {
    "3": [
     "Manipulator Kinematics",
     81,
     99
    ],
    "3.1": [
     "Introduction",
     81,
     99
    ],
    "3.2": [
     "Forward Kinematics",
     83,
     101
    ],
    "3.2.1": [
     "Problem statement",
     83,
     101
    ],
    "3.2.2": [
     "The product of exponentials formula",
     85,
     103
    ],
    "3.2.3": [
     "Parameterization of manipulators via twists",
     91,
     109
    ],
    "3.2.4": [
     "Manipulator workspace",
     95,
     113
    ],
    "3.3": [
     "Inverse Kinematics",
     97,
     115
    ],
    "3.3.1": [
     "A planar example",
     97,
     115
    ],
    "3.3.2": [
     "Paden-Kahan subproblems",
     99,
     117
    ],
    "3.3.3": [
     "Solving inverse kinematics using subproblems",
     104,
     122
    ],
    "3.3.4": [
     "General solutions to inverse kinematics problems",
     108,
     126
    ],
    "3.4": [
     "The Manipulator Jacobian",
     115,
     133
    ],
    "3.4.1": [
     "End-effector velocity",
     115,
     133
    ],
    "3.4.2": [
     "End-effector forces",
     121,
     139
    ],
    "3.4.3": [
     "Singularities",
     123,
     141
    ],
    "3.4.4": [
     "Manipulability",
     127,
     145
    ],
    "3.5": [
     "Redundant and Parallel Manipulators",
     129,
     147
    ],
    "3.5.1": [
     "Redundant manipulators",
     129,
     147
    ],
    "3.5.2": [
     "Parallel manipulators",
     132,
     150
    ],
    "3.5.3": [
     "Four-bar linkage",
     135,
     153
    ],
    "3.5.4": [
     "Stewart platform",
     138,
     156
    ],
    "3.6": [
     "Summary",
     143,
     161
    ],
    "3.7": [
     "Bibliography",
     144,
     162
    ],
    "3.8": [
     "Exercises",
     146,
     164
    ]
   }
  },
  "4": {
   "id": "4",
   "t": "动力学与控制",
   "b": 155,
   "e": 210,
   "q": "为什么先写能量可以减少未知约束力？",
   "a": "用独立广义坐标把理想约束纳入参数化，令 L=T−U，再算 d/dt(∂L/∂q̇)−∂L/∂q=τ。 系统可停留在导数为零的非平凡不变集内。要在适当的有界正不变区域内找出该集合中最大的轨迹不变部分。 对 h(q)=0 求导得 Aq̇=0，再求导得 Aq̈=−Ȧq̇。反力落在 Aᵀ 的像中。",
   "r": "拉格朗日方程 → 稳定性证明 → 约束控制",
   "x": "忽略右侧曲率项会在弯曲约束面产生漂移。分别记录位置和速度残差。",
   "c": [
    "4.2",
    "4.4",
    "4.6"
   ],
   "g": 0,
   "toc": {
    "4": [
     "Robot Dynamics and Control",
     155,
     173
    ],
    "4.1": [
     "Introduction",
     155,
     173
    ],
    "4.2": [
     "Lagrange’s Equations",
     156,
     174
    ],
    "4.2.1": [
     "Basic formulation",
     157,
     175
    ],
    "4.2.2": [
     "Inertial properties of rigid bodies",
     160,
     178
    ],
    "4.2.3": [
     "Example: Dynamics of a two-link planar robot",
     164,
     182
    ],
    "4.2.4": [
     "Newton-Euler equations for a rigid body",
     165,
     183
    ],
    "4.3": [
     "Dynamics of Open-Chain Manipulators",
     168,
     186
    ],
    "4.3.1": [
     "The Lagrangian for an open-chain robot",
     168,
     186
    ],
    "4.3.2": [
     "Equations of motion for an open-chain manipulator",
     169,
     187
    ],
    "4.3.3": [
     "Robot dynamics and the product of exponentials formula",
     175,
     193
    ],
    "4.4": [
     "Lyapunov Stability Theory",
     179,
     197
    ],
    "4.4.1": [
     "Basic definitions",
     179,
     197
    ],
    "4.4.2": [
     "The direct method of Lyapunov",
     181,
     199
    ],
    "4.4.3": [
     "The indirect method of Lyapunov",
     184,
     202
    ],
    "4.4.4": [
     "Examples",
     185,
     203
    ],
    "4.4.5": [
     "Lasalle’s invariance principle",
     188,
     206
    ],
    "4.5": [
     "Position Control and Trajectory Tracking",
     189,
     207
    ],
    "4.5.1": [
     "Problem description",
     190,
     208
    ],
    "4.5.2": [
     "Computed torque",
     190,
     208
    ],
    "4.5.3": [
     "PD control",
     193,
     211
    ],
    "4.5.4": [
     "Workspace control",
     195,
     213
    ],
    "4.6": [
     "Control of Constrained Manipulators",
     200,
     218
    ],
    "4.6.1": [
     "Dynamics of constrained systems",
     200,
     218
    ],
    "4.6.2": [
     "Control of constrained manipulators",
     201,
     219
    ],
    "4.6.3": [
     "Example: A planar manipulator moving in a slot",
     203,
     221
    ],
    "4.7": [
     "Summary",
     206,
     224
    ],
    "4.8": [
     "Bibliography",
     207,
     225
    ],
    "4.9": [
     "Exercises",
     208,
     226
    ]
   }
  },
  "5": {
   "id": "5",
   "t": "多指手运动学",
   "b": 211,
   "e": 264,
   "q": "点接触、摩擦点和软指能传递什么？",
   "a": "无摩擦点仅传压力。摩擦点可承受受摩擦锥限制的切向力。软指还允许有限的法向扭矩。 在物体系表达每个接触力 fᵢ，以物体参考点到接触点的向量 rᵢ 计算 rᵢ×fᵢ，堆叠相加得到 Gf。 满秩只描述允许任意正负系数的线性组合。单向压力和摩擦锥限制可行集合，力闭合要求可行接触扳手覆盖整个目标扳手空间。 在相同接触坐标和分量选择下，Jₕq̇=GᵀVₒ。左侧由各指关节产生，右侧由物体运动诱导。 瞬时接触处材料点的切向相对速度为零，但接触位置会迁移。其演化受两个表面的局部曲率和相对转动影响。",
   "r": "接触模型 → 抓取映射 → 力闭合 → 接触相容性 → 滚动接触",
   "x": "用滚动圆盘作反例。记录弧长和转角并按 s=Rθ 核验。",
   "c": [
    "5.2.1",
    "5.2.2",
    "5.3.1",
    "5.5.1",
    "5.6.2"
   ],
   "g": 0,
   "toc": {
    "5": [
     "Multifingered Hand Kinematics",
     211,
     229
    ],
    "5.1": [
     "Introduction to Grasping",
     211,
     229
    ],
    "5.2": [
     "Grasp Statics",
     214,
     232
    ],
    "5.2.1": [
     "Contact models",
     214,
     232
    ],
    "5.2.2": [
     "The grasp map",
     218,
     236
    ],
    "5.3": [
     "Force-Closure",
     223,
     241
    ],
    "5.3.1": [
     "Formal definition",
     223,
     241
    ],
    "5.3.2": [
     "Constructive force-closure conditions",
     224,
     242
    ],
    "5.4": [
     "Grasp Planning",
     229,
     247
    ],
    "5.4.1": [
     "Bounds on number of required contacts",
     229,
     247
    ],
    "5.4.2": [
     "Constructing force-closure grasps",
     232,
     250
    ],
    "5.5": [
     "Grasp Constraints",
     234,
     252
    ],
    "5.5.1": [
     "Finger kinematics",
     234,
     252
    ],
    "5.5.2": [
     "Properties of a multifingered grasp",
     237,
     255
    ],
    "5.5.3": [
     "Example: Two SCARA fingers grasping a box",
     240,
     258
    ],
    "5.6": [
     "Rolling Contact Kinematics",
     242,
     260
    ],
    "5.6.1": [
     "Surface models",
     243,
     261
    ],
    "5.6.2": [
     "Contact kinematics",
     248,
     266
    ],
    "5.6.3": [
     "Grasp kinematics with rolling",
     253,
     271
    ],
    "5.7": [
     "Summary",
     256,
     274
    ],
    "5.8": [
     "Bibliography",
     257,
     275
    ],
    "5.9": [
     "Exercises",
     259,
     277
    ]
   }
  },
  "6": {
   "id": "6",
   "t": "手部动力学",
   "b": 265,
   "e": 316,
   "q": "如何识别不消耗功率的理想接触反力？",
   "a": "若速度满足 A(q)q̇=0，反力写成 Aᵀλ，则功率 λᵀAq̇ 为零。联立加速度约束可求乘子。 平衡解可写为 f=f₀+Nz，其中 GN=0。内力改变摩擦裕量、手指关节负载与局部压力，即使物体净载荷不变。 闭链运动受到物体刚性和接触约束。相互矛盾的位移目标无法由物体运动吸收，误差转化为接触力。",
   "r": "约束动力学 → 内力调节 → 协调控制",
   "x": "先分出物体运动目标与内部夹持目标，用接触相容残差识别冲突。",
   "c": [
    "6.1",
    "6.2",
    "6.5"
   ],
   "g": 0,
   "toc": {
    "6": [
     "Hand Dynamics and Control",
     265,
     283
    ],
    "6.1": [
     "Lagrange’s Equations with Constraints",
     265,
     283
    ],
    "6.1.1": [
     "Pfaffian constraints",
     266,
     284
    ],
    "6.1.2": [
     "Lagrange multipliers",
     269,
     287
    ],
    "6.1.3": [
     "Lagrange-d’Alembert formulation",
     271,
     289
    ],
    "6.1.4": [
     "The nature of nonholonomic constraints",
     274,
     292
    ],
    "6.2": [
     "Robot Hand Dynamics",
     276,
     294
    ],
    "6.2.1": [
     "Derivation and properties",
     276,
     294
    ],
    "6.2.2": [
     "Internal forces",
     279,
     297
    ],
    "6.2.3": [
     "Other robot systems",
     281,
     299
    ],
    "6.3": [
     "Redundant and Nonmanipulable Robot Systems",
     285,
     303
    ],
    "6.3.1": [
     "Dynamics of redundant manipulators",
     286,
     304
    ],
    "6.3.2": [
     "Nonmanipulable grasps",
     290,
     308
    ],
    "6.3.3": [
     "Example: Two-fingered SCARA grasp",
     291,
     309
    ],
    "6.4": [
     "Kinematics and Statics of Tendon Actuation",
     293,
     311
    ],
    "6.4.1": [
     "Inelastic tendons",
     294,
     312
    ],
    "6.4.2": [
     "Elastic tendons",
     296,
     314
    ],
    "6.4.3": [
     "Analysis and control of tendon-driven fingers",
     298,
     316
    ],
    "6.5": [
     "Control of Robot Hands",
     300,
     318
    ],
    "6.5.1": [
     "Extending controllers",
     300,
     318
    ],
    "6.5.2": [
     "Hierarchical control structures",
     302,
     320
    ],
    "6.6": [
     "Summary",
     311,
     329
    ],
    "6.7": [
     "Bibliography",
     313,
     331
    ],
    "6.8": [
     "Exercises",
     314,
     332
    ]
   }
  },
  "7": {
   "id": "7",
   "t": "非完整行为",
   "b": 317,
   "e": 354,
   "q": "如何用四段运动检验两个输入方向不可交换？",
   "a": "沿 g₁、g₂ 依次前进，再按同样顺序反向。小时间 ε 下，一阶位移相消，剩余主项与 ε² 及李括号有关。 无漂移、输入可双向且满足正则条件时，向量场及其迭代括号仍可能张成整个切空间。",
   "r": "李括号 → 可控性秩条件",
   "x": "将瞬时输入矩阵秩和李代数秩分别计算。有漂移时不能照搬结论。",
   "c": [
    "7.2.2",
    "7.2.3"
   ],
   "g": 2,
   "toc": {
    "7": [
     "Nonholonomic Behavior in Robotic Systems",
     317,
     335
    ],
    "7.1": [
     "Introduction",
     317,
     335
    ],
    "7.2": [
     "Controllability and Frobenius’ Theorem",
     321,
     339
    ],
    "7.2.1": [
     "Vector fields and flows",
     322,
     340
    ],
    "7.2.2": [
     "Lie brackets and Frobenius’ theorem",
     323,
     341
    ],
    "7.2.3": [
     "Nonlinear controllability",
     328,
     346
    ],
    "7.3": [
     "Examples of Nonholonomic Systems",
     332,
     350
    ],
    "7.4": [
     "Structure of Nonholonomic Systems",
     339,
     357
    ],
    "7.4.1": [
     "Classification of nonholonomic distributions",
     340,
     358
    ],
    "7.4.2": [
     "Examples of nonholonomic systems, continued",
     341,
     359
    ],
    "7.4.3": [
     "Philip Hall basis",
     344,
     362
    ],
    "7.5": [
     "Summary",
     346,
     364
    ],
    "7.6": [
     "Bibliography",
     347,
     365
    ],
    "7.7": [
     "Exercises",
     349,
     367
    ]
   }
  },
  "8": {
   "id": "8",
   "t": "非完整规划",
   "b": 355,
   "e": 394,
   "q": "链式结构如何产生间接位移？",
   "a": "若 ẋ₃=x₂u₁，且 ẋ₁=u₁、ẋ₂=u₂，则闭合回路产生的第三坐标变化为 ∮x₂ dx₁。 滚动约束把形状变化与整体姿态耦合。沿形状空间闭路积分后，可累积非零净位姿变化。",
   "r": "链式系统 → 几何相位",
   "x": "同时检验内部状态回零、外部姿态净变化和接触未滑动，不能只看末端位移。",
   "c": [
    "8.2.3",
    "8.4.3"
   ],
   "g": 2,
   "toc": {
    "8": [
     "Nonholonomic Motion Planning",
     355,
     373
    ],
    "8.1": [
     "Introduction",
     355,
     373
    ],
    "8.2": [
     "Steering Model Control Systems Using Sinusoids",
     358,
     376
    ],
    "8.2.1": [
     "First-order controllable systems: Brockett’s system",
     358,
     376
    ],
    "8.2.2": [
     "Second-order controllable systems",
     361,
     379
    ],
    "8.2.3": [
     "Higher-order systems: chained form systems",
     363,
     381
    ],
    "8.3": [
     "General Methods for Steering",
     366,
     384
    ],
    "8.3.1": [
     "Fourier techniques",
     367,
     385
    ],
    "8.3.2": [
     "Conversion to chained form",
     369,
     387
    ],
    "8.3.3": [
     "Optimal steering of nonholonomic systems",
     371,
     389
    ],
    "8.3.4": [
     "Steering with piecewise constant inputs",
     375,
     393
    ],
    "8.4": [
     "Dynamic Finger Repositioning",
     382,
     400
    ],
    "8.4.1": [
     "Problem description",
     382,
     400
    ],
    "8.4.2": [
     "Steering using sinusoids",
     383,
     401
    ],
    "8.4.3": [
     "Geometric phase algorithm",
     385,
     403
    ],
    "8.5": [
     "Summary",
     389,
     407
    ],
    "8.6": [
     "Bibliography",
     390,
     408
    ],
    "8.7": [
     "Exercises",
     391,
     409
    ]
   }
  },
  "9": {
   "id": "9",
   "t": "研究方向",
   "b": 395,
   "e": 402,
   "q": "怎样把医学操作场景转成可检验的机器人学问题？",
   "a": "将工作空间、许可接触方向、环境约束和感知不确定性分别建模，区分操作能力与任务结果。",
   "r": "应用边界",
   "x": "这里讨论历史研究方向。模型推导不能代替实际场景的验证数据。",
   "c": [
    "9.2"
   ],
   "g": 0,
   "toc": {
    "9": [
     "Future Prospects",
     395,
     413
    ],
    "9.1": [
     "Robots in Hazardous Environments",
     396,
     414
    ],
    "9.2": [
     "Medical Applications for Multifingered Hands",
     398,
     416
    ],
    "9.3": [
     "Robots on a Small Scale: Microrobotics",
     399,
     417
    ]
   }
  },
  "A": {
   "id": "A",
   "t": "李群与运动学",
   "b": 403,
   "e": 434,
   "q": "为什么刚体瞬时运动可以用六个数表达？",
   "a": "SE(3) 的切向量平移到单位元后落在 se(3)，其中反对称角速度块有三维，平移块有三维。",
   "r": "李群与切空间",
   "x": "两个位姿矩阵直接相减通常不属于 se(3)。先形成相对变换再取对数。",
   "c": [
    "A.2"
   ],
   "g": 0,
   "toc": {
    "A": [
     "Lie Groups and Robot Kinematics",
     403,
     421
    ],
    "A.1": [
     "Differentiable Manifolds",
     403,
     421
    ],
    "A.1.1": [
     "Manifolds and maps",
     403,
     421
    ],
    "A.1.2": [
     "Tangent spaces and tangent maps",
     404,
     422
    ],
    "A.1.3": [
     "Cotangent spaces and cotangent maps",
     405,
     423
    ],
    "A.1.4": [
     "Vector fields",
     406,
     424
    ],
    "A.1.5": [
     "Differential forms",
     408,
     426
    ],
    "A.2": [
     "Lie Groups",
     408,
     426
    ],
    "A.2.1": [
     "Definition and examples",
     408,
     426
    ],
    "A.2.2": [
     "The Lie algebra associated with a Lie group",
     409,
     427
    ],
    "A.2.3": [
     "The exponential map",
     412,
     430
    ],
    "A.2.4": [
     "Canonical coordinates on a Lie group",
     414,
     432
    ],
    "A.2.5": [
     "Actions of Lie groups",
     415,
     433
    ],
    "A.3": [
     "The Geometry of the Euclidean Group",
     416,
     434
    ],
    "A.3.1": [
     "Basic properties",
     416,
     434
    ],
    "A.3.2": [
     "Metric properties of SE(3)",
     422,
     440
    ],
    "A.3.3": [
     "Volume forms on SE(3)",
     430,
     448
    ]
   }
  },
  "B": {
   "id": "B",
   "t": "螺旋计算工具",
   "b": 435,
   "e": 440,
   "q": "怎样验收一个新的螺旋计算实现？",
   "a": "用单轴旋转、纯平移和偏心螺旋分别验证指数映射，再检查指数积与雅可比。",
   "r": "符号计算",
   "x": "原附录为 Mathematica 工具说明。移植时固定变量次序，用独立数值差分复核。",
   "c": [
    "B"
   ],
   "g": 0,
   "toc": {
    "B": [
     "A Mathematica Package for Screw Calculus",
     435,
     453
    ]
   }
  }
 },
 "c": {
  "1.2": {
   "i": "1.2",
   "k": "1",
   "t": "灵巧操作",
   "en": "Multifingered Hands and Dextrous Manipulation",
   "q": "手指包住物体就能任意操纵它吗？",
   "a": "抓稳取决于接触能传递哪些力。可操纵还要求关节运动满足接触相容性，并产生要求的物体速度。",
   "w": "分别列出受力平衡和运动约束。锁住手指再问物体是否还能运动。",
   "b": 8,
   "p": 26,
   "l": [
    "B",
    "2.2.2"
   ]
  },
  "2.2.2": {
   "i": "2.2.2",
   "k": "2",
   "t": "旋转指数",
   "en": "Exponential coordinates for rotation",
   "q": "单位轴 ω 转过 θ 如何构造旋转？",
   "a": "令 W 为 ω 的叉乘矩阵，R=I+sinθ W+(1−cosθ)W²。其来源是 W³=−W，使无穷级数归为三项。",
   "w": "输入非单位轴时先提取模长。用 Rω=ω、RᵀR=I 与 det R=1 作三项验证。",
   "b": 27,
   "p": 45,
   "l": [
    "2.3.2",
    "2.4.2",
    "2.5.3",
    "1.2"
   ]
  },
  "2.3.2": {
   "i": "2.3.2",
   "k": "2",
   "t": "刚体旋量",
   "en": "Exponential coordinates for rigid motion and twists",
   "q": "已知转轴通过点 q，如何写零螺距旋量？",
   "a": "本书按 ξ=(v,ω) 排列。轴上点速度为零，故 v=−ω×q。若螺距为 h，再加 hω。",
   "w": "沿轴移动 q 不应改变 v。与 Modern Robotics 交换数据时，先交换上下三行。",
   "b": 39,
   "p": 57,
   "l": [
    "2.2.2",
    "2.4.2",
    "2.5.3",
    "3.2.2",
    "3.4.2"
   ]
  },
  "2.4.2": {
   "i": "2.4.2",
   "k": "2",
   "t": "空间与本体速度",
   "en": "Rigid body velocity",
   "q": "为什么 g 的导数不能直接当六维刚体速度？",
   "a": "右乘 g⁻¹ 得空间速度矩阵，左乘 g⁻¹ 得本体速度矩阵。二者由 Ad_g 关联。空间速度的线性分量一般不等于末端原点速度。",
   "w": "写 g=(R,p)，核验 ṗ=vₛ+ωₛ×p。用偏心转轴测试比纯平移更容易暴露错误。",
   "b": 53,
   "p": 71,
   "l": [
    "2.2.2",
    "2.3.2",
    "2.5.3",
    "3.2.2",
    "3.4.2"
   ]
  },
  "2.5.3": {
   "i": "2.5.3",
   "k": "2",
   "t": "互易螺旋",
   "en": "Reciprocal screws",
   "q": "怎样判断约束反力是否对允许运动做功？",
   "a": "把力与速度都表达在同一坐标系、同一参考点，配对 f·v+τ·ω。结果为零时，两者互易。",
   "w": "速度若按 Ad_g 变换，力旋量要作逆转置变换。换系后功率必须不变。",
   "b": 66,
   "p": 84,
   "l": [
    "2.2.2",
    "2.3.2",
    "2.4.2",
    "3.2.2",
    "3.4.2"
   ]
  },
  "3.2.2": {
   "i": "3.2.2",
   "k": "3",
   "t": "指数积",
   "en": "The product of exponentials formula",
   "q": "为何可只在零位记录每根空间轴？",
   "a": "各关节指数依次作用于零位构型 g₀。上游关节已经通过左侧乘积带动下游转轴，无需逐次改写零位参数。",
   "w": "所有关节置零时必须回到 g₀。再只动一个关节验证方向和长度单位。",
   "b": 85,
   "p": 103,
   "l": [
    "3.3.2",
    "3.4.2",
    "3.5.1",
    "2.3.2",
    "2.4.2"
   ]
  },
  "3.3.2": {
   "i": "3.3.2",
   "k": "3",
   "t": "Paden–Kahan 子问题",
   "en": "Paden-Kahan subproblems",
   "q": "怎样把绕一根轴的点对准问题降到平面？",
   "a": "先检验两点到轴的距离与轴向投影是否一致，再在法平面用叉积的有向分量及点积做 atan2。",
   "w": "若两点都在轴上，角度不唯一。若仅一方在轴上，纯转动无法实现。",
   "b": 99,
   "p": 117,
   "l": [
    "3.2.2",
    "3.4.2",
    "3.5.1"
   ]
  },
  "3.4.2": {
   "i": "3.4.2",
   "k": "3",
   "t": "末端力映射",
   "en": "End-effector forces",
   "q": "为什么关节负载与雅可比转置有关？",
   "a": "由 V=Jq̇ 和虚功相等得到 τ=JᵀF。若 F 表示环境反力，求平衡驱动力矩时需按平衡式确定符号。",
   "w": "随机选 q̇ 检查 τᵀq̇=FᵀV，尤其核对线量和角量次序。",
   "b": 121,
   "p": 139,
   "l": [
    "3.2.2",
    "3.3.2",
    "3.5.1",
    "2.3.2",
    "2.4.2"
   ]
  },
  "3.5.1": {
   "i": "3.5.1",
   "k": "3",
   "t": "冗余自由度",
   "en": "Redundant manipulators",
   "q": "零空间速度会改变末端吗？",
   "a": "对瞬时线性化模型，J(I−J†J)z=0，可叠加关节避限目标。有限步长会引入二阶漂移。",
   "w": "比较整步与两次半步的位姿误差，并重新计算 J。阻尼逆构造的投影通常会泄漏。",
   "b": 129,
   "p": 147,
   "l": [
    "3.2.2",
    "3.3.2",
    "3.4.2",
    "4.2"
   ]
  },
  "4.2": {
   "i": "4.2",
   "k": "4",
   "t": "拉格朗日方程",
   "en": "Lagrange’s Equations",
   "q": "为什么先写能量可以减少未知约束力？",
   "a": "用独立广义坐标把理想约束纳入参数化，令 L=T−U，再算 d/dt(∂L/∂q̇)−∂L/∂q=τ。",
   "w": "无输入无耗散时检查总机械能。存在闭链约束时要消元或引入乘子。",
   "b": 156,
   "p": 174,
   "l": [
    "4.4",
    "4.6",
    "3.5.1"
   ]
  },
  "4.4": {
   "i": "4.4",
   "k": "4",
   "t": "稳定性证明",
   "en": "Lyapunov Stability Theory",
   "q": "能量导数非正为何不自动说明收敛到目标？",
   "a": "系统可停留在导数为零的非平凡不变集内。要在适当的有界正不变区域内找出该集合中最大的轨迹不变部分。",
   "w": "构造无阻尼振子，能量为常数却持续运动。再加入阻尼并检查零速度集合。",
   "b": 179,
   "p": 197,
   "l": [
    "4.2",
    "4.6"
   ]
  },
  "4.6": {
   "i": "4.6",
   "k": "4",
   "t": "约束控制",
   "en": "Control of Constrained Manipulators",
   "q": "完整刚性约束如何限制关节加速度？",
   "a": "对 h(q)=0 求导得 Aq̇=0，再求导得 Aq̈=−Ȧq̇。反力落在 Aᵀ 的像中。",
   "w": "忽略右侧曲率项会在弯曲约束面产生漂移。分别记录位置和速度残差。",
   "b": 200,
   "p": 218,
   "l": [
    "4.2",
    "4.4",
    "5.2.1"
   ]
  },
  "5.2.1": {
   "i": "5.2.1",
   "k": "5",
   "t": "接触模型",
   "en": "Contact models",
   "q": "点接触、摩擦点和软指能传递什么？",
   "a": "无摩擦点仅传压力。摩擦点可承受受摩擦锥限制的切向力。软指还允许有限的法向扭矩。",
   "w": "不要给点接触添加自由力偶。先标注每个接触局部坐标系的法向。",
   "b": 214,
   "p": 232,
   "l": [
    "5.2.2",
    "5.3.1",
    "5.5.1",
    "5.6.2",
    "6.2"
   ]
  },
  "5.2.2": {
   "i": "5.2.2",
   "k": "5",
   "t": "抓取映射",
   "en": "The grasp map",
   "q": "不同位置的指尖力如何合成为物体载荷？",
   "a": "在物体系表达每个接触力 fᵢ，以物体参考点到接触点的向量 rᵢ 计算 rᵢ×fᵢ，堆叠相加得到 Gf。",
   "w": "改变参考点会改变力矩。只移动参考点时，合力应保持不变。",
   "b": 218,
   "p": 236,
   "l": [
    "5.2.1",
    "5.3.1",
    "5.5.1",
    "5.6.2",
    "6.2"
   ]
  },
  "5.3.1": {
   "i": "5.3.1",
   "k": "5",
   "t": "力闭合",
   "en": "Formal definition",
   "q": "为什么 G 满行秩仍可能抓不稳？",
   "a": "满秩只描述允许任意正负系数的线性组合。单向压力和摩擦锥限制可行集合，力闭合要求可行接触扳手覆盖整个目标扳手空间。",
   "w": "先试一个需要指尖拉拽物体的方向。支持某一组外载不等于能抗任意方向。",
   "b": 223,
   "p": 241,
   "l": [
    "5.2.1",
    "5.2.2",
    "5.5.1",
    "5.6.2",
    "6.2"
   ]
  },
  "5.5.1": {
   "i": "5.5.1",
   "k": "5",
   "t": "接触相容性",
   "en": "Finger kinematics",
   "q": "无滑动条件如何把手与物体速度相连？",
   "a": "在相同接触坐标和分量选择下，Jₕq̇=GᵀVₒ。左侧由各指关节产生，右侧由物体运动诱导。",
   "w": "比较两侧残差。点接触没有约束的局部自转不能随意添入等式。",
   "b": 234,
   "p": 252,
   "l": [
    "5.2.1",
    "5.2.2",
    "5.3.1",
    "5.6.2"
   ]
  },
  "5.6.2": {
   "i": "5.6.2",
   "k": "5",
   "t": "滚动接触",
   "en": "Contact kinematics",
   "q": "纯滚动时接触点在两曲面上的坐标固定吗？",
   "a": "瞬时接触处材料点的切向相对速度为零，但接触位置会迁移。其演化受两个表面的局部曲率和相对转动影响。",
   "w": "用滚动圆盘作反例。记录弧长和转角并按 s=Rθ 核验。",
   "b": 248,
   "p": 266,
   "l": [
    "5.2.1",
    "5.2.2",
    "5.3.1",
    "5.5.1",
    "6.1"
   ]
  },
  "6.1": {
   "i": "6.1",
   "k": "6",
   "t": "约束动力学",
   "en": "Lagrange’s Equations with Constraints",
   "q": "如何识别不消耗功率的理想接触反力？",
   "a": "若速度满足 A(q)q̇=0，反力写成 Aᵀλ，则功率 λᵀAq̇ 为零。联立加速度约束可求乘子。",
   "w": "只适用于相应理想约束。存在滑动摩擦、移动约束面时须另列能量交换。",
   "b": 265,
   "p": 283,
   "l": [
    "6.2",
    "6.5",
    "5.6.2"
   ]
  },
  "6.2": {
   "i": "6.2",
   "k": "6",
   "t": "内力调节",
   "en": "Robot Hand Dynamics",
   "q": "不改变物体合力的力分配为何仍需限制？",
   "a": "平衡解可写为 f=f₀+Nz，其中 GN=0。内力改变摩擦裕量、手指关节负载与局部压力，即使物体净载荷不变。",
   "w": "检查接触锥、力矩上限和法向压力。不能把最小范数解直接当成可行抓取。",
   "b": 276,
   "p": 294,
   "l": [
    "6.1",
    "6.5",
    "5.2.1",
    "5.2.2",
    "5.3.1"
   ]
  },
  "6.5": {
   "i": "6.5",
   "k": "6",
   "t": "协调控制",
   "en": "Control of Robot Hands",
   "q": "为什么同时控制每个指尖的独立位置可能产生巨大内力？",
   "a": "闭链运动受到物体刚性和接触约束。相互矛盾的位移目标无法由物体运动吸收，误差转化为接触力。",
   "w": "先分出物体运动目标与内部夹持目标，用接触相容残差识别冲突。",
   "b": 300,
   "p": 318,
   "l": [
    "6.1",
    "6.2",
    "7.2.2"
   ]
  },
  "7.2.2": {
   "i": "7.2.2",
   "k": "7",
   "t": "李括号",
   "en": "Lie brackets and Frobenius’ theorem",
   "q": "如何用四段运动检验两个输入方向不可交换？",
   "a": "沿 g₁、g₂ 依次前进，再按同样顺序反向。小时间 ε 下，一阶位移相消，剩余主项与 ε² 及李括号有关。",
   "w": "把步长减半，主项应约缩到四分之一。交换次序应改变主项符号。",
   "b": 323,
   "p": 341,
   "l": [
    "7.2.3",
    "8.2.3",
    "8.4.3",
    "6.5"
   ]
  },
  "7.2.3": {
   "i": "7.2.3",
   "k": "7",
   "t": "可控性秩条件",
   "en": "Nonlinear controllability",
   "q": "瞬时缺一个方向为什么仍可达？",
   "a": "无漂移、输入可双向且满足正则条件时，向量场及其迭代括号仍可能张成整个切空间。",
   "w": "将瞬时输入矩阵秩和李代数秩分别计算。有漂移时不能照搬结论。",
   "b": 328,
   "p": 346,
   "l": [
    "7.2.2",
    "8.2.3",
    "8.4.3"
   ]
  },
  "8.2.3": {
   "i": "8.2.3",
   "k": "8",
   "t": "链式系统",
   "en": "Higher-order systems: chained form systems",
   "q": "链式结构如何产生间接位移？",
   "a": "若 ẋ₃=x₂u₁，且 ẋ₁=u₁、ẋ₂=u₂，则闭合回路产生的第三坐标变化为 ∮x₂ dx₁。",
   "w": "画矩形回路并反向绕行。第三坐标符号应翻转，前两个坐标仍闭合。",
   "b": 363,
   "p": 381,
   "l": [
    "8.4.3",
    "7.2.2",
    "7.2.3"
   ]
  },
  "8.4.3": {
   "i": "8.4.3",
   "k": "8",
   "t": "几何相位",
   "en": "Geometric phase algorithm",
   "q": "手指局部坐标完成周期运动后，物体为何可能转动？",
   "a": "滚动约束把形状变化与整体姿态耦合。沿形状空间闭路积分后，可累积非零净位姿变化。",
   "w": "同时检验内部状态回零、外部姿态净变化和接触未滑动，不能只看末端位移。",
   "b": 385,
   "p": 403,
   "l": [
    "8.2.3",
    "7.2.2",
    "7.2.3",
    "9.2"
   ]
  },
  "9.2": {
   "i": "9.2",
   "k": "9",
   "t": "应用边界",
   "en": "Medical Applications for Multifingered Hands",
   "q": "怎样把医学操作场景转成可检验的机器人学问题？",
   "a": "将工作空间、许可接触方向、环境约束和感知不确定性分别建模，区分操作能力与任务结果。",
   "w": "这里讨论历史研究方向。模型推导不能代替实际场景的验证数据。",
   "b": 398,
   "p": 416,
   "l": [
    "8.4.3",
    "A.2"
   ]
  },
  "A.2": {
   "i": "A.2",
   "k": "A",
   "t": "李群与切空间",
   "en": "Lie Groups",
   "q": "为什么刚体瞬时运动可以用六个数表达？",
   "a": "SE(3) 的切向量平移到单位元后落在 se(3)，其中反对称角速度块有三维，平移块有三维。",
   "w": "两个位姿矩阵直接相减通常不属于 se(3)。先形成相对变换再取对数。",
   "b": 408,
   "p": 426,
   "l": [
    "9.2",
    "B"
   ]
  },
  "B": {
   "i": "B",
   "k": "B",
   "t": "符号计算",
   "en": "A Mathematica Package for Screw Calculus",
   "q": "怎样验收一个新的螺旋计算实现？",
   "a": "用单轴旋转、纯平移和偏心螺旋分别验证指数映射，再检查指数积与雅可比。",
   "w": "原附录为 Mathematica 工具说明。移植时固定变量次序，用独立数值差分复核。",
   "b": 435,
   "p": 453,
   "l": [
    "A.2",
    "1.2"
   ]
  }
 },
 "g": [
  {
   "t": "抓取平衡与内力分解",
   "l": [
    "5.2.1",
    "5.2.2",
    "5.3.1",
    "6.2"
   ],
   "a": [
    "先给出接触位置、局部法向、摩擦系数和物体上的外扳手。把接触分量变到同一物体系，按“力在前”拼接 G。",
    "求 Gf=−w，先查残差，再将零空间系数作为决策量，加入 fₙ≥0、‖fₜ‖≤μfₙ 和手指力矩界。以最小夹紧力或最大摩擦裕量选解，写清目标。",
    "平面对夹，物体重 10 N，每侧均分 5 N 切向力，μ=0.5。对称且无附加力矩时，每侧法向至少 10 N。此值恰在锥边界，没有抗扰余量。",
    "将一侧摩擦减半后复算。若仍给相同最小夹力，检查是否漏掉局部约束。这个例子只验证指定负载。"
   ]
  },
  {
   "t": "从螺旋轴到功率校验",
   "l": [
    "2.3.2",
    "2.4.2",
    "2.5.3",
    "3.2.2",
    "3.4.2"
   ],
   "a": [
    "零位记录单位轴方向、轴上点和工具位姿。转轴用 v=−ω×q，移动轴用单位平移与零角量。",
    "逐关节构造指数积。空间雅可比第 i 列由其前方各指数积的伴随作用得到。本体雅可比再乘 Ad 的逆。",
    "轴沿 z，穿过 (1,0,0) 时 v=(0,−1,0)。轴上点代回 v+ω×q 得零。偏离轴一米的点在单位角速度下速率为 1。",
    "选任意扳手与关节速度，比较两套坐标下的功率。误差优先检查上下三行、力矩参考点和速度定义。"
   ]
  },
  {
   "t": "非完整运动的回路试验",
   "l": [
    "7.2.2",
    "7.2.3",
    "8.2.3",
    "8.4.3"
   ],
   "a": [
    "先写 Pfaff 约束 A(q)q̇=0，在当前区域取零空间基，并验证 A gᵢ=0。",
    "从单位方形缩小到边长 ε 的矩形，积分四段流。使用一致的括号定义，并在图中标出绕行方向。",
    "对 ẋ₃=x₂u₁ 的链式系统，从原点沿正 x₁、正 x₂、负 x₁、负 x₂ 绕行，净增量为 −ε²。ε=0.2 时为 −0.04。",
    "换坐标后回到原系统重放输入。若约束残差或终态误差随离散步长缩小仍不下降，检查奇异变换与积分器。"
   ]
  }
 ]
};
