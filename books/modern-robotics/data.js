const bookData = {
 "meta": {
  "title": "现代机器人学",
  "original": "Modern Robotics: Mechanics, Planning, and Control",
  "authors": "Kevin M. Lynch · Frank C. Park",
  "year": "2019",
  "slug": "modern-robotics",
  "summary": "用同一套螺旋坐标推导运动、力和控制。沿着定位误差、关节限位、移动底盘三条线排查失败。依据 2019 年 12 月第一版更新预印本。",
  "skill": "solve-modern-robotics",
  "pub": "Cambridge University Press · 第一版更新预印本 2019-12-30 · ISBN 9781107156302",
  "pages": 644,
  "field": "机器人与运动控制"
 },
 "ch": {
  "1": {
   "id": "1",
   "t": "任务分解",
   "b": 1,
   "e": 10,
   "q": "把杯子放上架子需要哪些层次的验证？",
   "a": "把目标写成杯子的位姿和允许倾角，再用抓取变换得到工具目标。逆解只给出候选构型，还要规划到达路径和执行时间。",
   "r": "任务接口",
   "x": "给一个末端可达但杯底会碰桌沿的反例，检查碰撞模型是否包含负载。",
   "c": [
    "1"
   ],
   "g": 0,
   "toc": {
    "1": [
     "Preview",
     1,
     21
    ]
   }
  },
  "2": {
   "id": "2",
   "t": "构型空间",
   "b": 11,
   "e": 56,
   "q": "闭链自由度为何可能与计数公式不符？",
   "a": "独立坐标数减去约束雅可比的秩给出正则点附近的局部维数。通用计数默认约束独立。 连续转轴在圆周上两点相距 2°，可用 atan2(sinΔ,cosΔ) 求有符号短差。",
   "r": "独立约束 → 构型拓扑",
   "x": "限位轴的可行域可能是区间。跨越接缝前先查机械挡块。",
   "c": [
    "2.2",
    "2.3"
   ],
   "g": 0,
   "toc": {
    "2": [
     "Configuration Space",
     11,
     31
    ],
    "2.1": [
     "Degrees of Freedom of a Rigid Body",
     12,
     32
    ],
    "2.2": [
     "Degrees of Freedom of a Robot",
     15,
     35
    ],
    "2.2.1": [
     "Robot Joints",
     16,
     36
    ],
    "2.2.2": [
     "Grübler’s Formula",
     17,
     37
    ],
    "2.3": [
     "Configuration Space: Topology and Representation",
     23,
     43
    ],
    "2.3.1": [
     "Configuration Space Topology",
     23,
     43
    ],
    "2.3.2": [
     "Configuration Space Representation",
     25,
     45
    ],
    "2.4": [
     "Configuration and Velocity Constraints",
     28,
     48
    ],
    "2.5": [
     "Task Space and Workspace",
     32,
     52
    ],
    "2.6": [
     "Summary",
     36,
     56
    ],
    "2.7": [
     "Notes and References",
     37,
     57
    ],
    "2.8": [
     "Exercises",
     38,
     58
    ]
   }
  },
  "3": {
   "id": "3",
   "t": "刚体运动",
   "b": 57,
   "e": 134,
   "q": "本体速度怎样改写成空间速度？",
   "a": "设 T 把本体系坐标变到空间系，Vb 对应 T⁻¹Ṫ，Vs 对应 ṪT⁻¹。按角在前排列，Vs=(Rω,Rv+p×Rω)。 扳手按力矩、力排列。由功率 FsᵀVs=FbᵀVb 推出 Fb=Ad(T)ᵀFs。",
   "r": "伴随映射 → 扳手对偶",
   "x": "力的作用线过新原点时，新力矩中由该力产生的部分应为零。",
   "c": [
    "3.3",
    "3.4"
   ],
   "g": 2,
   "toc": {
    "3": [
     "Rigid-Body Motions",
     57,
     77
    ],
    "3.1": [
     "Rigid-Body Motions in the Plane",
     60,
     80
    ],
    "3.2": [
     "Rotations and Angular Velocities",
     66,
     86
    ],
    "3.2.1": [
     "Rotation Matrices",
     66,
     86
    ],
    "3.2.2": [
     "Angular Velocities",
     74,
     94
    ],
    "3.2.3": [
     "Exponential Coordinate Representation of Rotation",
     77,
     97
    ],
    "3.3": [
     "Rigid-Body Motions and Twists",
     87,
     107
    ],
    "3.3.1": [
     "Homogeneous Transformation Matrices",
     87,
     107
    ],
    "3.3.2": [
     "Twists",
     95,
     115
    ],
    "3.3.3": [
     "Exponential Coordinate Representation of Rigid-Body Motions",
     102,
     122
    ],
    "3.4": [
     "Wrenches",
     106,
     126
    ],
    "3.5": [
     "Summary",
     109,
     129
    ],
    "3.6": [
     "Software",
     111,
     131
    ],
    "3.7": [
     "Notes and References",
     113,
     133
    ],
    "3.8": [
     "Exercises",
     114,
     134
    ]
   }
  },
  "4": {
   "id": "4",
   "t": "正运动学",
   "b": 135,
   "e": 168,
   "q": "本体轴如何由零位空间轴得到？",
   "a": "零位位姿 M 固定，Bi=Ad(M⁻¹)Si。空间形式把 M 放在各指数右端，本体形式放左端，关节次序相同。",
   "r": "指数积",
   "x": "让两个不共轴的转动都非零再比对两种乘积。零位测试发现不了顺序错误。",
   "c": [
    "4.1"
   ],
   "g": 0,
   "toc": {
    "4": [
     "Forward Kinematics",
     135,
     155
    ],
    "4.1": [
     "Product of Exponentials Formula",
     138,
     158
    ],
    "4.1.1": [
     "First Formulation: Screw Axes in the Base Frame",
     139,
     159
    ],
    "4.1.2": [
     "Examples",
     141,
     161
    ],
    "4.1.3": [
     "Second Formulation: Screw Axes in the End-Effector Frame",
     146,
     166
    ],
    "4.2": [
     "The Universal Robot Description Format",
     150,
     170
    ],
    "4.3": [
     "Summary",
     156,
     176
    ],
    "4.4": [
     "Software",
     157,
     177
    ],
    "4.5": [
     "Notes and References",
     158,
     178
    ],
    "4.6": [
     "Exercises",
     158,
     178
    ]
   }
  },
  "5": {
   "id": "5",
   "t": "速度与静力学",
   "b": 169,
   "e": 216,
   "q": "为何空间雅可比第一列恒定？",
   "a": "第 i 个空间轴只受此前关节的变换影响。第一个轴固定在基座，其前缀变换是单位阵。 矩形矩阵没有行列式。判断秩是否低于该机构通常能达到的最大值，并分析丢失的任务方向。 在满行秩、单位关节速率球与单位力矩球的假设下，两个椭球主轴相同，半轴长度互为倒数。",
   "r": "空间雅可比 → 秩损失 → 速度椭球",
   "x": "单关节独立盒约束映射通常并非椭球。用实际限值复检。",
   "c": [
    "5.1",
    "5.3",
    "5.4"
   ],
   "g": 0,
   "toc": {
    "5": [
     "Velocity Kinematics and Statics",
     169,
     189
    ],
    "5.1": [
     "Manipulator Jacobian",
     176,
     196
    ],
    "5.1.1": [
     "Space Jacobian",
     176,
     196
    ],
    "5.1.2": [
     "Body Jacobian",
     181,
     201
    ],
    "5.1.3": [
     "Visualizing the Space and Body Jacobian",
     183,
     203
    ],
    "5.1.4": [
     "Relationship between the Space and Body Jacobian",
     185,
     205
    ],
    "5.1.5": [
     "Alternative Notions of the Jacobian",
     185,
     205
    ],
    "5.1.6": [
     "Looking Ahead to Inverse Velocity Kinematics",
     187,
     207
    ],
    "5.2": [
     "Statics of Open Chains",
     188,
     208
    ],
    "5.3": [
     "Singularity Analysis",
     189,
     209
    ],
    "5.4": [
     "Manipulability",
     194,
     214
    ],
    "5.5": [
     "Summary",
     198,
     218
    ],
    "5.6": [
     "Software",
     199,
     219
    ],
    "5.7": [
     "Notes and References",
     199,
     219
    ],
    "5.8": [
     "Exercises",
     200,
     220
    ]
   }
  },
  "6": {
   "id": "6",
   "t": "逆运动学",
   "b": 217,
   "e": 242,
   "q": "二连杆的两个肘形如何保留？",
   "a": "由目标半径求 c₂=(r²−l₁²−l₂²)/(2l₁l₂)，再用 atan2(±√(1−c₂²),c₂) 分别取角。 Vb=Log(T(q)⁻¹Td)∨ 表示本体误差。局部迭代用 Δq=Jb⁺Vb，更新后重算位姿。",
   "r": "逆解分支 → 本体逆解",
   "x": "分别报告角误差和位置误差。步长小也可能是奇异或限位造成的停滞。",
   "c": [
    "6.1",
    "6.2"
   ],
   "g": 0,
   "toc": {
    "6": [
     "Inverse Kinematics",
     217,
     237
    ],
    "6.1": [
     "Analytic Inverse Kinematics",
     219,
     239
    ],
    "6.1.2": [
     "Stanford-Type Arms",
     223,
     243
    ],
    "6.2": [
     "Numerical Inverse Kinematics",
     224,
     244
    ],
    "6.2.1": [
     "Newton–Raphson Method",
     225,
     245
    ],
    "6.2.2": [
     "Numerical Inverse Kinematics Algorithm",
     225,
     245
    ],
    "6.3": [
     "Inverse Velocity Kinematics",
     230,
     250
    ],
    "6.4": [
     "A Note on Closed Loops",
     232,
     252
    ],
    "6.5": [
     "Summary",
     233,
     253
    ],
    "6.6": [
     "Software",
     233,
     253
    ],
    "6.7": [
     "Notes and References",
     234,
     254
    ],
    "6.8": [
     "Exercises",
     234,
     254
    ]
   }
  },
  "7": {
   "id": "7",
   "t": "闭链",
   "b": 243,
   "e": 268,
   "q": "主动关节速度何时唯一决定被动速度？",
   "a": "对闭环约束求导得 Aₐq̇ₐ+Aₚq̇ₚ=0。Aₚ 方且可逆时可直接解，其他情形检查相容性和零空间。",
   "r": "闭链微分",
   "x": "代回完整环路并监视约束漂移。别在分支相交点沿用固定逆矩阵。",
   "c": [
    "7.2"
   ],
   "g": 0,
   "toc": {
    "7": [
     "Kinematics of Closed Chains",
     243,
     263
    ],
    "7.1": [
     "Inverse and Forward Kinematics",
     245,
     265
    ],
    "7.1.2": [
     "Stewart–Gough Platform",
     247,
     267
    ],
    "7.1.3": [
     "General Parallel Mechanisms",
     249,
     269
    ],
    "7.2": [
     "Differential Kinematics",
     250,
     270
    ],
    "7.2.1": [
     "Stewart–Gough Platform",
     250,
     270
    ],
    "7.2.2": [
     "General Parallel Mechanisms",
     252,
     272
    ],
    "7.3": [
     "Singularities",
     254,
     274
    ],
    "7.4": [
     "Summary",
     259,
     279
    ],
    "7.5": [
     "Notes and References",
     260,
     280
    ],
    "7.6": [
     "Exercises",
     261,
     281
    ]
   }
  },
  "8": {
   "id": "8",
   "t": "开链动力学",
   "b": 269,
   "e": 326,
   "q": "已知一条关节轨迹时如何求力矩？",
   "a": "由基座向末端传递速度、加速度，再由末端向基座回传惯性和负载扳手，各轴投影得到广义力。 零加速度调用得到偏置。消去速度、重力、外力后逐个施加单位加速度得到惯量阵的列，再解线性方程。",
   "r": "递推逆动力学 → 正动力学",
   "x": "把所得加速度送回原逆动力学。若力矩不符，查外载是否重复计入。",
   "c": [
    "8.3",
    "8.5"
   ],
   "g": 1,
   "toc": {
    "8": [
     "Dynamics of Open Chains",
     269,
     289
    ],
    "8.1": [
     "Lagrangian Formulation",
     270,
     290
    ],
    "8.1.1": [
     "Basic Concepts and Motivating Examples",
     270,
     290
    ],
    "8.1.2": [
     "General Formulation",
     275,
     295
    ],
    "8.1.3": [
     "Understanding the Mass Matrix",
     277,
     297
    ],
    "8.1.4": [
     "Lagrangian Dynamics vs. Newton–Euler Dynamics",
     279,
     299
    ],
    "8.2": [
     "Dynamics of a Single Rigid Body",
     281,
     301
    ],
    "8.2.1": [
     "Classical Formulation",
     281,
     301
    ],
    "8.2.2": [
     "Twist–Wrench Formulation",
     286,
     306
    ],
    "8.2.3": [
     "Dynamics in Other Frames",
     288,
     308
    ],
    "8.3": [
     "Newton–Euler Inverse Dynamics",
     289,
     309
    ],
    "8.3.1": [
     "Derivation",
     289,
     309
    ],
    "8.3.2": [
     "Newton-Euler Inverse Dynamics Algorithm",
     292,
     312
    ],
    "8.4": [
     "Dynamic Equations in Closed Form",
     293,
     313
    ],
    "8.5": [
     "Forward Dynamics of Open Chains",
     296,
     316
    ],
    "8.6": [
     "Dynamics in the Task Space",
     298,
     318
    ],
    "8.7": [
     "Constrained Dynamics",
     299,
     319
    ],
    "8.8": [
     "Robot Dynamics in the URDF",
     305,
     325
    ],
    "8.9": [
     "Actuation, Gearing, and Friction",
     305,
     325
    ],
    "8.9.1": [
     "DC Motors and Gearing",
     307,
     327
    ],
    "8.9.2": [
     "Apparent Inertia",
     311,
     331
    ],
    "8.9.3": [
     "Newton–Euler Inverse Dynamics Algorithm Accounting for Motor Inertias and Gearing",
     313,
     333
    ],
    "8.9.4": [
     "Friction",
     315,
     335
    ],
    "8.9.5": [
     "Joint and Link Flexibility",
     316,
     336
    ],
    "8.10": [
     "Summary",
     316,
     336
    ],
    "8.11": [
     "Software",
     320,
     340
    ],
    "8.12": [
     "Notes and References",
     322,
     342
    ],
    "8.13": [
     "Exercises",
     323,
     343
    ]
   }
  },
  "9": {
   "id": "9",
   "t": "轨迹生成",
   "b": 327,
   "e": 354,
   "q": "末端原点一定沿直线插值吗？",
   "a": "T(s)=T₀ exp(s log(T₀⁻¹T₁)) 在刚体群上沿恒定螺旋运动。要求直线时单独做位置线性插值与姿态插值。 代入 q̈=q′s̈+q″ṡ² 后，各轴力矩界给出 s̈ 的上下界。把所有区间取交。",
   "r": "螺旋插值 → 路径限时",
   "x": "若某轴 s̈ 的系数为零，直接检查余项是否越界，不做除法。",
   "c": [
    "9.2",
    "9.4"
   ],
   "g": 1,
   "toc": {
    "9": [
     "Trajectory Generation",
     327,
     347
    ],
    "9.1": [
     "Definitions",
     327,
     347
    ],
    "9.2": [
     "Point-to-Point Trajectories",
     328,
     348
    ],
    "9.2.1": [
     "Straight-Line Paths",
     328,
     348
    ],
    "9.2.2": [
     "Time Scaling a Straight-Line Path",
     330,
     350
    ],
    "9.3": [
     "Polynomial Via Point Trajectories",
     336,
     356
    ],
    "9.4": [
     "Time-Optimal Time Scaling",
     338,
     358
    ],
    "9.4.1": [
     "The (s, ṡ) Phase Plane",
     341,
     361
    ],
    "9.4.2": [
     "The Time-Scaling Algorithm",
     343,
     363
    ],
    "9.4.3": [
     "A Variation on the Time-Scaling Algorithm",
     344,
     364
    ],
    "9.4.4": [
     "Assumptions and Caveats",
     346,
     366
    ],
    "9.5": [
     "Summary",
     347,
     367
    ],
    "9.6": [
     "Software",
     348,
     368
    ],
    "9.7": [
     "Notes and References",
     349,
     369
    ],
    "9.8": [
     "Exercises",
     350,
     370
    ]
   }
  },
  "10": {
   "id": "10",
   "t": "运动规划",
   "b": 355,
   "e": 404,
   "q": "为什么无碰撞采样点仍会生成碰撞路径？",
   "a": "PRM 的边或 RRT 的扩展都要经局部规划器验证。构型可行只说明端点可行。",
   "r": "采样规划",
   "x": "在窄通道缩小边检测间隔，平滑后再验证整条路径。",
   "c": [
    "10.5"
   ],
   "g": 0,
   "toc": {
    "10": [
     "Motion Planning",
     355,
     375
    ],
    "10.1": [
     "Overview of Motion Planning",
     355,
     375
    ],
    "10.1.1": [
     "Types of Motion Planning Problems",
     356,
     376
    ],
    "10.1.2": [
     "Properties of Motion Planners",
     357,
     377
    ],
    "10.1.3": [
     "Motion Planning Methods",
     358,
     378
    ],
    "10.2": [
     "Foundations",
     360,
     380
    ],
    "10.2.1": [
     "Configuration Space Obstacles",
     360,
     380
    ],
    "10.2.2": [
     "Distance to Obstacles and Collision Detection",
     364,
     384
    ],
    "10.2.3": [
     "Graphs and Trees",
     366,
     386
    ],
    "10.2.4": [
     "Graph Search",
     367,
     387
    ],
    "10.3": [
     "Complete Path Planners",
     370,
     390
    ],
    "10.4": [
     "Grid Methods",
     371,
     391
    ],
    "10.4.1": [
     "Multi-Resolution Grid Representation",
     374,
     394
    ],
    "10.4.2": [
     "Grid Methods with Motion Constraints",
     375,
     395
    ],
    "10.5": [
     "Sampling Methods",
     380,
     400
    ],
    "10.5.1": [
     "The RRT Algorithm",
     381,
     401
    ],
    "10.5.2": [
     "The PRM Algorithm",
     386,
     406
    ],
    "10.6": [
     "Virtual Potential Fields",
     388,
     408
    ],
    "10.6.1": [
     "A Point in C-space",
     388,
     408
    ],
    "10.6.2": [
     "Navigation Functions",
     391,
     411
    ],
    "10.6.3": [
     "Workspace Potential",
     392,
     412
    ],
    "10.6.4": [
     "Wheeled Mobile Robots",
     393,
     413
    ],
    "10.6.5": [
     "Use of Potential Fields in Planners",
     394,
     414
    ],
    "10.7": [
     "Nonlinear Optimization",
     394,
     414
    ],
    "10.8": [
     "Smoothing",
     396,
     416
    ],
    "10.9": [
     "Summary",
     396,
     416
    ],
    "10.10": [
     "Notes and References",
     399,
     419
    ],
    "10.11": [
     "Exercises",
     400,
     420
    ]
   }
  },
  "11": {
   "id": "11",
   "t": "机器人控制",
   "b": 405,
   "e": 462,
   "q": "理想模型为何能让误差像二阶系统？",
   "a": "把期望加速度加上比例和微分纠偏作为虚拟输入，用逆动力学求执行力矩。在模型精确且无饱和时可消去耦合项。 在约束允许的切向跟踪速度，在受限法向调接触力。由约束及动力学构造投影。",
   "r": "计算力矩 → 混合控制",
   "x": "先确定接触是否成立。失去接触时不要继续无界积累力误差。",
   "c": [
    "11.4",
    "11.6"
   ],
   "g": 1,
   "toc": {
    "11": [
     "Robot Control",
     405,
     425
    ],
    "11.1": [
     "Control System Overview",
     406,
     426
    ],
    "11.2": [
     "Error Dynamics",
     407,
     427
    ],
    "11.2.1": [
     "Error Response",
     408,
     428
    ],
    "11.2.2": [
     "Linear Error Dynamics",
     408,
     428
    ],
    "11.3": [
     "Motion Control with Velocity Inputs",
     415,
     435
    ],
    "11.3.1": [
     "Motion Control of a Single Joint",
     416,
     436
    ],
    "11.3.2": [
     "Motion Control of a Multi-joint Robot",
     420,
     440
    ],
    "11.3.3": [
     "Task-Space Motion Control",
     421,
     441
    ],
    "11.4": [
     "Motion Control with Torque or Force Inputs",
     422,
     442
    ],
    "11.4.1": [
     "Motion Control of a Single Joint",
     423,
     443
    ],
    "11.4.2": [
     "Motion Control of a Multi-joint Robot",
     431,
     451
    ],
    "11.4.3": [
     "Task-Space Motion Control",
     435,
     455
    ],
    "11.5": [
     "Force Control",
     436,
     456
    ],
    "11.6": [
     "Hybrid Motion–Force Control",
     439,
     459
    ],
    "11.6.1": [
     "Natural and Artificial Constraints",
     439,
     459
    ],
    "11.6.2": [
     "A Hybrid Motion–Force Controller",
     441,
     461
    ],
    "11.7": [
     "Impedance Control",
     443,
     463
    ],
    "11.7.1": [
     "Impedance-Control Algorithm",
     445,
     465
    ],
    "11.7.2": [
     "Admittance-Control Algorithm",
     446,
     466
    ],
    "11.8": [
     "Low-Level Joint Force/Torque Control",
     447,
     467
    ],
    "11.9": [
     "Other Topics",
     450,
     470
    ],
    "11.10": [
     "Summary",
     451,
     471
    ],
    "11.11": [
     "Software",
     453,
     473
    ],
    "11.12": [
     "Notes and References",
     454,
     474
    ],
    "11.13": [
     "Exercises",
     455,
     475
    ]
   }
  },
  "12": {
   "id": "12",
   "t": "抓取与操作",
   "b": 463,
   "e": 514,
   "q": "接触能平衡重力就足够了吗？",
   "a": "力闭合要求允许接触扳手的正组合覆盖整个任务扳手空间。抵消重力只验证一个方向。",
   "r": "力闭合",
   "x": "对摩擦锥作内接近似时，近似判定失败不能直接否定真实锥。",
   "c": [
    "12.2"
   ],
   "g": 2,
   "toc": {
    "12": [
     "Grasping and Manipulation",
     463,
     483
    ],
    "12.1": [
     "Contact Kinematics",
     465,
     485
    ],
    "12.1.1": [
     "First-Order Analysis of a Single Contact",
     465,
     485
    ],
    "12.1.2": [
     "Contact Types: Rolling, Sliding, and Breaking Free",
     467,
     487
    ],
    "12.1.3": [
     "Multiple Contacts",
     470,
     490
    ],
    "12.1.4": [
     "Collections of Bodies",
     474,
     494
    ],
    "12.1.5": [
     "Other Types of Contacts",
     474,
     494
    ],
    "12.1.6": [
     "Planar Graphical Methods",
     475,
     495
    ],
    "12.1.7": [
     "Form Closure",
     480,
     500
    ],
    "12.2": [
     "Contact Forces and Friction",
     486,
     506
    ],
    "12.2.1": [
     "Friction",
     486,
     506
    ],
    "12.2.2": [
     "Planar Graphical Methods",
     489,
     509
    ],
    "12.2.3": [
     "Force Closure",
     491,
     511
    ],
    "12.2.4": [
     "Duality of Force and Motion Freedoms",
     496,
     516
    ],
    "12.3": [
     "Manipulation",
     496,
     516
    ],
    "12.4": [
     "Summary",
     503,
     523
    ],
    "12.5": [
     "Notes and References",
     505,
     525
    ],
    "12.6": [
     "Exercises",
     506,
     526
    ]
   }
  },
  "13": {
   "id": "13",
   "t": "轮式移动机器人",
   "b": 515,
   "e": 566,
   "q": "差速车为何能够侧方停车？",
   "a": "车体瞬时横向速度为零。前进与转向的不同次序产生不同净位移，多段可行运动可以完成横移。 用轮角增量得到车体扭量增量，在短时恒扭量假设下取指数，再右乘到世界位姿。 把轮速映射为车体速度，再通过伴随变换表达在末端系，与机械臂本体雅可比水平拼接。",
   "r": "非完整底盘 → 轮式里程计 → 移动操作",
   "x": "冻结其中一组速度，分别与底盘单动和关节单动的差分对照。",
   "c": [
    "13.3",
    "13.4",
    "13.5"
   ],
   "g": 2,
   "toc": {
    "13": [
     "Wheeled Mobile Robots",
     515,
     535
    ],
    "13.1": [
     "Types of Wheeled Mobile Robots",
     516,
     536
    ],
    "13.2": [
     "Omnidirectional Wheeled Mobile Robots",
     517,
     537
    ],
    "13.2.1": [
     "Modeling",
     517,
     537
    ],
    "13.2.2": [
     "Motion Planning",
     522,
     542
    ],
    "13.2.3": [
     "Feedback Control",
     522,
     542
    ],
    "13.3": [
     "Nonholonomic Wheeled Mobile Robots",
     522,
     542
    ],
    "13.3.1": [
     "Modeling",
     523,
     543
    ],
    "13.3.2": [
     "Controllability",
     530,
     550
    ],
    "13.3.3": [
     "Motion Planning",
     539,
     559
    ],
    "13.3.4": [
     "Feedback Control",
     544,
     564
    ],
    "13.4": [
     "Odometry",
     548,
     568
    ],
    "13.5": [
     "Mobile Manipulation",
     550,
     570
    ],
    "13.6": [
     "Summary",
     554,
     574
    ],
    "13.7": [
     "Notes and References",
     556,
     576
    ],
    "13.8": [
     "Exercises",
     557,
     577
    ]
   }
  },
  "A": {
   "id": "A",
   "t": "公式索引",
   "b": 567,
   "e": 576,
   "q": "如何快速排除伴随公式抄反？",
   "a": "从 T 的映射方向和速度定义恢复共轭关系，再确定哪侧取逆。",
   "r": "公式选取",
   "x": "用纯平移且角速度非零的例子检测叉乘项。",
   "c": [
    "A"
   ],
   "g": 0,
   "toc": {
    "A": [
     "Summary of Useful Formulas",
     567,
     587
    ]
   }
  },
  "B": {
   "id": "B",
   "t": "旋转的其他表示",
   "b": 577,
   "e": 586,
   "q": "相邻四元数相差一个负号会怎样？",
   "a": "q 与 −q 代表同一姿态。按短弧插值前，可在内积为负时将第二个四元数取反。",
   "r": "单位四元数",
   "x": "先归一化，并确认标量分量的位置。",
   "c": [
    "B.3"
   ],
   "g": 0,
   "toc": {
    "B": [
     "Other Representations of Rotations",
     577,
     597
    ],
    "B.1": [
     "Euler Angles",
     577,
     597
    ],
    "B.1.1": [
     "Algorithm for Computing the ZYX Euler Angles",
     579,
     599
    ],
    "B.1.2": [
     "Other Euler Angle Representations",
     579,
     599
    ],
    "B.2": [
     "Roll–Pitch–Yaw Angles",
     582,
     602
    ],
    "B.3": [
     "Unit Quaternions",
     583,
     603
    ],
    "B.4": [
     "Cayley–Rodrigues Parameters",
     584,
     604
    ]
   }
  },
  "C": {
   "id": "C",
   "t": "连杆参数",
   "b": 587,
   "e": 598,
   "q": "怎样核对连杆表和螺旋轴模型？",
   "a": "先用连杆表求零位和各轴在基座下的位置方向，再构造空间螺旋轴。",
   "r": "两种建模法",
   "x": "选多组非零角度比较 T，并确保工具偏置只乘一次。",
   "c": [
    "C.5"
   ],
   "g": 0,
   "toc": {
    "C": [
     "Denavit–Hartenberg Parameters",
     587,
     607
    ],
    "C.1": [
     "Assigning Link Frames",
     587,
     607
    ],
    "C.2": [
     "Why Four Parameters are Sufficient",
     591,
     611
    ],
    "C.3": [
     "Manipulator Forward Kinematics",
     592,
     612
    ],
    "C.4": [
     "Examples",
     593,
     613
    ],
    "C.5": [
     "Relation Between the PoE and D–H Representations",
     595,
     615
    ],
    "C.6": [
     "A Final Comparison",
     597,
     617
    ]
   }
  },
  "D": {
   "id": "D",
   "t": "约束优化",
   "b": 599,
   "e": 600,
   "q": "等式约束怎样影响最优点的梯度？",
   "a": "约束正则时，局部最优点的目标梯度位于约束梯度张成的空间。",
   "r": "乘子法",
   "x": "联立驻点与可行性方程，再判断是否为极小值。",
   "c": [
    "D"
   ],
   "g": 0,
   "toc": {
    "D": [
     "Optimization and Lagrange Multipliers",
     599,
     619
    ]
   }
  }
 },
 "c": {
  "1": {
   "i": "1",
   "k": "1",
   "t": "任务接口",
   "en": "Preview",
   "q": "把杯子放上架子需要哪些层次的验证？",
   "a": "把目标写成杯子的位姿和允许倾角，再用抓取变换得到工具目标。逆解只给出候选构型，还要规划到达路径和执行时间。",
   "w": "给一个末端可达但杯底会碰桌沿的反例，检查碰撞模型是否包含负载。",
   "b": 1,
   "p": 21,
   "l": [
    "D",
    "2.2"
   ]
  },
  "2.2": {
   "i": "2.2",
   "k": "2",
   "t": "独立约束",
   "en": "Degrees of Freedom of a Robot",
   "q": "闭链自由度为何可能与计数公式不符？",
   "a": "独立坐标数减去约束雅可比的秩给出正则点附近的局部维数。通用计数默认约束独立。",
   "w": "在特殊构型重新算秩。瞬时可动的方向也可能无法积分成有限运动。",
   "b": 15,
   "p": 35,
   "l": [
    "2.3",
    "1"
   ]
  },
  "2.3": {
   "i": "2.3",
   "k": "2",
   "t": "构型拓扑",
   "en": "Configuration Space: Topology and Representation",
   "q": "转角从 179° 到 −179° 应走多远？",
   "a": "连续转轴在圆周上两点相距 2°，可用 atan2(sinΔ,cosΔ) 求有符号短差。",
   "w": "限位轴的可行域可能是区间。跨越接缝前先查机械挡块。",
   "b": 23,
   "p": 43,
   "l": [
    "2.2",
    "3.3"
   ]
  },
  "3.3": {
   "i": "3.3",
   "k": "3",
   "t": "伴随映射",
   "en": "Rigid-Body Motions and Twists",
   "q": "本体速度怎样改写成空间速度？",
   "a": "设 T 把本体系坐标变到空间系，Vb 对应 T⁻¹Ṫ，Vs 对应 ṪT⁻¹。按角在前排列，Vs=(Rω,Rv+p×Rω)。",
   "w": "本书角量在前，和 Murray 书的排列相反。空间线量通常不等于工具原点速度。",
   "b": 87,
   "p": 107,
   "l": [
    "3.4",
    "13.3",
    "13.4",
    "13.5",
    "12.2"
   ]
  },
  "3.4": {
   "i": "3.4",
   "k": "3",
   "t": "扳手对偶",
   "en": "Wrenches",
   "q": "换坐标时力矩需要平移项吗？",
   "a": "扳手按力矩、力排列。由功率 FsᵀVs=FbᵀVb 推出 Fb=Ad(T)ᵀFs。",
   "w": "力的作用线过新原点时，新力矩中由该力产生的部分应为零。",
   "b": 106,
   "p": 126,
   "l": [
    "3.3",
    "13.3",
    "13.4",
    "13.5",
    "12.2"
   ]
  },
  "4.1": {
   "i": "4.1",
   "k": "4",
   "t": "指数积",
   "en": "Product of Exponentials Formula",
   "q": "本体轴如何由零位空间轴得到？",
   "a": "零位位姿 M 固定，Bi=Ad(M⁻¹)Si。空间形式把 M 放在各指数右端，本体形式放左端，关节次序相同。",
   "w": "让两个不共轴的转动都非零再比对两种乘积。零位测试发现不了顺序错误。",
   "b": 138,
   "p": 158,
   "l": [
    "5.1",
    "6.1",
    "6.2",
    "5.3",
    "3.4"
   ]
  },
  "5.1": {
   "i": "5.1",
   "k": "5",
   "t": "空间雅可比",
   "en": "Manipulator Jacobian",
   "q": "为何空间雅可比第一列恒定？",
   "a": "第 i 个空间轴只受此前关节的变换影响。第一个轴固定在基座，其前缀变换是单位阵。",
   "w": "在两个构型用 log(T新 T旧⁻¹)/Δθ 检验各列，先将矩阵还原为六向量。",
   "b": 176,
   "p": 196,
   "l": [
    "5.3",
    "5.4",
    "4.1",
    "6.1",
    "6.2"
   ]
  },
  "5.3": {
   "i": "5.3",
   "k": "5",
   "t": "秩损失",
   "en": "Singularity Analysis",
   "q": "四轴臂的六行雅可比行列式能判奇异吗？",
   "a": "矩形矩阵没有行列式。判断秩是否低于该机构通常能达到的最大值，并分析丢失的任务方向。",
   "w": "混合角速度和线速度时，特征长度会影响奇异值的相对大小。",
   "b": 189,
   "p": 209,
   "l": [
    "5.1",
    "5.4",
    "4.1",
    "6.1",
    "6.2"
   ]
  },
  "5.4": {
   "i": "5.4",
   "k": "5",
   "t": "速度椭球",
   "en": "Manipulability",
   "q": "为何最大速度方向可能是弱力方向？",
   "a": "在满行秩、单位关节速率球与单位力矩球的假设下，两个椭球主轴相同，半轴长度互为倒数。",
   "w": "单关节独立盒约束映射通常并非椭球。用实际限值复检。",
   "b": 194,
   "p": 214,
   "l": [
    "5.1",
    "5.3",
    "6.1"
   ]
  },
  "6.1": {
   "i": "6.1",
   "k": "6",
   "t": "逆解分支",
   "en": "Analytic Inverse Kinematics",
   "q": "二连杆的两个肘形如何保留？",
   "a": "由目标半径求 c₂=(r²−l₁²−l₂²)/(2l₁l₂)，再用 atan2(±√(1−c₂²),c₂) 分别取角。",
   "w": "明显超出 [−1,1] 表示不可达。仅对数值舍入作夹紧。",
   "b": 219,
   "p": 239,
   "l": [
    "6.2",
    "4.1",
    "5.1",
    "5.3",
    "5.4"
   ]
  },
  "6.2": {
   "i": "6.2",
   "k": "6",
   "t": "本体逆解",
   "en": "Numerical Inverse Kinematics",
   "q": "目标误差应配哪一种雅可比？",
   "a": "Vb=Log(T(q)⁻¹Td)∨ 表示本体误差。局部迭代用 Δq=Jb⁺Vb，更新后重算位姿。",
   "w": "分别报告角误差和位置误差。步长小也可能是奇异或限位造成的停滞。",
   "b": 224,
   "p": 244,
   "l": [
    "6.1",
    "4.1",
    "5.1",
    "5.3",
    "7.2"
   ]
  },
  "7.2": {
   "i": "7.2",
   "k": "7",
   "t": "闭链微分",
   "en": "Differential Kinematics",
   "q": "主动关节速度何时唯一决定被动速度？",
   "a": "对闭环约束求导得 Aₐq̇ₐ+Aₚq̇ₚ=0。Aₚ 方且可逆时可直接解，其他情形检查相容性和零空间。",
   "w": "代回完整环路并监视约束漂移。别在分支相交点沿用固定逆矩阵。",
   "b": 250,
   "p": 270,
   "l": [
    "6.2",
    "8.3"
   ]
  },
  "8.3": {
   "i": "8.3",
   "k": "8",
   "t": "递推逆动力学",
   "en": "Newton–Euler Inverse Dynamics",
   "q": "已知一条关节轨迹时如何求力矩？",
   "a": "由基座向末端传递速度、加速度，再由末端向基座回传惯性和负载扳手，各轴投影得到广义力。",
   "w": "令速度加速度为零，先核对重力和外载力矩的符号。",
   "b": 289,
   "p": 309,
   "l": [
    "8.5",
    "9.2",
    "9.4",
    "11.4",
    "7.2"
   ]
  },
  "8.5": {
   "i": "8.5",
   "k": "8",
   "t": "正动力学",
   "en": "Forward Dynamics of Open Chains",
   "q": "逆动力学程序如何帮助求加速度？",
   "a": "零加速度调用得到偏置。消去速度、重力、外力后逐个施加单位加速度得到惯量阵的列，再解线性方程。",
   "w": "把所得加速度送回原逆动力学。若力矩不符，查外载是否重复计入。",
   "b": 296,
   "p": 316,
   "l": [
    "8.3",
    "9.2",
    "9.4",
    "11.4"
   ]
  },
  "9.2": {
   "i": "9.2",
   "k": "9",
   "t": "螺旋插值",
   "en": "Point-to-Point Trajectories",
   "q": "末端原点一定沿直线插值吗？",
   "a": "T(s)=T₀ exp(s log(T₀⁻¹T₁)) 在刚体群上沿恒定螺旋运动。要求直线时单独做位置线性插值与姿态插值。",
   "w": "取绕偏置轴旋转的中点，比较它与两端位置的算术平均。",
   "b": 328,
   "p": 348,
   "l": [
    "9.4",
    "8.3",
    "8.5",
    "11.4"
   ]
  },
  "9.4": {
   "i": "9.4",
   "k": "9",
   "t": "路径限时",
   "en": "Time-Optimal Time Scaling",
   "q": "固定路径上哪些变量决定可行加速度？",
   "a": "代入 q̈=q′s̈+q″ṡ² 后，各轴力矩界给出 s̈ 的上下界。把所有区间取交。",
   "w": "若某轴 s̈ 的系数为零，直接检查余项是否越界，不做除法。",
   "b": 338,
   "p": 358,
   "l": [
    "9.2",
    "8.3",
    "8.5",
    "11.4",
    "10.5"
   ]
  },
  "10.5": {
   "i": "10.5",
   "k": "10",
   "t": "采样规划",
   "en": "Sampling Methods",
   "q": "为什么无碰撞采样点仍会生成碰撞路径？",
   "a": "PRM 的边或 RRT 的扩展都要经局部规划器验证。构型可行只说明端点可行。",
   "w": "在窄通道缩小边检测间隔，平滑后再验证整条路径。",
   "b": 380,
   "p": 400,
   "l": [
    "9.4",
    "11.4"
   ]
  },
  "11.4": {
   "i": "11.4",
   "k": "11",
   "t": "计算力矩",
   "en": "Motion Control with Torque or Force Inputs",
   "q": "理想模型为何能让误差像二阶系统？",
   "a": "把期望加速度加上比例和微分纠偏作为虚拟输入，用逆动力学求执行力矩。在模型精确且无饱和时可消去耦合项。",
   "w": "以非零负载误差重放。实际闭环不再精确解耦。",
   "b": 422,
   "p": 442,
   "l": [
    "11.6",
    "9.2",
    "9.4",
    "8.3",
    "8.5"
   ]
  },
  "11.6": {
   "i": "11.6",
   "k": "11",
   "t": "混合控制",
   "en": "Hybrid Motion–Force Control",
   "q": "沿墙擦拭应分配哪些任务？",
   "a": "在约束允许的切向跟踪速度，在受限法向调接触力。由约束及动力学构造投影。",
   "w": "先确定接触是否成立。失去接触时不要继续无界积累力误差。",
   "b": 439,
   "p": 459,
   "l": [
    "11.4",
    "12.2"
   ]
  },
  "12.2": {
   "i": "12.2",
   "k": "12",
   "t": "力闭合",
   "en": "Contact Forces and Friction",
   "q": "接触能平衡重力就足够了吗？",
   "a": "力闭合要求允许接触扳手的正组合覆盖整个任务扳手空间。抵消重力只验证一个方向。",
   "w": "对摩擦锥作内接近似时，近似判定失败不能直接否定真实锥。",
   "b": 486,
   "p": 506,
   "l": [
    "13.3",
    "13.4",
    "13.5",
    "3.3",
    "3.4"
   ]
  },
  "13.3": {
   "i": "13.3",
   "k": "13",
   "t": "非完整底盘",
   "en": "Nonholonomic Wheeled Mobile Robots",
   "q": "差速车为何能够侧方停车？",
   "a": "车体瞬时横向速度为零。前进与转向的不同次序产生不同净位移，多段可行运动可以完成横移。",
   "w": "在每段车体坐标下检查横向残差，不能只检查起点终点。",
   "b": 522,
   "p": 542,
   "l": [
    "13.4",
    "13.5",
    "3.3",
    "3.4",
    "12.2"
   ]
  },
  "13.4": {
   "i": "13.4",
   "k": "13",
   "t": "轮式里程计",
   "en": "Odometry",
   "q": "转弯时为什么要积分刚体增量？",
   "a": "用轮角增量得到车体扭量增量，在短时恒扭量假设下取指数，再右乘到世界位姿。",
   "w": "直进、原地转动、恒曲率三条轨迹分开验算。轮滑会引入系统偏差。",
   "b": 548,
   "p": 568,
   "l": [
    "13.3",
    "13.5",
    "3.3",
    "3.4",
    "12.2"
   ]
  },
  "13.5": {
   "i": "13.5",
   "k": "13",
   "t": "移动操作",
   "en": "Mobile Manipulation",
   "q": "底盘与机械臂两块雅可比能直接拼吗？",
   "a": "把轮速映射为车体速度，再通过伴随变换表达在末端系，与机械臂本体雅可比水平拼接。",
   "w": "冻结其中一组速度，分别与底盘单动和关节单动的差分对照。",
   "b": 550,
   "p": 570,
   "l": [
    "13.3",
    "13.4",
    "3.3",
    "3.4",
    "12.2"
   ]
  },
  "A": {
   "i": "A",
   "k": "A",
   "t": "公式选取",
   "en": "Summary of Useful Formulas",
   "q": "如何快速排除伴随公式抄反？",
   "a": "从 T 的映射方向和速度定义恢复共轭关系，再确定哪侧取逆。",
   "w": "用纯平移且角速度非零的例子检测叉乘项。",
   "b": 567,
   "p": 587,
   "l": [
    "13.5",
    "B.3"
   ]
  },
  "B.3": {
   "i": "B.3",
   "k": "B",
   "t": "单位四元数",
   "en": "Unit Quaternions",
   "q": "相邻四元数相差一个负号会怎样？",
   "a": "q 与 −q 代表同一姿态。按短弧插值前，可在内积为负时将第二个四元数取反。",
   "w": "先归一化，并确认标量分量的位置。",
   "b": 583,
   "p": 603,
   "l": [
    "A",
    "C.5"
   ]
  },
  "C.5": {
   "i": "C.5",
   "k": "C",
   "t": "两种建模法",
   "en": "Relation Between the PoE and D–H Representations",
   "q": "怎样核对连杆表和螺旋轴模型？",
   "a": "先用连杆表求零位和各轴在基座下的位置方向，再构造空间螺旋轴。",
   "w": "选多组非零角度比较 T，并确保工具偏置只乘一次。",
   "b": 595,
   "p": 615,
   "l": [
    "B.3",
    "D"
   ]
  },
  "D": {
   "i": "D",
   "k": "D",
   "t": "乘子法",
   "en": "Optimization and Lagrange Multipliers",
   "q": "等式约束怎样影响最优点的梯度？",
   "a": "约束正则时，局部最优点的目标梯度位于约束梯度张成的空间。",
   "w": "联立驻点与可行性方程，再判断是否为极小值。",
   "b": 599,
   "p": 619,
   "l": [
    "C.5",
    "1"
   ]
  }
 },
 "g": [
  {
   "t": "从工具位姿反求关节角",
   "l": [
    "4.1",
    "5.1",
    "6.1",
    "6.2",
    "5.3"
   ],
   "a": [
    "输入零位、关节轴、目标、限位和当前构型。先固定角在前的排列。",
    "有解析分支就逐个正解回代。一般机构用本体误差迭代，奇异附近用阻尼最小二乘并缩短步长。",
    "平面两杆各 1 m，目标 (1,1) m，只约束位置。c₂=0，两个解为 (0°,90°) 与 (90°,−90°)。",
    "若第二轴只能在 0° 至 120°，只剩第一解。目标改成 (2.1,0) 则超出臂展，报告不可达。"
   ]
  },
  {
   "t": "从几何路径到执行力矩",
   "l": [
    "9.2",
    "9.4",
    "8.3",
    "8.5",
    "11.4"
   ],
   "a": [
    "先选路径。若工具要沿直线过孔，分别处理位置和姿态，再连续追踪逆解。",
    "取路径的一、二阶导数，映射到关节加速度，逐点求所有执行器允许的路径加速度交集。",
    "某点两个关节分别要求 −2≤2s̈+1≤2 和 −1≤−s̈≤1，交集为 [−1,0.5]。",
    "区间为空时先降低该处速度重算。若静止也无法承载，延长时间不能消除重力或静载超限。"
   ]
  },
  {
   "t": "底盘同步抓取",
   "l": [
    "13.3",
    "13.4",
    "13.5",
    "3.3",
    "3.4",
    "12.2"
   ],
   "a": [
    "先给轮半径、轮距、车臂安装变换、轮速上限与抓取方向。用编码器增量估计基座位姿。",
    "求组合雅可比，按关节与轮速限值归一化分配速度。若超限，重新求解受限问题。",
    "轮半径 0.1 m、轮距 0.5 m，左右轮 2 和 4 rad/s，理想差速模型给出前向 0.3 m/s、偏航 0.4 rad/s。",
    "用相同轮速检查偏航归零。到达后另验接触力与力矩，运动学可达不能保证抓稳。"
   ]
  }
 ]
};
