const bookData = {
 "meta": {
  "title": "机器人学：建模、规划与控制",
  "original": "Robotics: Modelling, Planning and Control",
  "authors": "Bruno Siciliano · Lorenzo Sciavicco · Luigi Villani · Giuseppe Oriolo",
  "year": "2010",
  "slug": "robotics-modelling",
  "summary": "把运动学、驱动器、动力学、接触与视觉反馈放进同一条控制链。按所读版本版权页记录年份。",
  "skill": "design-robot-control",
  "pub": "Springer London · DOI 10.1007/978-1-84628-642-1",
  "pages": 644,
  "field": "机器人与运动控制"
 },
 "ch": {
  "1": {
   "id": "1",
   "t": "机器人系统",
   "b": 1,
   "e": 37,
   "q": "规划器给的轨迹能否直接驱动电机？",
   "a": "规划器描述期望运动，控制器用状态和模型生成控制量，驱动器还要受电流、电压及带宽限制。",
   "r": "模型边界",
   "x": "逐层标注接口单位。把位置参考误当力矩输入会完全改变闭环。",
   "c": [
    "1.5"
   ],
   "g": 0,
   "toc": {
    "1": [
     "Introduction",
     1,
     23
    ],
    "1.1": [
     "Robotics",
     1,
     23
    ],
    "1.2": [
     "Robot Mechanical Structure",
     3,
     25
    ],
    "1.2.1": [
     "Robot Manipulators",
     4,
     26
    ],
    "1.2.2": [
     "Mobile Robots",
     10,
     32
    ],
    "1.3": [
     "Industrial Robotics",
     15,
     37
    ],
    "1.4": [
     "Advanced Robotics",
     25,
     47
    ],
    "1.4.1": [
     "Field Robots",
     26,
     48
    ],
    "1.4.2": [
     "Service Robots",
     27,
     49
    ],
    "1.5": [
     "Robot Modelling, Planning and Control",
     29,
     51
    ],
    "1.5.1": [
     "Modelling",
     30,
     52
    ],
    "1.5.2": [
     "Planning",
     32,
     54
    ],
    "1.5.3": [
     "Control",
     32,
     54
    ]
   }
  },
  "2": {
   "id": "2",
   "t": "运动学",
   "b": 39,
   "e": 103,
   "q": "标准 DH 的相邻变换如何排列？",
   "a": "依次为 Rz(θᵢ) Tz(dᵢ) Tx(aᵢ) Rx(αᵢ)。转动关节改变 θ，移动关节改变 d。 将末端误差对参数线性化后堆叠回归矩阵。相近姿态提供的灵敏度方向可能近乎重复。",
   "r": "标准 DH → 几何标定",
   "x": "对列作尺度归一后看奇异值，再用未参与拟合的构型评价。",
   "c": [
    "2.8",
    "2.11"
   ],
   "g": 0,
   "toc": {
    "2": [
     "Kinematics",
     39,
     60
    ],
    "2.1": [
     "Pose of a Rigid Body",
     39,
     60
    ],
    "2.2": [
     "Rotation Matrix",
     40,
     61
    ],
    "2.2.1": [
     "Elementary Rotations",
     41,
     62
    ],
    "2.2.2": [
     "Representation of a Vector",
     42,
     63
    ],
    "2.2.3": [
     "Rotation of a Vector",
     44,
     65
    ],
    "2.3": [
     "Composition of Rotation Matrices",
     45,
     66
    ],
    "2.4": [
     "Euler Angles",
     48,
     69
    ],
    "2.4.1": [
     "ZYZ Angles",
     49,
     70
    ],
    "2.4.2": [
     "RPY Angles",
     51,
     72
    ],
    "2.5": [
     "Angle and Axis",
     52,
     73
    ],
    "2.6": [
     "Unit Quaternion",
     54,
     75
    ],
    "2.7": [
     "Homogeneous Transformations",
     56,
     77
    ],
    "2.8": [
     "Direct Kinematics",
     58,
     79
    ],
    "2.8.1": [
     "Open Chain",
     60,
     81
    ],
    "2.8.2": [
     "Denavit–Hartenberg Convention",
     61,
     82
    ],
    "2.8.3": [
     "Closed Chain",
     65,
     86
    ],
    "2.9": [
     "Kinematics of Typical Manipulator Structures",
     68,
     89
    ],
    "2.9.1": [
     "Three-link Planar Arm",
     69,
     90
    ],
    "2.9.2": [
     "Parallelogram Arm",
     70,
     91
    ],
    "2.9.3": [
     "Spherical Arm",
     72,
     93
    ],
    "2.9.4": [
     "Anthropomorphic Arm",
     73,
     94
    ],
    "2.9.5": [
     "Spherical Wrist",
     75,
     96
    ],
    "2.9.6": [
     "Stanford Manipulator",
     76,
     97
    ],
    "2.9.7": [
     "Anthropomorphic Arm with Spherical Wrist",
     77,
     98
    ],
    "2.9.8": [
     "DLR Manipulator",
     79,
     100
    ],
    "2.9.9": [
     "Humanoid Manipulator",
     81,
     102
    ],
    "2.10": [
     "Joint Space and Operational Space",
     83,
     104
    ],
    "2.10.1": [
     "Workspace",
     85,
     106
    ],
    "2.10.2": [
     "Kinematic Redundancy",
     87,
     108
    ],
    "2.11": [
     "Kinematic Calibration",
     88,
     109
    ],
    "2.12": [
     "Inverse Kinematics Problem",
     90,
     111
    ],
    "2.12.1": [
     "Solution of Three-link Planar Arm",
     91,
     112
    ],
    "2.12.2": [
     "Solution of Manipulators with Spherical Wrist",
     94,
     115
    ],
    "2.12.3": [
     "Solution of Spherical Arm",
     95,
     116
    ],
    "2.12.4": [
     "Solution of Anthropomorphic Arm",
     96,
     117
    ],
    "2.12.5": [
     "Solution of Spherical Wrist",
     99,
     120
    ]
   }
  },
  "3": {
   "id": "3",
   "t": "微分运动学与静力学",
   "b": 105,
   "e": 160,
   "q": "如何让机械臂做主任务时远离限位？",
   "a": "使用 q̇=J⁺v+(I−J⁺J)z。令 z 指向关节代价下降方向，零空间投影使其不改瞬时主任务。 几何雅可比输出角速度。解析雅可比输出所选姿态参数的导数，两者通过依赖当前姿态的矩阵联系。 离散积分和模型误差累积。对位置任务可把 vᵈ+K(xᵈ−x) 作为速度指令，理想满行秩时误差满足 ė=−Ke。",
   "r": "冗余分配 → 解析雅可比 → 闭环逆运动学",
   "x": "用显式欧拉时，标量正增益还需满足 0<hK<2 才能保持该线性误差模型稳定。",
   "c": [
    "3.4",
    "3.6",
    "3.7"
   ],
   "g": 0,
   "toc": {
    "3": [
     "Differential Kinematics and Statics",
     105,
     125
    ],
    "3.1": [
     "Geometric Jacobian",
     105,
     125
    ],
    "3.1.1": [
     "Derivative of a Rotation Matrix",
     106,
     126
    ],
    "3.1.2": [
     "Link Velocities",
     108,
     128
    ],
    "3.1.3": [
     "Jacobian Computation",
     111,
     131
    ],
    "3.2": [
     "Jacobian of Typical Manipulator Structures",
     113,
     133
    ],
    "3.2.1": [
     "Three-link Planar Arm",
     113,
     133
    ],
    "3.2.2": [
     "Anthropomorphic Arm",
     114,
     134
    ],
    "3.2.3": [
     "Stanford Manipulator",
     115,
     135
    ],
    "3.3": [
     "Kinematic Singularities",
     116,
     136
    ],
    "3.3.1": [
     "Singularity Decoupling",
     117,
     137
    ],
    "3.3.2": [
     "Wrist Singularities",
     119,
     139
    ],
    "3.3.3": [
     "Arm Singularities",
     119,
     139
    ],
    "3.4": [
     "Analysis of Redundancy",
     121,
     141
    ],
    "3.5": [
     "Inverse Differential Kinematics",
     123,
     143
    ],
    "3.5.1": [
     "Redundant Manipulators",
     124,
     144
    ],
    "3.5.2": [
     "Kinematic Singularities",
     127,
     147
    ],
    "3.6": [
     "Analytical Jacobian",
     128,
     148
    ],
    "3.7": [
     "Inverse Kinematics Algorithms",
     132,
     152
    ],
    "3.7.1": [
     "Jacobian (Pseudo-)inverse",
     133,
     153
    ],
    "3.7.2": [
     "Jacobian Transpose",
     134,
     154
    ],
    "3.7.3": [
     "Orientation Error",
     137,
     157
    ],
    "3.7.4": [
     "Second-order Algorithms",
     141,
     161
    ],
    "3.7.5": [
     "Comparison Among Inverse Kinematics Algorithms",
     143,
     163
    ],
    "3.8": [
     "Statics",
     147,
     167
    ],
    "3.8.1": [
     "Kineto-Statics Duality",
     148,
     168
    ],
    "3.8.2": [
     "Velocity and Force Transformation",
     149,
     169
    ],
    "3.8.3": [
     "Closed Chain",
     151,
     171
    ],
    "3.9": [
     "Manipulability Ellipsoids",
     152,
     172
    ]
   }
  },
  "4": {
   "id": "4",
   "t": "轨迹规划",
   "b": 161,
   "e": 189,
   "q": "多关节怎样同时起停？",
   "a": "分别计算各轴在给定边界与限制下所需时间，取最长时长作为公共时间，再重算各轴参数。 以 R₀ᵀR₁ 求相对轴角，用同一进度缩放转角后左乘 R₀。",
   "r": "同步轨迹 → 姿态轨迹",
   "x": "零转角下轴不唯一。靠近 π 时检查轴符号与相邻段的连续性。",
   "c": [
    "4.2",
    "4.3"
   ],
   "g": 0,
   "toc": {
    "4": [
     "Trajectory Planning",
     161,
     181
    ],
    "4.1": [
     "Path and Trajectory",
     161,
     181
    ],
    "4.2": [
     "Joint Space Trajectories",
     162,
     182
    ],
    "4.2.1": [
     "Point-to-Point Motion",
     163,
     183
    ],
    "4.2.2": [
     "Motion Through a Sequence of Points",
     168,
     188
    ],
    "4.3": [
     "Operational Space Trajectories",
     179,
     199
    ],
    "4.3.1": [
     "Path Primitives",
     181,
     201
    ],
    "4.3.2": [
     "Position",
     184,
     204
    ],
    "4.3.3": [
     "Orientation",
     187,
     207
    ]
   }
  },
  "5": {
   "id": "5",
   "t": "执行器与传感器",
   "b": 191,
   "e": 231,
   "q": "减速比增大是否总能改善加速性能？",
   "a": "设 n=电机速率/关节速率。由动能相等，电机惯量折到关节侧增至 n²Jm，负载折到电机侧为 JL/n²。 每个计数对应有限角增量。采样窗内可能连续没有计数，再突然多出一个。",
   "r": "惯量折算 → 编码器测速",
   "x": "计算一计数除以采样周期得到等效速度台阶。扩大窗口会增加延迟。",
   "c": [
    "5.1",
    "5.3"
   ],
   "g": 1,
   "toc": {
    "5": [
     "Actuators and Sensors",
     191,
     210
    ],
    "5.1": [
     "Joint Actuating System",
     191,
     210
    ],
    "5.1.1": [
     "Transmissions",
     192,
     211
    ],
    "5.1.2": [
     "Servomotors",
     193,
     212
    ],
    "5.1.3": [
     "Power Amplifiers",
     197,
     216
    ],
    "5.1.4": [
     "Power Supply",
     198,
     217
    ],
    "5.2": [
     "Drives",
     198,
     217
    ],
    "5.2.1": [
     "Electric Drives",
     198,
     217
    ],
    "5.2.2": [
     "Hydraulic Drives",
     202,
     221
    ],
    "5.2.3": [
     "Transmission Effects",
     204,
     223
    ],
    "5.2.4": [
     "Position Control",
     206,
     225
    ],
    "5.3": [
     "Proprioceptive Sensors",
     209,
     228
    ],
    "5.3.1": [
     "Position Transducers",
     210,
     229
    ],
    "5.3.2": [
     "Velocity Transducers",
     214,
     233
    ],
    "5.4": [
     "Exteroceptive Sensors",
     215,
     234
    ],
    "5.4.1": [
     "Force Sensors",
     215,
     234
    ],
    "5.4.2": [
     "Range Sensors",
     219,
     238
    ],
    "5.4.3": [
     "Vision Sensors",
     225,
     244
    ]
   }
  },
  "6": {
   "id": "6",
   "t": "控制架构",
   "b": 233,
   "e": 246,
   "q": "视觉更新慢时如何组织控制？",
   "a": "按功能拆开任务、轨迹、运动控制和驱动层，在各自时间尺度运行并传递带时标的参考。",
   "r": "分层回路",
   "x": "记录图像曝光到指令生效的总延迟，区分丢帧、时钟偏差和计算抖动。",
   "c": [
    "6.1"
   ],
   "g": 2,
   "toc": {
    "6": [
     "Control Architecture",
     233,
     251
    ],
    "6.1": [
     "Functional Architecture",
     233,
     251
    ],
    "6.2": [
     "Programming Environment",
     238,
     256
    ],
    "6.2.1": [
     "Teaching-by-Showing",
     240,
     258
    ],
    "6.2.2": [
     "Robot-oriented Programming",
     241,
     259
    ],
    "6.3": [
     "Hardware Architecture",
     242,
     260
    ]
   }
  },
  "7": {
   "id": "7",
   "t": "动力学",
   "b": 247,
   "e": 302,
   "q": "怎样发现科氏项实现有误？",
   "a": "对标准 Christoffel 构造，Ḃ−2C 斜对称，因此任意 x 满足 xᵀ(Ḃ−2C)x=0。 用已知运动构造力矩回归式 τ=Yπ。列相关时只能识别可观测的参数组合。",
   "r": "能量结构 → 动力学辨识",
   "x": "改变激励再查秩。始终相关的列需换基，不能靠重复同一路径补足。",
   "c": [
    "7.2",
    "7.4"
   ],
   "g": 1,
   "toc": {
    "7": [
     "Dynamics",
     247,
     265
    ],
    "7.1": [
     "Lagrange Formulation",
     247,
     265
    ],
    "7.1.1": [
     "Computation of Kinetic Energy",
     249,
     267
    ],
    "7.1.2": [
     "Computation of Potential Energy",
     255,
     273
    ],
    "7.1.3": [
     "Equations of Motion",
     255,
     273
    ],
    "7.2": [
     "Notable Properties of Dynamic Model",
     257,
     275
    ],
    "7.2.1": [
     "Skew-symmetry of Matrix Ḃ − 2C",
     257,
     275
    ],
    "7.2.2": [
     "Linearity in the Dynamic Parameters",
     259,
     277
    ],
    "7.3": [
     "Dynamic Model of Simple Manipulator Structures",
     264,
     282
    ],
    "7.3.1": [
     "Two-link Cartesian Arm",
     264,
     282
    ],
    "7.3.2": [
     "Two-link Planar Arm",
     265,
     283
    ],
    "7.3.3": [
     "Parallelogram Arm",
     277,
     295
    ],
    "7.4": [
     "Dynamic Parameter Identification",
     280,
     298
    ],
    "7.5": [
     "Newton–Euler Formulation",
     282,
     300
    ],
    "7.5.1": [
     "Link Accelerations",
     285,
     303
    ],
    "7.5.2": [
     "Recursive Algorithm",
     286,
     304
    ],
    "7.5.3": [
     "Example",
     289,
     307
    ],
    "7.6": [
     "Direct Dynamics and Inverse Dynamics",
     292,
     310
    ],
    "7.7": [
     "Dynamic Scaling of Trajectories",
     294,
     312
    ],
    "7.8": [
     "Operational Space Dynamic Model",
     296,
     314
    ],
    "7.9": [
     "Dynamic Manipulability Ellipsoid",
     299,
     317
    ]
   }
  },
  "8": {
   "id": "8",
   "t": "运动控制",
   "b": 303,
   "e": 361,
   "q": "按期望轨迹算力矩有何局限？",
   "a": "名义逆动力学由期望位置、速度和加速度产生前馈力矩，实际状态偏离时仍需反馈纠正。 快速联动时惯性和速度耦合会成为显著扰动。集中式方法使用多轴状态和完整模型计算补偿。",
   "r": "前馈力矩 → 集中控制",
   "x": "比较单轴与多轴同步运动时的误差，同时测最坏执行周期。",
   "c": [
    "8.4",
    "8.5"
   ],
   "g": 1,
   "toc": {
    "8": [
     "Motion Control",
     303,
     321
    ],
    "8.1": [
     "The Control Problem",
     303,
     321
    ],
    "8.2": [
     "Joint Space Control",
     305,
     323
    ],
    "8.3": [
     "Decentralized Control",
     309,
     327
    ],
    "8.3.1": [
     "Independent Joint Control",
     311,
     329
    ],
    "8.3.2": [
     "Decentralized Feedforward Compensation",
     319,
     337
    ],
    "8.4": [
     "Computed Torque Feedforward Control",
     324,
     342
    ],
    "8.5": [
     "Centralized Control",
     327,
     345
    ],
    "8.5.1": [
     "PD Control with Gravity Compensation",
     328,
     346
    ],
    "8.5.2": [
     "Inverse Dynamics Control",
     330,
     348
    ],
    "8.5.3": [
     "Robust Control",
     333,
     351
    ],
    "8.5.4": [
     "Adaptive Control",
     338,
     356
    ],
    "8.6": [
     "Operational Space Control",
     343,
     361
    ],
    "8.6.1": [
     "General Schemes",
     344,
     362
    ],
    "8.6.2": [
     "PD Control with Gravity Compensation",
     345,
     363
    ],
    "8.6.3": [
     "Inverse Dynamics Control",
     347,
     365
    ],
    "8.7": [
     "Comparison Among Various Control Schemes",
     349,
     367
    ]
   }
  },
  "9": {
   "id": "9",
   "t": "力控制",
   "b": 363,
   "e": 405,
   "q": "接触位置误差怎样影响法向力？",
   "a": "在线性小变形下，机器人与环境串联，等效刚度倒数等于两者刚度倒数之和。接触力约为等效刚度乘压入量。 希望外力和位移误差满足 M ë+D ė+K e=F。刚度定静态响应，惯量和阻尼决定瞬态。",
   "r": "静态柔顺 → 动态阻抗",
   "x": "规定误差和力的正向，核查接触冲击、时延与饱和。正参数本身不能保证离散实现稳定。",
   "c": [
    "9.2",
    "9.3"
   ],
   "g": 1,
   "toc": {
    "9": [
     "Force Control",
     363,
     380
    ],
    "9.1": [
     "Manipulator Interaction with Environment",
     363,
     380
    ],
    "9.2": [
     "Compliance Control",
     364,
     381
    ],
    "9.2.1": [
     "Passive Compliance",
     366,
     383
    ],
    "9.2.2": [
     "Active Compliance",
     367,
     384
    ],
    "9.3": [
     "Impedance Control",
     372,
     389
    ],
    "9.4": [
     "Force Control",
     378,
     395
    ],
    "9.4.1": [
     "Force Control with Inner Position Loop",
     379,
     396
    ],
    "9.4.2": [
     "Force Control with Inner Velocity Loop",
     380,
     397
    ],
    "9.4.3": [
     "Parallel Force/Position Control",
     381,
     398
    ],
    "9.5": [
     "Constrained Motion",
     384,
     401
    ],
    "9.5.1": [
     "Rigid Environment",
     385,
     402
    ],
    "9.5.2": [
     "Compliant Environment",
     389,
     406
    ],
    "9.6": [
     "Natural and Artificial Constraints",
     391,
     408
    ],
    "9.6.1": [
     "Analysis of Tasks",
     392,
     409
    ],
    "9.7": [
     "Hybrid Force/Motion Control",
     396,
     413
    ],
    "9.7.1": [
     "Compliant Environment",
     397,
     414
    ],
    "9.7.2": [
     "Rigid Environment",
     401,
     418
    ]
   }
  },
  "10": {
   "id": "10",
   "t": "视觉伺服",
   "b": 407,
   "e": 467,
   "q": "远处目标的深度为何难估？",
   "a": "校正后的双目模型 Z=fb/d。视差 d 的固定误差使深度误差约为 fb·绝对视差误差/d²。 先从图像恢复相机与目标的相对位姿，再在任务空间构造运动误差。 设特征 s，局部有 ṡ=L v。取 v=−λL̂⁺(s−s*)，再按相机安装关系转换到机器人。",
   "r": "双目深度 → 位置型视觉伺服 → 图像型视觉伺服",
   "x": "先做单方向微动核对符号。深度估计、特征退化与视场都会限制收敛。",
   "c": [
    "10.4",
    "10.7",
    "10.8"
   ],
   "g": 2,
   "toc": {
    "10": [
     "Visual Servoing",
     407,
     423
    ],
    "10.1": [
     "Vision for Control",
     407,
     423
    ],
    "10.1.1": [
     "Configuration of the Visual System",
     409,
     425
    ],
    "10.2": [
     "Image Processing",
     410,
     426
    ],
    "10.2.1": [
     "Image Segmentation",
     411,
     427
    ],
    "10.2.2": [
     "Image Interpretation",
     416,
     432
    ],
    "10.3": [
     "Pose Estimation",
     418,
     434
    ],
    "10.3.1": [
     "Analytical Solution",
     419,
     435
    ],
    "10.3.2": [
     "Interaction Matrix",
     424,
     440
    ],
    "10.3.3": [
     "Algorithmic Solution",
     427,
     443
    ],
    "10.4": [
     "Stereo Vision",
     433,
     449
    ],
    "10.4.1": [
     "Epipolar Geometry",
     433,
     449
    ],
    "10.4.2": [
     "Triangulation",
     435,
     451
    ],
    "10.4.3": [
     "Absolute Orientation",
     436,
     452
    ],
    "10.4.4": [
     "3D Reconstruction from Planar Homography",
     438,
     454
    ],
    "10.5": [
     "Camera Calibration",
     440,
     456
    ],
    "10.6": [
     "The Visual Servoing Problem",
     443,
     459
    ],
    "10.7": [
     "Position-based Visual Servoing",
     445,
     461
    ],
    "10.7.1": [
     "PD Control with Gravity Compensation",
     446,
     462
    ],
    "10.7.2": [
     "Resolved-velocity Control",
     447,
     463
    ],
    "10.8": [
     "Image-based Visual Servoing",
     449,
     465
    ],
    "10.8.1": [
     "PD Control with Gravity Compensation",
     449,
     465
    ],
    "10.8.2": [
     "Resolved-velocity Control",
     451,
     467
    ],
    "10.9": [
     "Comparison Among Various Control Schemes",
     453,
     469
    ],
    "10.10": [
     "Hybrid Visual Servoing",
     460,
     476
    ]
   }
  },
  "11": {
   "id": "11",
   "t": "移动机器人",
   "b": 469,
   "e": 521,
   "q": "独轮车可以指定任意平面速度吗？",
   "a": "无侧滑要求 −sinθ ẋ+cosθ ẏ=0，纵向速度与转向角速度是独立输入。 左右轮尺度或轮距误差会积累航向偏差，航向误差又在后续里程中变成横向位置误差。",
   "r": "滚动约束 → 里程计偏移",
   "x": "做等距离正反向直行和顺逆时针闭环，分别检查轮径比和轮距。",
   "c": [
    "11.2",
    "11.7"
   ],
   "g": 0,
   "toc": {
    "11": [
     "Mobile Robots",
     469,
     484
    ],
    "11.1": [
     "Nonholonomic Constraints",
     469,
     484
    ],
    "11.1.1": [
     "Integrability Conditions",
     473,
     488
    ],
    "11.2": [
     "Kinematic Model",
     476,
     491
    ],
    "11.2.1": [
     "Unicycle",
     478,
     493
    ],
    "11.2.2": [
     "Bicycle",
     479,
     494
    ],
    "11.3": [
     "Chained Form",
     482,
     497
    ],
    "11.4": [
     "Dynamic Model",
     485,
     500
    ],
    "11.5": [
     "Planning",
     489,
     504
    ],
    "11.5.1": [
     "Path and Timing Law",
     489,
     504
    ],
    "11.5.2": [
     "Flat Outputs",
     491,
     506
    ],
    "11.5.3": [
     "Path Planning",
     492,
     507
    ],
    "11.5.4": [
     "Trajectory Planning",
     498,
     513
    ],
    "11.5.5": [
     "Optimal Trajectories",
     499,
     514
    ],
    "11.6": [
     "Motion Control",
     502,
     517
    ],
    "11.6.1": [
     "Trajectory Tracking",
     503,
     518
    ],
    "11.6.2": [
     "Regulation",
     510,
     525
    ],
    "11.7": [
     "Odometric Localization",
     514,
     529
    ]
   }
  },
  "12": {
   "id": "12",
   "t": "运动规划",
   "b": 523,
   "e": 560,
   "q": "栅格中找不到路径能证明无路吗？",
   "a": "近似分解在给定分辨率下构建可行单元的邻接图。窄通道可能在离散化时消失。 吸引与排斥梯度可能在非目标处抵消。局部下降无法排除这种平衡。",
   "r": "单元分解 → 人工势场",
   "x": "同时观察目标距离和梯度范数。遇到停滞时引入全局路径或中间目标。",
   "c": [
    "12.4",
    "12.6"
   ],
   "g": 0,
   "toc": {
    "12": [
     "Motion Planning",
     523,
     537
    ],
    "12.1": [
     "The Canonical Problem",
     523,
     537
    ],
    "12.2": [
     "Configuration Space",
     525,
     539
    ],
    "12.2.1": [
     "Distance",
     527,
     541
    ],
    "12.2.2": [
     "Obstacles",
     527,
     541
    ],
    "12.2.3": [
     "Examples of Obstacles",
     528,
     542
    ],
    "12.3": [
     "Planning via Retraction",
     532,
     546
    ],
    "12.4": [
     "Planning via Cell Decomposition",
     536,
     550
    ],
    "12.4.1": [
     "Exact Decomposition",
     536,
     550
    ],
    "12.4.2": [
     "Approximate Decomposition",
     539,
     553
    ],
    "12.5": [
     "Probabilistic Planning",
     541,
     555
    ],
    "12.5.1": [
     "PRM Method",
     541,
     555
    ],
    "12.5.2": [
     "Bidirectional RRT Method",
     543,
     557
    ],
    "12.6": [
     "Planning via Artificial Potentials",
     546,
     560
    ],
    "12.6.1": [
     "Attractive Potential",
     546,
     560
    ],
    "12.6.2": [
     "Repulsive Potential",
     547,
     561
    ],
    "12.6.3": [
     "Total Potential",
     549,
     563
    ],
    "12.6.4": [
     "Planning Techniques",
     550,
     564
    ],
    "12.6.5": [
     "The Local Minima Problem",
     551,
     565
    ],
    "12.7": [
     "The Robot Manipulator Case",
     554,
     568
    ]
   }
  },
  "A": {
   "id": "A",
   "t": "线性代数",
   "b": 563,
   "e": 578,
   "q": "如何看一个任务方向是否昂贵？",
   "a": "在左奇异向量基上分解期望速度，对应关节速度分量被非零奇异值的倒数放大。",
   "r": "奇异值分解",
   "x": "取 diag(1,0.01) 和第二轴单位输入，最小范数逆解长度是 100。",
   "c": [
    "A.8"
   ],
   "g": 0,
   "toc": {
    "A": [
     "Linear Algebra",
     563,
     575
    ],
    "A.1": [
     "Definitions",
     563,
     575
    ],
    "A.2": [
     "Matrix Operations",
     565,
     577
    ],
    "A.3": [
     "Vector Operations",
     569,
     581
    ],
    "A.4": [
     "Linear Transformation",
     572,
     584
    ],
    "A.5": [
     "Eigenvalues and Eigenvectors",
     573,
     585
    ],
    "A.6": [
     "Bilinear Forms and Quadratic Forms",
     574,
     586
    ],
    "A.7": [
     "Pseudo-inverse",
     575,
     587
    ],
    "A.8": [
     "Singular Value Decomposition",
     577,
     589
    ]
   }
  },
  "B": {
   "id": "B",
   "t": "刚体力学",
   "b": 579,
   "e": 588,
   "q": "怎样交叉核验动力学仿真？",
   "a": "若系统只有保守重力和已知驱动，机械能增量应等于驱动功。耗散和接触功需单列。",
   "r": "功率平衡",
   "x": "减半步长比较能量残差，区分积分误差和模型漏项。",
   "c": [
    "B.3"
   ],
   "g": 0,
   "toc": {
    "B": [
     "Rigid-body Mechanics",
     579,
     591
    ],
    "B.1": [
     "Kinematics",
     579,
     591
    ],
    "B.2": [
     "Dynamics",
     581,
     593
    ],
    "B.3": [
     "Work and Energy",
     584,
     596
    ],
    "B.4": [
     "Constrained Systems",
     585,
     597
    ]
   }
  },
  "C": {
   "id": "C",
   "t": "反馈控制",
   "b": 589,
   "e": 598,
   "q": "局部 Lyapunov 证明能否推广到全空间？",
   "a": "要看函数正定、导数条件和轨迹可保持的区域。全局结论还需控制状态趋于无穷的可能性。",
   "r": "稳定性区域",
   "x": "画出包含初值且不穿过奇异面的子水平集。",
   "c": [
    "C.3"
   ],
   "g": 0,
   "toc": {
    "C": [
     "Feedback Control",
     589,
     601
    ],
    "C.1": [
     "Control of Single-input/Single-output Linear Systems",
     589,
     601
    ],
    "C.2": [
     "Control of Nonlinear Mechanical Systems",
     594,
     606
    ],
    "C.3": [
     "Lyapunov Direct Method",
     596,
     608
    ]
   }
  },
  "D": {
   "id": "D",
   "t": "微分几何",
   "b": 599,
   "e": 604,
   "q": "两次微小运动交换次序为何产生差异？",
   "a": "两向量场沿彼此方向变化不同，交换流的二阶差由 Lie 括号刻画。",
   "r": "向量场次序",
   "x": "两场恒定时括号为零。交换回路方向应翻转二阶项符号。",
   "c": [
    "D.1"
   ],
   "g": 0,
   "toc": {
    "D": [
     "Differential Geometry",
     599,
     611
    ],
    "D.1": [
     "Vector Fields and Lie Brackets",
     599,
     611
    ],
    "D.2": [
     "Nonlinear Controllability",
     603,
     615
    ]
   }
  },
  "E": {
   "id": "E",
   "t": "图搜索",
   "b": 605,
   "e": 608,
   "q": "A* 如何给候选路径排序？",
   "a": "按已付代价 g 与剩余估计 h 的和展开。图搜索若不重开节点，常用一致启发式保证最优性。",
   "r": "启发式搜索",
   "x": "令 h=0 在非负代价下应退化为一致代价搜索。",
   "c": [
    "E.3"
   ],
   "g": 0,
   "toc": {
    "E": [
     "Graph Search Algorithms",
     605,
     617
    ],
    "E.1": [
     "Complexity",
     605,
     617
    ],
    "E.2": [
     "Breadth-first and Depth-first Search",
     606,
     618
    ],
    "E.3": [
     "A* Algorithm",
     607,
     619
    ]
   }
  }
 },
 "c": {
  "1.5": {
   "i": "1.5",
   "k": "1",
   "t": "模型边界",
   "en": "Robot Modelling, Planning and Control",
   "q": "规划器给的轨迹能否直接驱动电机？",
   "a": "规划器描述期望运动，控制器用状态和模型生成控制量，驱动器还要受电流、电压及带宽限制。",
   "w": "逐层标注接口单位。把位置参考误当力矩输入会完全改变闭环。",
   "b": 29,
   "p": 51,
   "l": [
    "E.3",
    "2.8"
   ]
  },
  "2.8": {
   "i": "2.8",
   "k": "2",
   "t": "标准 DH",
   "en": "Direct Kinematics",
   "q": "标准 DH 的相邻变换如何排列？",
   "a": "依次为 Rz(θᵢ) Tz(dᵢ) Tx(aᵢ) Rx(αᵢ)。转动关节改变 θ，移动关节改变 d。",
   "w": "与 Craig 改进 DH 对照时重新放置坐标系，尤其要核对关节轴编号。",
   "b": 58,
   "p": 79,
   "l": [
    "2.11",
    "1.5"
   ]
  },
  "2.11": {
   "i": "2.11",
   "k": "2",
   "t": "几何标定",
   "en": "Kinematic Calibration",
   "q": "为什么测很多相近姿态仍难校准？",
   "a": "将末端误差对参数线性化后堆叠回归矩阵。相近姿态提供的灵敏度方向可能近乎重复。",
   "w": "对列作尺度归一后看奇异值，再用未参与拟合的构型评价。",
   "b": 88,
   "p": 109,
   "l": [
    "2.8",
    "3.4"
   ]
  },
  "3.4": {
   "i": "3.4",
   "k": "3",
   "t": "冗余分配",
   "en": "Analysis of Redundancy",
   "q": "如何让机械臂做主任务时远离限位？",
   "a": "使用 q̇=J⁺v+(I−J⁺J)z。令 z 指向关节代价下降方向，零空间投影使其不改瞬时主任务。",
   "w": "以阻尼逆代替伪逆后，投影一般会泄漏到主任务，需重测 Jq̇−v。",
   "b": 121,
   "p": 141,
   "l": [
    "3.6",
    "3.7",
    "A.8",
    "2.11"
   ]
  },
  "3.6": {
   "i": "3.6",
   "k": "3",
   "t": "解析雅可比",
   "en": "Analytical Jacobian",
   "q": "欧拉角速率可直接当角速度吗？",
   "a": "几何雅可比输出角速度。解析雅可比输出所选姿态参数的导数，两者通过依赖当前姿态的矩阵联系。",
   "w": "若角参数变换失秩而几何雅可比仍满秩，先换姿态表示。",
   "b": 128,
   "p": 148,
   "l": [
    "3.4",
    "3.7",
    "A.8"
   ]
  },
  "3.7": {
   "i": "3.7",
   "k": "3",
   "t": "闭环逆运动学",
   "en": "Inverse Kinematics Algorithms",
   "q": "为什么只积分逆速度会漂移？",
   "a": "离散积分和模型误差累积。对位置任务可把 vᵈ+K(xᵈ−x) 作为速度指令，理想满行秩时误差满足 ė=−Ke。",
   "w": "用显式欧拉时，标量正增益还需满足 0<hK<2 才能保持该线性误差模型稳定。",
   "b": 132,
   "p": 152,
   "l": [
    "3.4",
    "3.6",
    "A.8",
    "4.2"
   ]
  },
  "4.2": {
   "i": "4.2",
   "k": "4",
   "t": "同步轨迹",
   "en": "Joint Space Trajectories",
   "q": "多关节怎样同时起停？",
   "a": "分别计算各轴在给定边界与限制下所需时间，取最长时长作为公共时间，再重算各轴参数。",
   "w": "同一几何曲线作两倍时间拉伸时，速度减半、加速度降至四分之一。",
   "b": 162,
   "p": 182,
   "l": [
    "4.3",
    "3.7"
   ]
  },
  "4.3": {
   "i": "4.3",
   "k": "4",
   "t": "姿态轨迹",
   "en": "Operational Space Trajectories",
   "q": "如何避免三个姿态角各自插值产生绕行？",
   "a": "以 R₀ᵀR₁ 求相对轴角，用同一进度缩放转角后左乘 R₀。",
   "w": "零转角下轴不唯一。靠近 π 时检查轴符号与相邻段的连续性。",
   "b": 179,
   "p": 199,
   "l": [
    "4.2",
    "5.1"
   ]
  },
  "5.1": {
   "i": "5.1",
   "k": "5",
   "t": "惯量折算",
   "en": "Joint Actuating System",
   "q": "减速比增大是否总能改善加速性能？",
   "a": "设 n=电机速率/关节速率。由动能相等，电机惯量折到关节侧增至 n²Jm，负载折到电机侧为 JL/n²。",
   "w": "同时核查最高转速、输出力矩与效率。两侧惯量不能直接相加。",
   "b": 191,
   "p": 210,
   "l": [
    "5.3",
    "7.2",
    "8.5",
    "9.2",
    "9.3"
   ]
  },
  "5.3": {
   "i": "5.3",
   "k": "5",
   "t": "编码器测速",
   "en": "Proprioceptive Sensors",
   "q": "低速差分为何像脉冲？",
   "a": "每个计数对应有限角增量。采样窗内可能连续没有计数，再突然多出一个。",
   "w": "计算一计数除以采样周期得到等效速度台阶。扩大窗口会增加延迟。",
   "b": 209,
   "p": 228,
   "l": [
    "5.1",
    "6.1"
   ]
  },
  "6.1": {
   "i": "6.1",
   "k": "6",
   "t": "分层回路",
   "en": "Functional Architecture",
   "q": "视觉更新慢时如何组织控制？",
   "a": "按功能拆开任务、轨迹、运动控制和驱动层，在各自时间尺度运行并传递带时标的参考。",
   "w": "记录图像曝光到指令生效的总延迟，区分丢帧、时钟偏差和计算抖动。",
   "b": 233,
   "p": 251,
   "l": [
    "10.4",
    "10.7",
    "10.8",
    "5.3",
    "7.2"
   ]
  },
  "7.2": {
   "i": "7.2",
   "k": "7",
   "t": "能量结构",
   "en": "Notable Properties of Dynamic Model",
   "q": "怎样发现科氏项实现有误？",
   "a": "对标准 Christoffel 构造，Ḃ−2C 斜对称，因此任意 x 满足 xᵀ(Ḃ−2C)x=0。",
   "w": "用 q±εq̇ 中心差分求 Ḃ。C 的矩阵表示并不唯一，先对齐定义。",
   "b": 257,
   "p": 275,
   "l": [
    "7.4",
    "5.1",
    "8.5",
    "9.2",
    "9.3"
   ]
  },
  "7.4": {
   "i": "7.4",
   "k": "7",
   "t": "动力学辨识",
   "en": "Dynamic Parameter Identification",
   "q": "为什么所有惯性参数未必能独立估计？",
   "a": "用已知运动构造力矩回归式 τ=Yπ。列相关时只能识别可观测的参数组合。",
   "w": "改变激励再查秩。始终相关的列需换基，不能靠重复同一路径补足。",
   "b": 280,
   "p": 298,
   "l": [
    "7.2",
    "8.4"
   ]
  },
  "8.4": {
   "i": "8.4",
   "k": "8",
   "t": "前馈力矩",
   "en": "Computed Torque Feedforward Control",
   "q": "按期望轨迹算力矩有何局限？",
   "a": "名义逆动力学由期望位置、速度和加速度产生前馈力矩，实际状态偏离时仍需反馈纠正。",
   "w": "比较同一轨迹加载前后的跟踪误差和力矩裕量。",
   "b": 324,
   "p": 342,
   "l": [
    "8.5",
    "7.4"
   ]
  },
  "8.5": {
   "i": "8.5",
   "k": "8",
   "t": "集中控制",
   "en": "Centralized Control",
   "q": "什么条件下值得显式补偿关节耦合？",
   "a": "快速联动时惯性和速度耦合会成为显著扰动。集中式方法使用多轴状态和完整模型计算补偿。",
   "w": "比较单轴与多轴同步运动时的误差，同时测最坏执行周期。",
   "b": 327,
   "p": 345,
   "l": [
    "8.4",
    "5.1",
    "7.2",
    "9.2",
    "9.3"
   ]
  },
  "9.2": {
   "i": "9.2",
   "k": "9",
   "t": "静态柔顺",
   "en": "Compliance Control",
   "q": "接触位置误差怎样影响法向力？",
   "a": "在线性小变形下，机器人与环境串联，等效刚度倒数等于两者刚度倒数之和。接触力约为等效刚度乘压入量。",
   "w": "单边接触若已分离，弹簧模型不能继续给出拉力。",
   "b": 364,
   "p": 381,
   "l": [
    "9.3",
    "5.1",
    "7.2",
    "8.5"
   ]
  },
  "9.3": {
   "i": "9.3",
   "k": "9",
   "t": "动态阻抗",
   "en": "Impedance Control",
   "q": "为何只定末端刚度不够？",
   "a": "希望外力和位移误差满足 M ë+D ė+K e=F。刚度定静态响应，惯量和阻尼决定瞬态。",
   "w": "规定误差和力的正向，核查接触冲击、时延与饱和。正参数本身不能保证离散实现稳定。",
   "b": 372,
   "p": 389,
   "l": [
    "9.2",
    "5.1",
    "7.2",
    "8.5",
    "10.4"
   ]
  },
  "10.4": {
   "i": "10.4",
   "k": "10",
   "t": "双目深度",
   "en": "Stereo Vision",
   "q": "远处目标的深度为何难估？",
   "a": "校正后的双目模型 Z=fb/d。视差 d 的固定误差使深度误差约为 fb·绝对视差误差/d²。",
   "w": "焦距用像素、基线用米时 Z 为米。接近零视差时拒绝不可信深度。",
   "b": 433,
   "p": 449,
   "l": [
    "10.7",
    "10.8",
    "6.1",
    "9.3"
   ]
  },
  "10.7": {
   "i": "10.7",
   "k": "10",
   "t": "位置型视觉伺服",
   "en": "Position-based Visual Servoing",
   "q": "位置型反馈依赖哪些估计？",
   "a": "先从图像恢复相机与目标的相对位姿，再在任务空间构造运动误差。",
   "w": "重投影误差小也可能有多解。查正深度、时序连续与视场。",
   "b": 445,
   "p": 461,
   "l": [
    "10.4",
    "10.8",
    "6.1"
   ]
  },
  "10.8": {
   "i": "10.8",
   "k": "10",
   "t": "图像型视觉伺服",
   "en": "Image-based Visual Servoing",
   "q": "图像误差怎样变成相机速度？",
   "a": "设特征 s，局部有 ṡ=L v。取 v=−λL̂⁺(s−s*)，再按相机安装关系转换到机器人。",
   "w": "先做单方向微动核对符号。深度估计、特征退化与视场都会限制收敛。",
   "b": 449,
   "p": 465,
   "l": [
    "10.4",
    "10.7",
    "6.1",
    "11.2"
   ]
  },
  "11.2": {
   "i": "11.2",
   "k": "11",
   "t": "滚动约束",
   "en": "Kinematic Model",
   "q": "独轮车可以指定任意平面速度吗？",
   "a": "无侧滑要求 −sinθ ẋ+cosθ ẏ=0，纵向速度与转向角速度是独立输入。",
   "w": "若目标速度含横向分量，先规划姿态变化。",
   "b": 476,
   "p": 491,
   "l": [
    "11.7",
    "10.8"
   ]
  },
  "11.7": {
   "i": "11.7",
   "k": "11",
   "t": "里程计偏移",
   "en": "Odometric Localization",
   "q": "为什么直行越远侧偏越大？",
   "a": "左右轮尺度或轮距误差会积累航向偏差，航向误差又在后续里程中变成横向位置误差。",
   "w": "做等距离正反向直行和顺逆时针闭环，分别检查轮径比和轮距。",
   "b": 514,
   "p": 529,
   "l": [
    "11.2",
    "12.4"
   ]
  },
  "12.4": {
   "i": "12.4",
   "k": "12",
   "t": "单元分解",
   "en": "Planning via Cell Decomposition",
   "q": "栅格中找不到路径能证明无路吗？",
   "a": "近似分解在给定分辨率下构建可行单元的邻接图。窄通道可能在离散化时消失。",
   "w": "加密瓶颈区域，随后在连续碰撞模型上复核边。",
   "b": 536,
   "p": 550,
   "l": [
    "12.6",
    "11.7"
   ]
  },
  "12.6": {
   "i": "12.6",
   "k": "12",
   "t": "人工势场",
   "en": "Planning via Artificial Potentials",
   "q": "目标未到但速度为零怎么办？",
   "a": "吸引与排斥梯度可能在非目标处抵消。局部下降无法排除这种平衡。",
   "w": "同时观察目标距离和梯度范数。遇到停滞时引入全局路径或中间目标。",
   "b": 546,
   "p": 560,
   "l": [
    "12.4",
    "A.8"
   ]
  },
  "A.8": {
   "i": "A.8",
   "k": "A",
   "t": "奇异值分解",
   "en": "Singular Value Decomposition",
   "q": "如何看一个任务方向是否昂贵？",
   "a": "在左奇异向量基上分解期望速度，对应关节速度分量被非零奇异值的倒数放大。",
   "w": "取 diag(1,0.01) 和第二轴单位输入，最小范数逆解长度是 100。",
   "b": 577,
   "p": 589,
   "l": [
    "3.4",
    "3.6",
    "3.7",
    "12.6",
    "B.3"
   ]
  },
  "B.3": {
   "i": "B.3",
   "k": "B",
   "t": "功率平衡",
   "en": "Work and Energy",
   "q": "怎样交叉核验动力学仿真？",
   "a": "若系统只有保守重力和已知驱动，机械能增量应等于驱动功。耗散和接触功需单列。",
   "w": "减半步长比较能量残差，区分积分误差和模型漏项。",
   "b": 584,
   "p": 596,
   "l": [
    "A.8",
    "C.3"
   ]
  },
  "C.3": {
   "i": "C.3",
   "k": "C",
   "t": "稳定性区域",
   "en": "Lyapunov Direct Method",
   "q": "局部 Lyapunov 证明能否推广到全空间？",
   "a": "要看函数正定、导数条件和轨迹可保持的区域。全局结论还需控制状态趋于无穷的可能性。",
   "w": "画出包含初值且不穿过奇异面的子水平集。",
   "b": 596,
   "p": 608,
   "l": [
    "B.3",
    "D.1"
   ]
  },
  "D.1": {
   "i": "D.1",
   "k": "D",
   "t": "向量场次序",
   "en": "Vector Fields and Lie Brackets",
   "q": "两次微小运动交换次序为何产生差异？",
   "a": "两向量场沿彼此方向变化不同，交换流的二阶差由 Lie 括号刻画。",
   "w": "两场恒定时括号为零。交换回路方向应翻转二阶项符号。",
   "b": 599,
   "p": 611,
   "l": [
    "C.3",
    "E.3"
   ]
  },
  "E.3": {
   "i": "E.3",
   "k": "E",
   "t": "启发式搜索",
   "en": "A* Algorithm",
   "q": "A* 如何给候选路径排序？",
   "a": "按已付代价 g 与剩余估计 h 的和展开。图搜索若不重开节点，常用一致启发式保证最优性。",
   "w": "令 h=0 在非负代价下应退化为一致代价搜索。",
   "b": 607,
   "p": 619,
   "l": [
    "D.1",
    "1.5"
   ]
  }
 },
 "g": [
  {
   "t": "诊断冗余臂跟踪漂移",
   "l": [
    "3.4",
    "3.6",
    "3.7",
    "A.8"
   ],
   "a": [
    "收集雅可比定义、任务单位、积分步长和关节界。先把位置与姿态分开。",
    "先禁用次任务，测 Jq̇−v。再加零空间速度，复测主任务泄漏。",
    "J=[1,1]，期望速度 2，最小范数解为 (1,1)。叠加 (0.3,−0.3) 后输出仍为 2。",
    "若第一轴硬裁到 1，第二轴保留 0.7，输出变 1.7。需要带界重分配，例如 (1,1)。"
   ]
  },
  {
   "t": "估算接触力和阻抗",
   "l": [
    "5.1",
    "7.2",
    "8.5",
    "9.2",
    "9.3"
   ],
   "a": [
    "注明位移正向、机器人刚度、环境刚度、期望惯量和允许接触力。",
    "先按串联模型算静态力，再用目标阻尼比 ζ 取 D=2ζ√(MK)，最后加入时延和饱和做离散仿真。",
    "两侧分别 1000 和 3000 N/m，等效 750 N/m。总压入 4 mm 时为 3 N，机器人压缩 3 mm，环境 1 mm。",
    "将环境刚度提高十倍，静态力趋向 4 N。动态峰值仍需单独求取。"
   ]
  },
  {
   "t": "视觉伺服的方向校核",
   "l": [
    "6.1",
    "10.4",
    "10.7",
    "10.8"
   ],
   "a": [
    "记录相机内参、目标像素、时间戳、深度和手眼变换。先选静止目标，固定旋转。",
    "归一化横坐标 x=X/Z。相机沿自身正 x 平移，静止特征满足 ẋ=−vₓ/Z。",
    "Z=2 m、vₓ=0.1 m/s、焦距 800 px，预测 −40 px/s，50 ms 应左移约 2 px。",
    "若实测方向相反，先查相机和目标速度定义。深度加倍后预测速度应减半。"
   ]
  }
 ]
};
