const bookData = {
 "meta": {
  "title": "机器人学导论",
  "original": "Introduction to Robotics: Mechanics and Control",
  "authors": "John J. Craig",
  "year": "2005",
  "slug": "craig-robotics",
  "summary": "从改进 DH 建模、逆解分支到伺服和离线编程，逐层核查工业机械臂的几何、力矩和任务接口。第三版。",
  "skill": "check-manipulator-design",
  "pub": "Pearson Prentice Hall · 第三版 · 国际版",
  "pages": 408,
  "field": "机器人与运动控制"
 },
 "ch": {
  "1": {
   "id": "1",
   "t": "机器人与任务",
   "b": 1,
   "e": 18,
   "q": "向量左上标为什么不能省？",
   "a": "它说明数值分量由哪套基表示。同一个几何向量在两个坐标系的分量通常不同。",
   "r": "坐标标记",
   "x": "在工具系写出夹爪开合方向，再变到基座系并比较长度。",
   "c": [
    "1.3"
   ],
   "g": 0,
   "toc": {
    "1": [
     "Introduction",
     1,
     9
    ],
    "1.1": [
     "Background",
     1,
     9
    ],
    "1.3": [
     "Notation",
     16,
     24
    ]
   }
  },
  "2": {
   "id": "2",
   "t": "空间描述与变换",
   "b": 19,
   "e": 61,
   "q": "为什么同一变换对点和方向作用不同？",
   "a": "点坐标需计入原点平移，方向取两点之差，平移相消。齐次末分量分别为 1 和 0。 若已知基座到法兰 A 与基座到工具 B，满足 AX=B，则 X=A⁻¹B。 相同的主动旋转约定下，依次绕固定轴 X、Y、Z 旋转，与倒序绕动轴 Z、Y、X 对应，角度也要倒序。",
   "r": "点与方向 → 变换方程 → 姿态表示",
   "x": "让三个角都非零，比较旋转矩阵。单轴测试不足以发现顺序错误。",
   "c": [
    "2.3",
    "2.7",
    "2.8"
   ],
   "g": 0,
   "toc": {
    "2": [
     "Spatial descriptions and transformations",
     19,
     27
    ],
    "2.1": [
     "Introduction",
     19,
     27
    ],
    "2.3": [
     "Mappings: Changing Descriptions From Frame To Frame",
     24,
     32
    ],
    "2.4": [
     "Operators: Translations, Rotations, And Transformations",
     30,
     38
    ],
    "2.5": [
     "Summary Of Interpretations",
     34,
     42
    ],
    "2.6": [
     "Transformation Arithmetic",
     34,
     42
    ],
    "2.7": [
     "Transform Equations",
     37,
     45
    ],
    "2.8": [
     "More On Representation Of Orientation",
     39,
     47
    ],
    "2.9": [
     "Transformation Of Free Vectors",
     51,
     59
    ],
    "2.10": [
     "Computational Considerations",
     52,
     60
    ]
   }
  },
  "3": {
   "id": "3",
   "t": "机械臂运动学",
   "b": 62,
   "e": 100,
   "q": "Craig 表中的 a 和 α 属于哪一段？",
   "a": "相邻变换按 Rx(αᵢ₋₁) Tx(aᵢ₋₁) Rz(θᵢ) Tz(dᵢ) 构造。关节 i 的轴沿 zᵢ。 减速、传动耦合和零偏共同决定执行器坐标到关节坐标的映射。先完成该映射再作正解。",
   "r": "改进 DH → 执行器空间",
   "x": "只动一台电机，检查实测变化涉及哪些关节。",
   "c": [
    "3.4",
    "3.6"
   ],
   "g": 0,
   "toc": {
    "3": [
     "Manipulator kinematics",
     62,
     70
    ],
    "3.1": [
     "Introduction",
     62,
     70
    ],
    "3.3": [
     "Link-Connection Description",
     65,
     73
    ],
    "3.4": [
     "Convention For Affixing Frames To Links",
     67,
     75
    ],
    "3.5": [
     "Manipulator Kinematics",
     73,
     81
    ],
    "3.6": [
     "Actuator Space, Joint Space, And Cartesian Space",
     76,
     84
    ],
    "3.7": [
     "Examples: Kinematics Of Two Industrial Robots",
     77,
     85
    ],
    "3.8": [
     "Frames With Standard Names",
     89,
     97
    ],
    "3.10": [
     "Computational Considerations",
     91,
     99
    ]
   }
  },
  "4": {
   "id": "4",
   "t": "逆运动学",
   "b": 101,
   "e": 134,
   "q": "为什么求出余弦仍需保留正负根？",
   "a": "同一余弦对应两种正弦符号。用 atan2 组合正弦和余弦，才能恢复两个象限分支。 重复性描述多次落点的离散程度，准确性还取决于均值与目标之差。稳定零偏可造成两者显著不同。",
   "r": "代数消元 → 重复定位",
   "x": "固定接近方向后测均值和标准差，再反向接近查回差。",
   "c": [
    "4.5",
    "4.10"
   ],
   "g": 0,
   "toc": {
    "4": [
     "Inverse manipulator kinematics",
     101,
     109
    ],
    "4.1": [
     "Introduction",
     101,
     109
    ],
    "4.5": [
     "Algebraic Solution By Reduction To Polynomial",
     113,
     121
    ],
    "4.7": [
     "Examples Of Inverse Manipulator Kinematics",
     117,
     125
    ],
    "4.8": [
     "The Standard Frames",
     125,
     133
    ],
    "4.9": [
     "Solving A Manipulator",
     126,
     134
    ],
    "4.10": [
     "Repeatability And Accuracy",
     127,
     135
    ],
    "4.11": [
     "Computational Considerations",
     127,
     135
    ]
   }
  },
  "5": {
   "id": "5",
   "t": "雅可比与静力",
   "b": 135,
   "e": 164,
   "q": "转轴对工具点的线速度列怎么写？",
   "a": "同一坐标下取单位轴 z、轴上一点 o 和工具点 p。转轴列为 z×(p−o)，移动轴列为 z。 目标在趋近消失的速度方向上有非零投影时，对应逆映射的放大倍数随最小有效奇异值趋零而增长。 用同点同系的扳手 F 与雅可比 J，外载广义力为 JᵀF。静止抵抗外载需取相反号并考虑重力。",
   "r": "几何雅可比 → 奇异构型 → 虚功法",
   "x": "比较 FᵀJq̇ 与 (JᵀF)ᵀq̇，同时明确力由谁施加给谁。",
   "c": [
    "5.7",
    "5.8",
    "5.9"
   ],
   "g": 0,
   "toc": {
    "5": [
     "Jacobians: velocities and static forces",
     135,
     143
    ],
    "5.1": [
     "Introduction",
     135,
     143
    ],
    "5.3": [
     "Linear And Rotational Velocity Of Rigid Bodies",
     138,
     146
    ],
    "5.4": [
     "More On Angular Velocity",
     141,
     149
    ],
    "5.5": [
     "Motion Of The Links Of A Robot",
     144,
     152
    ],
    "5.7": [
     "Jacobians",
     149,
     157
    ],
    "5.8": [
     "Singularities",
     151,
     159
    ],
    "5.9": [
     "Static Forces In Manipulators",
     153,
     161
    ],
    "5.10": [
     "Jacobians In The Force Domain",
     156,
     164
    ],
    "5.11": [
     "Cartesian Transformation Of Velocities And Static Forces",
     157,
     165
    ]
   }
  },
  "6": {
   "id": "6",
   "t": "机械臂动力学",
   "b": 165,
   "e": 200,
   "q": "质心惯量能直接用于关节轴吗？",
   "a": "先把惯量旋转到同一基。质心偏置 r 时增加 m[(rᵀr)I−rrᵀ]。 向外传递角速度、角加速度和线加速度以求惯性力，再向内累计邻杆作用和力矩，投影到关节轴。",
   "r": "移轴定理 → 牛顿欧拉递推",
   "x": "单杆静止时绕铰点验算重力矩，检查重力是否重复施加。",
   "c": [
    "6.3",
    "6.5"
   ],
   "g": 1,
   "toc": {
    "6": [
     "Manipulator dynamics",
     165,
     173
    ],
    "6.1": [
     "Introduction",
     165,
     173
    ],
    "6.2": [
     "Acceleration Of A Rigid Body",
     166,
     174
    ],
    "6.3": [
     "Mass Distribution",
     167,
     175
    ],
    "6.5": [
     "Iterative Newton-Euler Dynamic Formulation",
     173,
     181
    ],
    "6.7": [
     "An Example Of Closed-Form Dynamic Equations",
     177,
     185
    ],
    "6.9": [
     "Lagrangian Formulation Of Manipulator Dynamics",
     182,
     190
    ],
    "6.10": [
     "Formulating Manipulator Dynamics In Cartesian Space",
     185,
     193
    ],
    "6.11": [
     "Inclusion Of Nonrigid Body Effects",
     188,
     196
    ],
    "6.12": [
     "Dynamic Simulation",
     189,
     197
    ],
    "6.13": [
     "Computational Considerations",
     190,
     198
    ]
   }
  },
  "7": {
   "id": "7",
   "t": "轨迹生成",
   "b": 201,
   "e": 229,
   "q": "静止起停的三次位置律如何缩放？",
   "a": "τ=t/T，q=q₀+Δq(3τ²−2τ³)。峰速为 1.5倍位移绝对值除以 T，峰加速度为 6倍位移绝对值除以 T²。 中间点可能落入工作空间空洞、跨越分支或逼近奇异。关节空间直插也不保证工具直线。",
   "r": "三次轨迹 → 笛卡尔插值",
   "x": "对整段检查可达、分支连续、关节速度和碰撞。",
   "c": [
    "7.3",
    "7.4"
   ],
   "g": 1,
   "toc": {
    "7": [
     "Trajectory generation",
     201,
     209
    ],
    "7.1": [
     "Introduction",
     201,
     209
    ],
    "7.3": [
     "Joint-Space Schemes",
     203,
     211
    ],
    "7.4": [
     "Cartesian-Space Schemes",
     216,
     224
    ],
    "7.5": [
     "Geometric Problems With Cartesian Paths",
     219,
     227
    ],
    "7.6": [
     "Path Generation At Run Time",
     222,
     230
    ],
    "7.7": [
     "Description Of Paths With A Robot Programming Language",
     224,
     232
    ],
    "7.8": [
     "Planning Paths When Using The Dynamic Model",
     224,
     232
    ],
    "7.9": [
     "Collision-Free Path Planning",
     225,
     233
    ]
   }
  },
  "8": {
   "id": "8",
   "t": "机构设计",
   "b": 230,
   "e": 261,
   "q": "小变形下关节柔度如何映射？",
   "a": "无预载、结构视作刚体时，末端柔度近似 J Kq⁻¹Jᵀ。它把外力映射成末端小位移。",
   "r": "末端刚度",
   "x": "在多个姿态施加相同载荷，比较柔度方向。还要检查连杆挠曲。",
   "c": [
    "8.7"
   ],
   "g": 2,
   "toc": {
    "8": [
     "Manipulator-mechanism design",
     230,
     238
    ],
    "8.1": [
     "Introduction",
     230,
     238
    ],
    "8.2": [
     "Basing The Design On Task Requirements",
     231,
     239
    ],
    "8.3": [
     "Kinematic Configuration",
     234,
     242
    ],
    "8.5": [
     "Redundant And Closed-Chain Structures",
     241,
     249
    ],
    "8.6": [
     "Actuation Schemes",
     244,
     252
    ],
    "8.7": [
     "Stiffness And Deflections",
     247,
     255
    ],
    "8.8": [
     "Position Sensing",
     252,
     260
    ],
    "8.9": [
     "Force Sensing",
     253,
     261
    ]
   }
  },
  "9": {
   "id": "9",
   "t": "线性控制",
   "b": 262,
   "e": 289,
   "q": "怎样从期望阻尼比反求反馈增益？",
   "a": "对理想惯量 m 和 PD 闭环，特征式 ms²+Kd s+Kp。取 Kp=mωₙ²、Kd=2mζωₙ。 先求希望的加速度，再用惯量和偏置把它转成力矩。内层模型误差会破坏外层假定的二阶误差方程。",
   "r": "二阶响应 → 控制律分解",
   "x": "在轻载和重载两端复算响应，不能只验一个工作点。",
   "c": [
    "9.3",
    "9.5"
   ],
   "g": 2,
   "toc": {
    "9": [
     "Linear control of manipulators",
     262,
     270
    ],
    "9.1": [
     "Introduction",
     262,
     270
    ],
    "9.2": [
     "Feedback And Closed-Loop Control",
     263,
     271
    ],
    "9.3": [
     "Second-Order Linear Systems",
     264,
     272
    ],
    "9.4": [
     "Control Of Second-Order Systems",
     271,
     279
    ],
    "9.5": [
     "Control-Law Partitioning",
     273,
     281
    ],
    "9.6": [
     "Trajectory-Following Control",
     275,
     283
    ],
    "9.7": [
     "Disturbance Rejection",
     276,
     284
    ],
    "9.9": [
     "Modeling And Control Of A Single Joint",
     278,
     286
    ],
    "9.10": [
     "Architecture Of An Industrial-Robot Controller",
     284,
     292
    ]
   }
  },
  "10": {
   "id": "10",
   "t": "非线性控制",
   "b": 290,
   "e": 316,
   "q": "能量导数非正就能说明回到目标吗？",
   "a": "非正首先说明能量不增长。证明渐近收敛还要分析导数为零处能长期停留的运动。",
   "r": "能量法",
   "x": "无阻尼弹簧能量守恒但持续振荡，可作反例。",
   "c": [
    "10.7"
   ],
   "g": 0,
   "toc": {
    "10": [
     "Nonlinear control of manipulators",
     290,
     298
    ],
    "10.1": [
     "Introduction",
     290,
     298
    ],
    "10.2": [
     "Nonlinear And Time-Varying Systems",
     291,
     299
    ],
    "10.3": [
     "Multi-Input, Multi-Output Control Systems",
     295,
     303
    ],
    "10.4": [
     "The Control Problem For Manipulators",
     295,
     303
    ],
    "10.5": [
     "Practical Considerations",
     296,
     304
    ],
    "10.6": [
     "Current Industrial-Robot Control Systems",
     301,
     309
    ],
    "10.7": [
     "Lyapunov Stability Analysis",
     303,
     311
    ],
    "10.8": [
     "Cartesian-Based Control Systems",
     307,
     315
    ],
    "10.9": [
     "Adaptive Control",
     311,
     319
    ]
   }
  },
  "11": {
   "id": "11",
   "t": "力控制",
   "b": 317,
   "e": 338,
   "q": "插入导向孔后如何切换任务约束？",
   "a": "在与接触面相适应的坐标中分配位置和力通道。接触状态变化时更新约束方向。",
   "r": "混合位置与力",
   "x": "画出自由空间、首次接触、滑动三个阶段。约束法向上避免同时强制不相容的位置与力。",
   "c": [
    "11.4"
   ],
   "g": 2,
   "toc": {
    "11": [
     "Force control of manipulators",
     317,
     325
    ],
    "11.1": [
     "Introduction",
     317,
     325
    ],
    "11.2": [
     "Application Of Industrial Robots To Assembly Tasks",
     318,
     326
    ],
    "11.3": [
     "A Framework For Control In Partially Constrained Tasks",
     318,
     326
    ],
    "11.4": [
     "The Hybrid Position/Force Control Problem",
     323,
     331
    ],
    "11.5": [
     "Force Control Of A Mass—Spring System",
     324,
     332
    ],
    "11.6": [
     "The Hybrid Position/Force Control Scheme",
     328,
     336
    ],
    "11.7": [
     "Current Industrial-Robot Control Schemes",
     333,
     341
    ]
   }
  },
  "12": {
   "id": "12",
   "t": "编程语言与系统",
   "b": 339,
   "e": 352,
   "q": "一条移动命令还隐含哪些状态？",
   "a": "工具、工件系、插补方式、速度、终点容差和外部信号共同决定执行结果。",
   "r": "机器人语言",
   "x": "将同一目标分别用关节点到点与工具直线重放，检查扫掠区域。",
   "c": [
    "12.4"
   ],
   "g": 0,
   "toc": {
    "12": [
     "Robot programming languages and systems",
     339,
     347
    ],
    "12.1": [
     "Introduction",
     339,
     347
    ],
    "12.3": [
     "A Sample Application",
     342,
     350
    ],
    "12.4": [
     "Requirements Of A Robot Programming Language",
     344,
     352
    ],
    "12.5": [
     "Problems Peculiar To Robot Programming Languages",
     347,
     355
    ]
   }
  },
  "13": {
   "id": "13",
   "t": "离线编程",
   "b": 353,
   "e": 371,
   "q": "仿真通过后为什么还会整体偏移？",
   "a": "离线模型与现场工装、基座和工具间的注册误差会传入所有目标。",
   "r": "离线编程",
   "x": "比较多组姿态的误差方向，区分固定工装偏移和随腕转动的工具偏移。",
   "c": [
    "13.2"
   ],
   "g": 0,
   "toc": {
    "13": [
     "Off-line programming systems",
     353,
     361
    ],
    "13.1": [
     "Introduction",
     353,
     361
    ],
    "13.2": [
     "Central Issues In Olp Systems",
     355,
     363
    ],
    "13.4": [
     "Automating Subtasks In Olp Systems",
     367,
     375
    ]
   }
  },
  "A": {
   "id": "A",
   "t": "三角恒等式",
   "b": 372,
   "e": 373,
   "q": "半角代换漏掉哪个角？",
   "a": "t=tan(θ/2) 可把三角式转成有理式。θ=π 模 2π 时没有有限 t。",
   "r": "半角代换",
   "x": "把这一角度单独代回原式。",
   "c": [
    "A"
   ],
   "g": 0,
   "toc": {
    "A": [
     "Trigonometric identities",
     372,
     380
    ]
   }
  },
  "B": {
   "id": "B",
   "t": "角度约定",
   "b": 374,
   "e": 376,
   "q": "为什么存在多套三角度约定？",
   "a": "先区分相邻轴不同的轴序，再区分固定轴和动轴。角序和旋转语义都决定结果。",
   "r": "角序核验",
   "x": "从姿态矩阵往返，验矩阵一致即可，奇异处三元组不唯一。",
   "c": [
    "B"
   ],
   "g": 0,
   "toc": {
    "B": [
     "The 24 angle-set conventions",
     374,
     382
    ]
   }
  },
  "C": {
   "id": "C",
   "t": "逆解公式",
   "b": 377,
   "e": 378,
   "q": "a cosθ+b sinθ=c 如何先判可解？",
   "a": "令 r=√(a²+b²)。r>0 时化为 r cos(θ−atan2(b,a))=c，检查 c 的绝对值是否超过 r。",
   "r": "单角求解",
   "x": "r=0 时单独检查 c，零则任意角都可，否则无解。",
   "c": [
    "C"
   ],
   "g": 0,
   "toc": {
    "C": [
     "Some inverse-kinematic formulas",
     377,
     385
    ]
   }
  }
 },
 "c": {
  "1.3": {
   "i": "1.3",
   "k": "1",
   "t": "坐标标记",
   "en": "Notation",
   "q": "向量左上标为什么不能省？",
   "a": "它说明数值分量由哪套基表示。同一个几何向量在两个坐标系的分量通常不同。",
   "w": "在工具系写出夹爪开合方向，再变到基座系并比较长度。",
   "b": 16,
   "p": 24,
   "l": [
    "C",
    "2.3"
   ]
  },
  "2.3": {
   "i": "2.3",
   "k": "2",
   "t": "点与方向",
   "en": "Mappings: Changing Descriptions From Frame To Frame",
   "q": "为什么同一变换对点和方向作用不同？",
   "a": "点坐标需计入原点平移，方向取两点之差，平移相消。齐次末分量分别为 1 和 0。",
   "w": "将同一纯平移作用于两者，方向应保持不变。",
   "b": 24,
   "p": 32,
   "l": [
    "2.7",
    "2.8",
    "1.3"
   ]
  },
  "2.7": {
   "i": "2.7",
   "k": "2",
   "t": "变换方程",
   "en": "Transform Equations",
   "q": "如何隔离未知工具变换？",
   "a": "若已知基座到法兰 A 与基座到工具 B，满足 AX=B，则 X=A⁻¹B。",
   "w": "用多组姿态反求 X。若结果随姿态漂移，先查采样同步和坐标约定。",
   "b": 37,
   "p": 45,
   "l": [
    "2.3",
    "2.8",
    "3.4",
    "5.7",
    "4.10"
   ]
  },
  "2.8": {
   "i": "2.8",
   "k": "2",
   "t": "姿态表示",
   "en": "More On Representation Of Orientation",
   "q": "固定轴与动轴角如何互相核查？",
   "a": "相同的主动旋转约定下，依次绕固定轴 X、Y、Z 旋转，与倒序绕动轴 Z、Y、X 对应，角度也要倒序。",
   "w": "让三个角都非零，比较旋转矩阵。单轴测试不足以发现顺序错误。",
   "b": 39,
   "p": 47,
   "l": [
    "2.3",
    "2.7",
    "3.4"
   ]
  },
  "3.4": {
   "i": "3.4",
   "k": "3",
   "t": "改进 DH",
   "en": "Convention For Affixing Frames To Links",
   "q": "Craig 表中的 a 和 α 属于哪一段？",
   "a": "相邻变换按 Rx(αᵢ₋₁) Tx(aᵢ₋₁) Rz(θᵢ) Tz(dᵢ) 构造。关节 i 的轴沿 zᵢ。",
   "w": "给轴编号再填表。直接把同一行送入标准 DH 函数会改变几何。",
   "b": 67,
   "p": 75,
   "l": [
    "3.6",
    "2.7",
    "5.7",
    "4.10",
    "13.2"
   ]
  },
  "3.6": {
   "i": "3.6",
   "k": "3",
   "t": "执行器空间",
   "en": "Actuator Space, Joint Space, And Cartesian Space",
   "q": "电机编码器就是关节角吗？",
   "a": "减速、传动耦合和零偏共同决定执行器坐标到关节坐标的映射。先完成该映射再作正解。",
   "w": "只动一台电机，检查实测变化涉及哪些关节。",
   "b": 76,
   "p": 84,
   "l": [
    "3.4",
    "4.5"
   ]
  },
  "4.5": {
   "i": "4.5",
   "k": "4",
   "t": "代数消元",
   "en": "Algebraic Solution By Reduction To Polynomial",
   "q": "为什么求出余弦仍需保留正负根？",
   "a": "同一余弦对应两种正弦符号。用 atan2 组合正弦和余弦，才能恢复两个象限分支。",
   "w": "把每个分支代回未经平方的原方程，排除增根。",
   "b": 113,
   "p": 121,
   "l": [
    "4.10",
    "3.6"
   ]
  },
  "4.10": {
   "i": "4.10",
   "k": "4",
   "t": "重复定位",
   "en": "Repeatability And Accuracy",
   "q": "重复回到同一点能证明绝对准确吗？",
   "a": "重复性描述多次落点的离散程度，准确性还取决于均值与目标之差。稳定零偏可造成两者显著不同。",
   "w": "固定接近方向后测均值和标准差，再反向接近查回差。",
   "b": 127,
   "p": 135,
   "l": [
    "4.5",
    "3.4",
    "2.7",
    "5.7",
    "13.2"
   ]
  },
  "5.7": {
   "i": "5.7",
   "k": "5",
   "t": "几何雅可比",
   "en": "Jacobians",
   "q": "转轴对工具点的线速度列怎么写？",
   "a": "同一坐标下取单位轴 z、轴上一点 o 和工具点 p。转轴列为 z×(p−o)，移动轴列为 z。",
   "w": "差分时扰动量用弧度。若 p 在转轴上，该列线量应为零。",
   "b": 149,
   "p": 157,
   "l": [
    "5.8",
    "5.9",
    "3.4",
    "2.7",
    "4.10"
   ]
  },
  "5.8": {
   "i": "5.8",
   "k": "5",
   "t": "奇异构型",
   "en": "Singularities",
   "q": "为什么匀速直线可能要求无限关节速度？",
   "a": "目标在趋近消失的速度方向上有非零投影时，对应逆映射的放大倍数随最小有效奇异值趋零而增长。",
   "w": "求残差和关节峰速。允许误差时可用阻尼，严格路径则需换构型或重规划。",
   "b": 151,
   "p": 159,
   "l": [
    "5.7",
    "5.9",
    "7.3",
    "7.4",
    "6.5"
   ]
  },
  "5.9": {
   "i": "5.9",
   "k": "5",
   "t": "虚功法",
   "en": "Static Forces In Manipulators",
   "q": "已知末端载荷怎样求等效关节力矩？",
   "a": "用同点同系的扳手 F 与雅可比 J，外载广义力为 JᵀF。静止抵抗外载需取相反号并考虑重力。",
   "w": "比较 FᵀJq̇ 与 (JᵀF)ᵀq̇，同时明确力由谁施加给谁。",
   "b": 153,
   "p": 161,
   "l": [
    "5.7",
    "5.8",
    "8.7",
    "9.3",
    "9.5"
   ]
  },
  "6.3": {
   "i": "6.3",
   "k": "6",
   "t": "移轴定理",
   "en": "Mass Distribution",
   "q": "质心惯量能直接用于关节轴吗？",
   "a": "先把惯量旋转到同一基。质心偏置 r 时增加 m[(rᵀr)I−rrᵀ]。",
   "w": "沿偏置方向的转动惯量增量应为零。",
   "b": 167,
   "p": 175,
   "l": [
    "6.5",
    "5.9"
   ]
  },
  "6.5": {
   "i": "6.5",
   "k": "6",
   "t": "牛顿欧拉递推",
   "en": "Iterative Newton-Euler Dynamic Formulation",
   "q": "外推和内推各传递什么？",
   "a": "向外传递角速度、角加速度和线加速度以求惯性力，再向内累计邻杆作用和力矩，投影到关节轴。",
   "w": "单杆静止时绕铰点验算重力矩，检查重力是否重复施加。",
   "b": 173,
   "p": 181,
   "l": [
    "6.3",
    "7.3",
    "7.4",
    "5.8"
   ]
  },
  "7.3": {
   "i": "7.3",
   "k": "7",
   "t": "三次轨迹",
   "en": "Joint-Space Schemes",
   "q": "静止起停的三次位置律如何缩放？",
   "a": "τ=t/T，q=q₀+Δq(3τ²−2τ³)。峰速为 1.5倍位移绝对值除以 T，峰加速度为 6倍位移绝对值除以 T²。",
   "w": "接上静止段时端点加速度有跳变。若要连续加速度，可增加端点约束并提高次数。",
   "b": 203,
   "p": 211,
   "l": [
    "7.4",
    "5.8",
    "6.5"
   ]
  },
  "7.4": {
   "i": "7.4",
   "k": "7",
   "t": "笛卡尔插值",
   "en": "Cartesian-Space Schemes",
   "q": "只检查起点终点的逆解会漏掉什么？",
   "a": "中间点可能落入工作空间空洞、跨越分支或逼近奇异。关节空间直插也不保证工具直线。",
   "w": "对整段检查可达、分支连续、关节速度和碰撞。",
   "b": 216,
   "p": 224,
   "l": [
    "7.3",
    "5.8",
    "6.5",
    "8.7"
   ]
  },
  "8.7": {
   "i": "8.7",
   "k": "8",
   "t": "末端刚度",
   "en": "Stiffness And Deflections",
   "q": "小变形下关节柔度如何映射？",
   "a": "无预载、结构视作刚体时，末端柔度近似 J Kq⁻¹Jᵀ。它把外力映射成末端小位移。",
   "w": "在多个姿态施加相同载荷，比较柔度方向。还要检查连杆挠曲。",
   "b": 247,
   "p": 255,
   "l": [
    "5.9",
    "9.3",
    "9.5",
    "11.4",
    "7.4"
   ]
  },
  "9.3": {
   "i": "9.3",
   "k": "9",
   "t": "二阶响应",
   "en": "Second-Order Linear Systems",
   "q": "怎样从期望阻尼比反求反馈增益？",
   "a": "对理想惯量 m 和 PD 闭环，特征式 ms²+Kd s+Kp。取 Kp=mωₙ²、Kd=2mζωₙ。",
   "w": "若已有黏性阻尼，先从所需总阻尼中扣除。再核查采样和饱和。",
   "b": 264,
   "p": 272,
   "l": [
    "9.5",
    "5.9",
    "8.7",
    "11.4"
   ]
  },
  "9.5": {
   "i": "9.5",
   "k": "9",
   "t": "控制律分解",
   "en": "Control-Law Partitioning",
   "q": "为什么把模型项与伺服项分开？",
   "a": "先求希望的加速度，再用惯量和偏置把它转成力矩。内层模型误差会破坏外层假定的二阶误差方程。",
   "w": "在轻载和重载两端复算响应，不能只验一个工作点。",
   "b": 273,
   "p": 281,
   "l": [
    "9.3",
    "5.9",
    "8.7",
    "11.4",
    "10.7"
   ]
  },
  "10.7": {
   "i": "10.7",
   "k": "10",
   "t": "能量法",
   "en": "Lyapunov Stability Analysis",
   "q": "能量导数非正就能说明回到目标吗？",
   "a": "非正首先说明能量不增长。证明渐近收敛还要分析导数为零处能长期停留的运动。",
   "w": "无阻尼弹簧能量守恒但持续振荡，可作反例。",
   "b": 303,
   "p": 311,
   "l": [
    "9.5",
    "11.4"
   ]
  },
  "11.4": {
   "i": "11.4",
   "k": "11",
   "t": "混合位置与力",
   "en": "The Hybrid Position/Force Control Problem",
   "q": "插入导向孔后如何切换任务约束？",
   "a": "在与接触面相适应的坐标中分配位置和力通道。接触状态变化时更新约束方向。",
   "w": "画出自由空间、首次接触、滑动三个阶段。约束法向上避免同时强制不相容的位置与力。",
   "b": 323,
   "p": 331,
   "l": [
    "5.9",
    "8.7",
    "9.3",
    "9.5",
    "10.7"
   ]
  },
  "12.4": {
   "i": "12.4",
   "k": "12",
   "t": "机器人语言",
   "en": "Requirements Of A Robot Programming Language",
   "q": "一条移动命令还隐含哪些状态？",
   "a": "工具、工件系、插补方式、速度、终点容差和外部信号共同决定执行结果。",
   "w": "将同一目标分别用关节点到点与工具直线重放，检查扫掠区域。",
   "b": 344,
   "p": 352,
   "l": [
    "11.4",
    "13.2"
   ]
  },
  "13.2": {
   "i": "13.2",
   "k": "13",
   "t": "离线编程",
   "en": "Central Issues In Olp Systems",
   "q": "仿真通过后为什么还会整体偏移？",
   "a": "离线模型与现场工装、基座和工具间的注册误差会传入所有目标。",
   "w": "比较多组姿态的误差方向，区分固定工装偏移和随腕转动的工具偏移。",
   "b": 355,
   "p": 363,
   "l": [
    "3.4",
    "2.7",
    "5.7",
    "4.10",
    "12.4"
   ]
  },
  "A": {
   "i": "A",
   "k": "A",
   "t": "半角代换",
   "en": "Trigonometric identities",
   "q": "半角代换漏掉哪个角？",
   "a": "t=tan(θ/2) 可把三角式转成有理式。θ=π 模 2π 时没有有限 t。",
   "w": "把这一角度单独代回原式。",
   "b": 372,
   "p": 380,
   "l": [
    "13.2",
    "B"
   ]
  },
  "B": {
   "i": "B",
   "k": "B",
   "t": "角序核验",
   "en": "The 24 angle-set conventions",
   "q": "为什么存在多套三角度约定？",
   "a": "先区分相邻轴不同的轴序，再区分固定轴和动轴。角序和旋转语义都决定结果。",
   "w": "从姿态矩阵往返，验矩阵一致即可，奇异处三元组不唯一。",
   "b": 374,
   "p": 382,
   "l": [
    "A",
    "C"
   ]
  },
  "C": {
   "i": "C",
   "k": "C",
   "t": "单角求解",
   "en": "Some inverse-kinematic formulas",
   "q": "a cosθ+b sinθ=c 如何先判可解？",
   "a": "令 r=√(a²+b²)。r>0 时化为 r cos(θ−atan2(b,a))=c，检查 c 的绝对值是否超过 r。",
   "w": "r=0 时单独检查 c，零则任意角都可，否则无解。",
   "b": 377,
   "p": 385,
   "l": [
    "B",
    "1.3"
   ]
  }
 },
 "g": [
  {
   "t": "审查 DH 模型与工具偏置",
   "l": [
    "3.4",
    "2.7",
    "5.7",
    "4.10",
    "13.2"
   ],
   "a": [
    "收集轴向草图、零位、传动比、法兰到工具的变换及三组测量。",
    "逐行按改进 DH 乘积展开。固定基座后先查法兰，再加工具。用差分核查转轴方向。",
    "平面两杆长 0.4、0.3 m，零位都指向 x。首轴转 90°、次轴 −90°，末端应为 (0.3,0.4) m。",
    "若末杆沿自身 x 轴另伸 0.1 m，结果应为 (0.4,0.4) m。偏置方向随末杆旋转。"
   ]
  },
  {
   "t": "按限速选择运动时间",
   "l": [
    "7.3",
    "7.4",
    "5.8",
    "6.5"
   ],
   "a": [
    "给出各轴位移、速度和加速度上限，假定三次静止起停，所有轴共用时长。",
    "每轴分别计算 1.5倍位移除以限速、6倍位移除以限加速度后开方，取全局最大值。",
    "位移 1 rad，限速 1 rad/s、限加速度 2 rad/s²，T 至少 √3 s，此时峰速约 0.866 rad/s。",
    "再检查整段力矩与工具路径。若改用直线插补，要重新检查逆解得到的关节速度。"
   ]
  },
  {
   "t": "从负载到闭环",
   "l": [
    "5.9",
    "8.7",
    "9.3",
    "9.5",
    "11.4"
   ],
   "a": [
    "先区分外载和驱动力矩，建立单轴等效惯量与阻尼模型。",
    "按响应目标求 PD 增益，逐轴核查力矩余量，再加入联动和接触。",
    "惯量 0.5 kg·m²，无黏性阻尼，ωₙ=10 rad/s、ζ=0.8，得到 Kp=50、Kd=8。静止初差 0.2 rad 时比例项需要 10 N·m。",
    "若可用力矩只有 6 N·m，线性预估已经失效。先在饱和模型中重算响应。"
   ]
  }
 ]
};
