const bookData = {
  "ch": {
    "1": {
      "id": "1",
      "t": "任务与运动表示",
      "b": 1,
      "e": 12,
      "q": "先写出哪些量由工艺决定",
      "a": "包装机按主轴相位封口，机器人按空间轮廓涂胶。前者关心相位映射，后者还要控制沿线速度。先选自变量和输出坐标，再把时间、路径与边界条件拆开。",
      "r": "§1.1–1.2 先把任务写成从时间到位形的映射。§1.3 将时间换成主轴角，控制器仍需按时间执行。§1.4 从单轴推广到多轴，§1.6 统一记号。",
      "x": "将“移动 100 mm”补成一条可计算规格。至少写起终状态、允许时间、限制、是否允许偏离直线和验收坐标系。",
      "g": 0,
      "c": [
        "1.1",
        "1.3",
        "1.4",
        "1.6"
      ],
      "toc": {
        "1.1": [
          "A General Overview on Trajectory Planning",
          1,
          11
        ],
        "1.2": [
          "One-dimensional Trajectories",
          3,
          13
        ],
        "1.3": [
          "Mechanical Cams and Electronic Cams",
          4,
          14
        ],
        "1.4": [
          "Multi-dimensional Trajectories",
          6,
          16
        ],
        "1.6": [
          "Notation",
          10,
          20
        ]
      }
    },
    "2": {
      "id": "2",
      "t": "基本运动规律",
      "b": 15,
      "e": 57,
      "q": "用边界条件筛选函数族",
      "a": "先数两端独立约束，再选函数。端点导数为零提高与停歇拼接的连续性，但中段可能更快。固定总时间做归一化比较，固定硬限值则反解各自所需时间。",
      "r": "§2.1 从线性、抛物线到高次多项式。§2.2–2.3 用简谐、摆线、椭圆与指数改变端部形状。§2.4 直接用有限谐波构造运动，同时联系第 7 章的结构响应。",
      "x": "同程同时间比较五次和摆线。五次峰速较低，摆线的峰 jerk 较低。先说哪种约束在起作用，再选曲线。",
      "g": 0,
      "c": [
        "2.1.4",
        "2.1.5",
        "2.1.6",
        "2.2.1",
        "2.2.2",
        "2.3",
        "2.4"
      ],
      "toc": {
        "2.1": [
          "Polynomial Trajectories",
          15,
          24
        ],
        "2.1.1": [
          "Linear trajectory (constant velocity)",
          17,
          26
        ],
        "2.1.2": [
          "Parabolic trajectory (constant acceleration)",
          18,
          27
        ],
        "2.1.3": [
          "Trajectory with asymmetric constant acceleration",
          21,
          30
        ],
        "2.1.4": [
          "Cubic trajectory",
          23,
          32
        ],
        "2.1.5": [
          "Polynomial of degree five",
          26,
          35
        ],
        "2.1.6": [
          "Polynomial of degree seven",
          28,
          37
        ],
        "2.1.7": [
          "Polynomials of higher degree",
          30,
          39
        ],
        "2.2": [
          "Trigonometric Trajectories",
          42,
          51
        ],
        "2.2.1": [
          "Harmonic trajectory",
          42,
          51
        ],
        "2.2.2": [
          "Cycloidal trajectory",
          43,
          52
        ],
        "2.2.3": [
          "Elliptic trajectory",
          45,
          54
        ],
        "2.3": [
          "Exponential Trajectories",
          47,
          56
        ],
        "2.4": [
          "Trajectories Based on the Fourier Series Expansion",
          51,
          60
        ],
        "2.4.1": [
          "Gutman 1-3",
          53,
          62
        ],
        "2.4.2": [
          "Freudenstein 1-3",
          54,
          63
        ],
        "2.4.3": [
          "Freudenstein 1-3-5",
          55,
          64
        ]
      }
    },
    "3": {
      "id": "3",
      "t": "分段运动与限幅",
      "b": 59,
      "e": 150,
      "q": "哪些阶段真正存在",
      "a": "从速度曲线面积恢复位移，从加速度曲线面积恢复速度增量。先假定平台存在，再用剩余距离检验。平台消失时解另一组方程。",
      "r": "§3.1–3.3 直线和不同过渡形式。§3.4 分离位移符号、端速、在线计算和指定时长问题，图 3.18 给出一般流程。§3.5–3.6 提高连续性或改变分段次数。§3.7–3.11 按速度或加速度形状组合过渡。",
      "x": "把位移逐步降到零，记录匀速段与恒加速段的消失顺序。降低 V 到 A²/J 以下再试，观察长程也达不到 A 的情形。",
      "g": 1,
      "c": [
        "3.2",
        "3.2.7",
        "3.4",
        "3.4.2",
        "3.4.3",
        "3.4.4",
        "3.5",
        "3.6",
        "3.7"
      ],
      "toc": {
        "3.1": [
          "Linear Trajectory with Circular Blends",
          59,
          67
        ],
        "3.2": [
          "Linear Trajectory with Parabolic Blends (Trapezoidal)",
          62,
          70
        ],
        "3.2.1": [
          "Trajectory with preassigned acceleration",
          65,
          73
        ],
        "3.2.2": [
          "Trajectory with preassigned acceleration and velocity",
          65,
          73
        ],
        "3.2.3": [
          "Synchronization of several trapezoidal trajectories",
          66,
          74
        ],
        "3.2.4": [
          "Trajectory through a sequence of points",
          67,
          75
        ],
        "3.2.5": [
          "Displacement time of a trapezoidal trajectory",
          69,
          77
        ],
        "3.2.6": [
          "Trajectory with assigned durations T and Ta",
          69,
          77
        ],
        "3.2.7": [
          "Trajectory with non-null initial and final velocities",
          70,
          78
        ],
        "3.3": [
          "Linear Trajectory with Polynomial Blends",
          76,
          84
        ],
        "3.4": [
          "Trajectory with Double S Velocity Profile",
          79,
          87
        ],
        "3.4.1": [
          "Computation of the trajectory for q1 > q0",
          88,
          96
        ],
        "3.4.2": [
          "Computation of the trajectory for q1 < q0",
          90,
          98
        ],
        "3.4.3": [
          "Double S with null initial and final velocities",
          90,
          98
        ],
        "3.4.4": [
          "On-line computation of the double S trajectory",
          93,
          101
        ],
        "3.4.5": [
          "Displacement time of a double S trajectory",
          101,
          109
        ],
        "3.4.6": [
          "Double S trajectory with assigned duration of the different phases",
          102,
          110
        ],
        "3.5": [
          "Fifteen Segments Trajectory",
          107,
          115
        ],
        "3.6": [
          "Piecewise Polynomial Trajectory",
          117,
          125
        ],
        "3.7": [
          "Modified Trapezoidal Trajectory",
          119,
          127
        ],
        "3.8": [
          "Modified Sinusoidal Trajectory",
          124,
          132
        ],
        "3.9": [
          "Modified Cycloidal Trajectory",
          127,
          135
        ],
        "3.10": [
          "Constant Velocity/Acceleration Trajectories with Cycloidal or Harmonic Blends",
          133,
          141
        ],
        "3.10.1": [
          "Constraints on the velocity profile",
          133,
          141
        ],
        "3.10.2": [
          "Constraints on the acceleration profile",
          135,
          143
        ],
        "3.10.3": [
          "Minimum-time trajectories",
          140,
          148
        ],
        "3.11": [
          "Trajectories with Constant Acceleration and Cycloidal/Cubic Blends",
          144,
          152
        ]
      }
    },
    "4": {
      "id": "4",
      "t": "多点轨迹与在线规划",
      "b": 151,
      "e": 219,
      "q": "哪些点必须在给定时刻经过",
      "a": "严格定时过点用插值，测量数据先区分噪声与硬约束，运行中目标频繁变化则讨论在线可达性。改变节点时刻会改变整条插值曲线的导数。",
      "r": "§4.1–4.3 比较幂基、正交基和三角基。§4.4 用速度或加速度作未知量构造三次样条，扩展至周期、附加边界、平滑和时间优化。§4.5 提高连续性，§4.6 改为逐周期更新状态。",
      "x": "用三个点 0、1、0 检查自然样条的起点速度。若首尾必须从静止接入，就要重新选边界，不能只看图像是否穿过点。",
      "g": 2,
      "c": [
        "4.1",
        "4.4",
        "4.4.2",
        "4.4.5",
        "4.4.6",
        "4.5",
        "4.6"
      ],
      "toc": {
        "4.1": [
          "Interpolation by Polynomial Functions",
          151,
          159
        ],
        "4.2": [
          "Orthogonal Polynomials",
          155,
          163
        ],
        "4.3": [
          "Trigonometric Polynomials",
          164,
          172
        ],
        "4.4": [
          "Cubic Splines",
          166,
          174
        ],
        "4.4.1": [
          "Computation of the coefficients for assigned initial and final velocities",
          169,
          177
        ],
        "4.4.2": [
          "Periodic cubic splines",
          172,
          180
        ],
        "4.4.3": [
          "Cubic splines with assigned initial and final velocities: computation based on the accelerations",
          175,
          183
        ],
        "4.4.4": [
          "Cubic splines with assigned initial and final velocities and accelerations",
          177,
          185
        ],
        "4.4.5": [
          "Smoothing cubic splines",
          180,
          188
        ],
        "4.4.6": [
          "Choice of the time instants and optimization of cubic splines",
          188,
          196
        ],
        "4.5": [
          "B-spline Functions for Trajectories with High Degree of Continuity",
          194,
          202
        ],
        "4.6": [
          "Nonlinear Filters for Optimal Trajectory Planning",
          208,
          216
        ],
        "4.6.1": [
          "Online trajectory planner with velocity, acceleration and jerk constraints",
          209,
          217
        ],
        "4.6.2": [
          "Online trajectory planner with velocity and acceleration constraints",
          216,
          224
        ]
      }
    },
    "5": {
      "id": "5",
      "t": "变换、缩放与同步",
      "b": 223,
      "e": 244,
      "q": "一条现成轨迹怎样复用",
      "a": "平移、镜像和时间重标定的作用不同。若各轴独立减速，原有相位关系可能改变。先求共同时间系数，再把新轨迹放回动力学模型。",
      "r": "§5.1 在位置和时间上变换。§5.2 式 (5.4)–(5.6) 把归一化导数换成物理导数，再讨论力矩限制。§5.3 用主从关系描述同步，图 5.16 比较同一主轴下的不同从动规律。",
      "x": "相同轨迹用时变为 1.25 倍，速度、加速度、jerk 分别变为 0.8、0.64、0.512 倍。静态重力项保持原值。",
      "g": 3,
      "c": [
        "5.1",
        "5.2.1",
        "5.2.2",
        "5.3"
      ],
      "toc": {
        "5.1": [
          "Geometric Modification of a Trajectory",
          223,
          229
        ],
        "5.2": [
          "Scaling in Time",
          228,
          234
        ],
        "5.2.1": [
          "Kinematic scaling",
          230,
          236
        ],
        "5.2.2": [
          "Dynamic Scaling",
          236,
          242
        ],
        "5.3": [
          "Synchronization of Trajectories",
          241,
          247
        ]
      }
    },
    "6": {
      "id": "6",
      "t": "驱动器与运动规律匹配",
      "b": 245,
      "e": 264,
      "q": "峰值、热负荷与节拍能否同时满足",
      "a": "把完整周期投影到电机速度与力矩平面，同时核对连续负载和间歇区。归一化系数可以先筛选候选曲线，不能取代对实际负载和转速的计算。",
      "r": "§6.1 从电机工作区域和均方根条件反推可行性。§6.2 用峰值和 RMS 系数比较轨迹。§6.2.1 固定时间比例比较梯形与双 S，图 6.15 的耗时差只对例中约束成立。",
      "x": "若只把 jerk 设为有限而不改变时间，恒加速平台通常得抬高。复算峰力矩后，再决定延长时间还是改变过渡比例。",
      "g": 3,
      "c": [
        "6.1",
        "6.1.1",
        "6.2",
        "6.2.1"
      ],
      "toc": {
        "6.1": [
          "Trajectories and Electric Motors",
          245,
          251
        ],
        "6.1.1": [
          "Trajectories and choice of the actuator",
          247,
          253
        ],
        "6.2": [
          "Characteristics of the Motion Profiles",
          250,
          256
        ],
        "6.2.1": [
          "Comparison between trapezoidal and double S trajectories",
          256,
          262
        ]
      }
    },
    "7": {
      "id": "7",
      "t": "结构振动与频域设计",
      "b": 265,
      "e": 338,
      "q": "末端停稳为何比指令结束更晚",
      "a": "先明确在哪个位置观察误差。比较运动中最大变形、停后残振和真正可进入下一工序的时间。再将加速度谱与结构模态重叠分析，最后选择修改输入或改变前馈。",
      "r": "§7.1–7.2 从单、多自由度及非线性模型到时域比较。§7.3 从单次谱到周期谐波和时间缩放。§7.4 比较 Polydyne、输入整形、滤波和模型逆。图 7.46 与 7.67 分别说明频率误差和模型失配。",
      "x": "以标称频率及上下偏差三种情况比较原曲线与整形曲线。若整形增加的等待长于节省的稳定时间，则生产节拍反而变慢。",
      "g": 4,
      "c": [
        "7.1",
        "7.2",
        "7.3.1",
        "7.3.3",
        "7.3.4",
        "7.4.1",
        "7.4.2",
        "7.4.3"
      ],
      "toc": {
        "7.1": [
          "Models for Analysis of Vibrations",
          265,
          271
        ],
        "7.1.1": [
          "Linear model with one degree of freedom",
          266,
          272
        ],
        "7.1.2": [
          "Linear model with n degrees of freedom",
          267,
          273
        ],
        "7.1.3": [
          "Nonlinear model with one degree of freedom",
          269,
          275
        ],
        "7.1.4": [
          "Nonlinear model with n degrees of freedom",
          270,
          276
        ],
        "7.2": [
          "Analysis of the Trajectories in the Time Domain",
          271,
          277
        ],
        "7.3": [
          "Analysis of the Trajectories in the Frequency Domain",
          285,
          291
        ],
        "7.3.1": [
          "Frequency spectrum of some elementary trajectories",
          287,
          293
        ],
        "7.3.2": [
          "Numerical computation of the frequency spectrum of generic trajectories",
          294,
          300
        ],
        "7.3.3": [
          "Harmonic content of periodic trajectories",
          299,
          305
        ],
        "7.3.4": [
          "Scaling and frequency properties of a trajectory",
          303,
          309
        ],
        "7.4": [
          "Frequency Modifications of Trajectories",
          304,
          310
        ],
        "7.4.1": [
          "Polydyne and splinedyne functions",
          305,
          311
        ],
        "7.4.2": [
          "Input filtering and shaping",
          318,
          324
        ],
        "7.4.3": [
          "Feedforward based on the inversion of the plant dynamics",
          330,
          336
        ]
      }
    },
    "8": {
      "id": "8",
      "t": "空间曲线与工具姿态",
      "b": 341,
      "e": 414,
      "q": "几何公差如何改变曲线选择",
      "a": "先把硬点、容差带、入口方向和姿态约束分开。全局法统一处理数据，局部法方便修补拐角。比较时先固定公差，检查参数导数与曲率，再进入时间规划。",
      "r": "§8.1–8.3 定义连续性、工具方向及运动基元。§8.4–8.8 从插值到逼近、混合、平滑与高连续性样条。§8.9–8.11 用有理权重、局部 Bézier 和折线过渡控制形状。",
      "x": "要求刀具沿曲线法向时，先说明法向来自曲面还是曲线。直线区的曲率法向可能无定义，应另给参考方向或延续上一姿态。",
      "g": 5,
      "c": [
        "8.1",
        "8.2",
        "8.3",
        "8.4",
        "8.6",
        "8.9",
        "8.10",
        "8.11"
      ],
      "toc": {
        "8.1": [
          "Introduction",
          341,
          346
        ],
        "8.1.1": [
          "Continuity of the geometric path and continuity of the trajectory",
          343,
          348
        ],
        "8.1.2": [
          "Global and local interpolation/approximation",
          346,
          351
        ],
        "8.2": [
          "Orientation of the Tool",
          347,
          352
        ],
        "8.2.1": [
          "Case of independent position and orientation",
          347,
          352
        ],
        "8.2.2": [
          "Case of position and orientation coupled",
          353,
          358
        ],
        "8.3": [
          "Definition of the Geometric Path Through Motion Primitives",
          356,
          361
        ],
        "8.4": [
          "Global Interpolation",
          359,
          364
        ],
        "8.4.1": [
          "Definition of the set {ūk }",
          359,
          364
        ],
        "8.4.2": [
          "Cubic B-spline interpolation",
          360,
          365
        ],
        "8.5": [
          "Global Approximation",
          364,
          369
        ],
        "8.5.1": [
          "Knots choice",
          366,
          371
        ],
        "8.6": [
          "A Mixed Interpolation/Approximation Technique",
          368,
          373
        ],
        "8.7": [
          "Smoothing Cubic B-splines",
          371,
          376
        ],
        "8.7.1": [
          "Smoothing B-splines with assigned start/end points and directions",
          373,
          378
        ],
        "8.8": [
          "B-spline Functions for Trajectories with High Degree of Continuity",
          376,
          381
        ],
        "8.9": [
          "Use of Nurbs for Trajectory Generation",
          391,
          396
        ],
        "8.10": [
          "Local Interpolation with Bézier Curves",
          393,
          398
        ],
        "8.10.1": [
          "Computation of the tangent and curvature vectors",
          394,
          399
        ],
        "8.10.2": [
          "Cubic Bézier curves interpolation",
          395,
          400
        ],
        "8.10.3": [
          "Quintic Bézier curves interpolation",
          400,
          405
        ],
        "8.11": [
          "Linear Interpolation with Polynomial Blends",
          406,
          411
        ]
      }
    },
    "9": {
      "id": "9",
      "t": "从路径到可执行轨迹",
      "b": 415,
      "e": 453,
      "q": "进给、几何与轴限制怎样联立",
      "a": "将参数进度、真实弧长和控制时钟区分开。先由几何导数获得实际进给，再由进给目标求参数更新。验证结果要回到笛卡尔空间和每个执行轴。",
      "r": "§9.1–9.3 比较线性参数缩放与一般运动律。§9.4–9.5 从恒进给推广到变进给，图 9.8–9.11 可对照参数更新误差。§9.6 比较多项式过渡、B 样条、平滑和运动基元逼近。",
      "x": "在 p(u)=(u,u²) 上令 u=t，进给从 1 增至 √5。希望恒速时，求 u̇=F/√(1+4u²)，再检查起停与法向加速度。",
      "g": 5,
      "c": [
        "9.1",
        "9.2",
        "9.4",
        "9.5",
        "9.6"
      ],
      "toc": {
        "9.1": [
          "Introduction",
          415,
          420
        ],
        "9.2": [
          "Constant Scaling",
          416,
          421
        ],
        "9.3": [
          "Generic Motion Law",
          418,
          423
        ],
        "9.4": [
          "Constant Feed Rate",
          421,
          426
        ],
        "9.5": [
          "Generic Feed Rate Profile",
          424,
          429
        ],
        "9.6": [
          "Integration of Geometric Path and Motion Law for Complex 3D Tasks",
          429,
          434
        ],
        "9.6.1": [
          "Linear trajectory with polynomial blends",
          429,
          434
        ],
        "9.6.2": [
          "B-spline trajectory",
          440,
          445
        ],
        "9.6.3": [
          "Smoothing B-spline trajectory",
          445,
          450
        ],
        "9.6.4": [
          "B-spline approximation of a trajectory based on motion primitives",
          449,
          454
        ]
      }
    },
    "A": {
      "id": "A",
      "t": "数值计算",
      "b": 457,
      "e": 466,
      "q": "把公式写成稳定的程序",
      "a": "系数表用于核对，工程实现要明确局部时间、系数升降序和导数单位。分段问题优先利用带状结构，并用原始约束回代。",
      "r": "§A.1–A.3 查归一化系数、4-3-4 及线性系统。§A.4–A.5 实现多项式和普通或循环三对角系统求解。",
      "x": "验证 f(0)、f(1) 及端点导数。系数次序写反往往能在第一个断言暴露。",
      "g": 2,
      "c": [
        "A.3",
        "A.4",
        "A.5"
      ],
      "toc": {
        "A.1": [
          "Parameters of normalized polynomials qN (τ )",
          457,
          460
        ],
        "A.2": [
          "Parameters of the Trajectory ‘4-3-4’",
          461,
          464
        ],
        "A.3": [
          "Solution of the Equation M k = q",
          461,
          464
        ],
        "A.4": [
          "Efficient Evaluation of Polynomial Functions",
          463,
          466
        ],
        "A.5": [
          "Numerical Solution of Tridiagonal Systems",
          464,
          467
        ],
        "A.5.1": [
          "Tridiagonal systems",
          464,
          467
        ],
        "A.5.2": [
          "Cyclic tridiagonal systems",
          465,
          468
        ]
      }
    },
    "B": {
      "id": "B",
      "t": "样条与贝塞尔计算",
      "b": 467,
      "e": 487,
      "q": "把控制多边形变成可求导的曲线",
      "a": "先定义次数、节点向量和控制点。用基函数解插值条件，再用控制点差分求导。若在线计算预算紧，可预先转换成逐段幂基。",
      "r": "§B.1 从基函数、求值、导数到 pp 形式。§B.2 引入有理权重。§B.3 用 Bézier 递推和控制柄解释端点导数。",
      "x": "将所有控制点同时平移一个向量。若结果没有同量平移，先查基函数和是否为 1，再查端点索引。",
      "g": 5,
      "c": [
        "B.1",
        "B.1.4",
        "B.2",
        "B.3"
      ],
      "toc": {
        "B.1": [
          "B-spline Functions",
          467,
          470
        ],
        "B.1.1": [
          "B-spline basis functions",
          467,
          470
        ],
        "B.1.2": [
          "Definition and properties of B-splines",
          471,
          474
        ],
        "B.1.3": [
          "Evaluation of a B-spline curve",
          474,
          477
        ],
        "B.1.4": [
          "Derivative of a B-spline curve",
          475,
          478
        ],
        "B.1.5": [
          "Conversion from B-form to Piecewise Polynomial form (pp-form)",
          479,
          482
        ],
        "B.2": [
          "Definition and Properties of Nurbs",
          481,
          484
        ],
        "B.3": [
          "Definition and Properties of Bézier Curves",
          483,
          486
        ],
        "B.3.1": [
          "Evaluation of a Bézier curve",
          484,
          487
        ],
        "B.3.2": [
          "Derivatives of a Bézier curve",
          486,
          489
        ]
      }
    },
    "C": {
      "id": "C",
      "t": "姿态表示",
      "b": 489,
      "e": 493,
      "q": "让不同软件读懂同一个旋转",
      "a": "写清主动或被动、轴序、参考系与角度单位。用矩阵作为交换核验，按需转成轴角或 RPY。参数奇异不等同于机构奇异。",
      "r": "§C.1–C.2 对照旋转矩阵与轴角。§C.3–C.4 区分欧拉角与滚转俯仰偏航的约定，再回到 §8.2 选择插值方案。",
      "x": "取绕 z 轴正转 90° 的主动旋转，右手系下单位 x 向量应变成单位 y。用两个不交换的旋转继续测轴序。",
      "g": 5,
      "c": [
        "C.1",
        "C.2",
        "C.4"
      ],
      "toc": {
        "C.1": [
          "Rotation Matrices",
          489,
          491
        ],
        "C.1.1": [
          "Elementary rotation matrices",
          490,
          492
        ],
        "C.2": [
          "Angle-Axis Representation",
          490,
          492
        ],
        "C.3": [
          "Euler Angles",
          491,
          493
        ],
        "C.4": [
          "Roll-Pitch-Yaw Angles",
          493,
          495
        ]
      }
    },
    "D": {
      "id": "D",
      "t": "频谱与离散分析",
      "b": 495,
      "e": 501,
      "q": "让频谱的横轴和幅值可复现",
      "a": "先辨别单次、周期或离散记录。分别注明变换约定、采样间隔、观测长度和归一化。峰的位置和峰的高度需要各自的校验信号。",
      "r": "§D.1–D.2 对照傅里叶变换与级数。§D.3–D.4 过渡到离散时间、DFT 与 FFT，再回读 §7.3 的加速度谱。",
      "x": "用 fs=1000 Hz、N=2000 验证 0.5 Hz 栅格。10 Hz 的整周期余弦在第 20 个正频率索引出现，索引从 0 开始。",
      "g": 4,
      "c": [
        "D.1",
        "D.2",
        "D.4"
      ],
      "toc": {
        "D.1": [
          "Fourier Transform of a Continuous Time Function",
          495,
          496
        ],
        "D.1.1": [
          "Main properties of the Fourier transform",
          496,
          497
        ],
        "D.2": [
          "Fourier Series of a Periodic Continuous Function",
          497,
          498
        ],
        "D.3": [
          "Fourier Transform of a Discrete Time Function",
          498,
          499
        ],
        "D.3.1": [
          "Discrete Fourier transform",
          499,
          500
        ],
        "D.4": [
          "Fourier Analysis of Signals Using DFT (and FFT)",
          500,
          501
        ]
      }
    }
  },
  "c": {
    "1.1": {
      "i": "1.1",
      "k": "1",
      "t": "路径与轨迹",
      "en": "geometric path",
      "q": "同一条路径为什么能对应无数条轨迹？",
      "a": "路径 p(u) 描述点的次序。再给进度 u(t)，才得到可按时钟执行的 p(u(t))。",
      "w": "先问验收的是轮廓、到达时间，还是二者。固定路径允许重新定时，固定到达时刻会限制这种自由。",
      "l": [
        "9.1"
      ],
      "b": 1,
      "p": 11
    },
    "1.3": {
      "i": "1.3",
      "k": "1",
      "t": "电子凸轮",
      "en": "electronic cam",
      "q": "主轴转速翻倍，从轴加速度一定变成四倍吗？",
      "a": "从轴 q=f(θ)，a=f″(θ)ω²+f′(θ)α。只有恒速或相应缩放主轴加速度等条件下才成立。",
      "w": "在同一相位比较。匀速工况看不到第二项，启动和停机必须另查。",
      "l": [
        "5.3"
      ],
      "b": 4,
      "p": 14
    },
    "1.4": {
      "i": "1.4",
      "k": "1",
      "t": "关节与操作空间",
      "en": "joint space",
      "q": "每个轴都平滑且同时到达，刀尖就走直线吗？",
      "a": "不能保证。正运动学一般是非线性映射，各轴还可能采用不同进度。",
      "w": "直线是硬约束时先在任务空间定义路径，再沿连续的逆解分支验证关节速度和加速度。",
      "l": [
        "8.1",
        "5.3"
      ],
      "b": 6,
      "p": 16
    },
    "1.6": {
      "i": "1.6",
      "k": "1",
      "t": "加加速度",
      "en": "jerk",
      "q": "加速度有界能否推出 jerk 有界？",
      "a": "不能。jerk 是位置三阶时间导数，加速度有跳变时理想 jerk 含冲激。snap 是位置四阶导数。",
      "w": "区分各段内部、切换点左右极限和与静止段的拼接。只查各段内部会漏掉冲击。",
      "l": [
        "3.4",
        "3.5"
      ],
      "b": 10,
      "p": 20
    },
    "2.1.4": {
      "i": "2.1.4",
      "k": "2",
      "t": "三次运动律",
      "en": "cubic trajectory",
      "q": "三次多项式为何适合指定端点位置和速度？",
      "a": "四个系数对应四个独立条件。零端速归一化式为 3u²−2u³，u 从 0 到 1。",
      "w": "二阶导数在两端为 6 和 −6。接静止段时加速度跳变，再拉长有限时长也消不掉跳变。",
      "l": [
        "2.1.5"
      ],
      "b": 23,
      "p": 32
    },
    "2.1.5": {
      "i": "2.1.5",
      "k": "2",
      "t": "五次运动律",
      "en": "polynomial of degree five",
      "q": "静止到静止且两端加速度为零，五次式怎么写？",
      "a": "q=q₀+h(10u³−15u⁴+6u⁵)，u=(t−t₀)/T，h=q₁−q₀。六个约束恰好定六个系数。",
      "w": "峰速为 1.875 abs(h)/T。端点内侧 jerk 为 60h/T³，接静止段只保证 C²。",
      "l": [
        "5.2.1",
        "2.1.6"
      ],
      "b": 26,
      "p": 35
    },
    "2.1.6": {
      "i": "2.1.6",
      "k": "2",
      "t": "七次运动律",
      "en": "seventh degree",
      "q": "如何让静止段接入时连 jerk 都连续？",
      "a": "给两端各四个条件，指定位置及一至三阶导数。零导数归一化式为 35u⁴−84u⁵+70u⁶−20u⁷。",
      "w": "同程同时间的峰速系数为 2.1875，高于五次的 1.875。需要复核驱动速度余量。",
      "l": [
        "6.2"
      ],
      "b": 28,
      "p": 37
    },
    "2.2.1": {
      "i": "2.2.1",
      "k": "2",
      "t": "简谐运动",
      "en": "harmonic trajectory",
      "q": "半余弦位移能平顺接上停歇吗？",
      "a": "归一化位移 (1−cos πu)/2 的端速为零，但端加速度非零，所以仅达 C¹。",
      "w": "若连续往复，接头两侧可能具有相同加速度。先写实际相邻段再评估。",
      "l": [
        "2.2.2"
      ],
      "b": 42,
      "p": 51
    },
    "2.2.2": {
      "i": "2.2.2",
      "k": "2",
      "t": "摆线运动",
      "en": "cycloidal trajectory",
      "q": "摆线为什么能与静止段保持 C²？",
      "a": "位移 u−sin(2πu)/(2π) 的一阶和二阶导数在两端均为零。",
      "w": "峰速系数 2，峰加速度系数 2π，峰 jerk 系数 4π²。与五次式比较时要统一位移和时间。",
      "l": [
        "2.1.5",
        "6.2"
      ],
      "b": 43,
      "p": 52
    },
    "2.3": {
      "i": "2.3",
      "k": "2",
      "t": "指数型运动律",
      "en": "exponential trajectories",
      "q": "为什么考虑用指数型函数构造光滑速度？",
      "a": "可让速度及多阶导数在端点衰减到零，再用速度积分和总面积归一化构造位移。",
      "w": "直接在端点计算含倒数的指数表达式会有数值问题。按极限赋值，验证积分后的终点。",
      "l": [
        "A.4"
      ],
      "b": 47,
      "p": 56
    },
    "2.4": {
      "i": "2.4",
      "k": "2",
      "t": "有限谐波设计",
      "en": "Fourier series",
      "q": "运动律名称中的 1-3-5 表示什么？",
      "a": "它表示组合选定基频的一、三、五次谐波，调系数以满足边界和形状要求。",
      "w": "先确定全周期，再把谐波序号换算成 Hz。停歇和截断会改变实际驱动周期的频谱。",
      "l": [
        "7.3.3",
        "D.2"
      ],
      "b": 51,
      "p": 60
    },
    "3.2": {
      "i": "3.2",
      "k": "3",
      "t": "梯形与三角形",
      "en": "trapezoidal",
      "q": "短行程怎么判断能否达到限速 V？",
      "a": "对称、零端速且加速度幅值 A 时，加减速所需总距离 V²/A。距离 L 小于它，峰速只能到 √(AL)。",
      "w": "短程 T=2√(L/A)，长程 T=L/V+V/A。等号处匀速段为零。理想梯形不满足有限 jerk。",
      "l": [
        "3.4"
      ],
      "b": 62,
      "p": 70
    },
    "3.2.7": {
      "i": "3.2.7",
      "k": "3",
      "t": "非零端速",
      "en": "non-null initial",
      "q": "为什么不能直接套用静止起停的梯形公式？",
      "a": "沿正向以 A 加速再减速、无匀速段时，峰速平方为 AL+(v₀²+v₁²)/2。",
      "w": "先验同向端速不超 V 且 L≥abs(v₁²−v₀²)/(2A)。不足时单调运动不可行。反向或受 jerk 限制须重算。",
      "l": [
        "3.4.2"
      ],
      "b": 70,
      "p": 78
    },
    "3.4": {
      "i": "3.4",
      "k": "3",
      "t": "双 S 曲线",
      "en": "double S",
      "q": "七段式 S 曲线的七段如何记？",
      "a": "对称零端速情形，jerk 依次为 +J、0、−J、0、−J、0、+J。积分得分段线性加速度和连续速度。",
      "w": "中间的零对应匀速，两侧的零对应恒加速度。允许某些段时长为零，不能把负时长简单截为零。",
      "l": [
        "3.4.3",
        "6.2.1"
      ],
      "b": 79,
      "p": 87
    },
    "3.4.2": {
      "i": "3.4.2",
      "k": "3",
      "t": "反向运动",
      "en": "negative displacement",
      "q": "如何把负位移转成正行程问题？",
      "a": "取 σ=sign(q₁−q₀)，改用 x=σ(q−q₀)。速度、加速度和 jerk 都随 σ 变号，解出后逆变换。",
      "w": "不对称限值也要变换并交换上下界。零位移应单独处理，还要看初始运动状态。",
      "l": [
        "5.1"
      ],
      "b": 90,
      "p": 98
    },
    "3.4.3": {
      "i": "3.4.3",
      "k": "3",
      "t": "短程双 S",
      "en": "double S",
      "q": "双 S 在未达限速时怎样判断能否达到 A？",
      "a": "零端速、零端加速度、对称约束。若 L≥2A³/J² 可达 A，否则单个 jerk 上升段 tⱼ=(L/(2J))^(1/3)。",
      "w": "先用 V 判断有没有匀速段。低限速 V<A²/J 时，即使行程很长也达不到 A。",
      "l": [
        "3.4",
        "3.2"
      ],
      "b": 92,
      "p": 100
    },
    "3.4.4": {
      "i": "3.4.4",
      "k": "3",
      "t": "在线双 S",
      "en": "on-line computation",
      "q": "在线改目标时为何需要保留当前加速度？",
      "a": "受 jerk 限制时加速度不能瞬时重置。下一周期的可达速度和所需制动距离都依赖当前加速度。",
      "w": "保存 q、v、a 和采样时间，先判能否刹停。已越过可行边界要报告超调或重新规划需求。",
      "l": [
        "4.6"
      ],
      "b": 93,
      "p": 101
    },
    "3.5": {
      "i": "3.5",
      "k": "3",
      "t": "十五段运动律",
      "en": "fifteen segments",
      "q": "怎样把双 S 再提高一阶连续性？",
      "a": "用分段恒定的 snap 改变 jerk，让 jerk 逐渐建立和消退。典型完整形态有十五段。",
      "w": "新的时间参数会挤占原有平台。逐段积分并重验位移，尤其检查短行程的退化。",
      "l": [
        "1.6"
      ],
      "b": 107,
      "p": 115
    },
    "3.6": {
      "i": "3.6",
      "k": "3",
      "t": "4-3-4 拼接",
      "en": "piecewise polynomial",
      "q": "两段四次夹一段三次，共有多少系数？",
      "a": "5+4+5=14。可用六个段端位置条件、首尾各两个导数条件和两个接头各两项导数连续条件闭合。",
      "w": "这是一个 C² 约束计数方案。各段时长先固定为正，再检查方程秩和接头残差。",
      "l": [
        "A.3",
        "4.4"
      ],
      "b": 117,
      "p": 125
    },
    "3.7": {
      "i": "3.7",
      "k": "3",
      "t": "修正型运动律",
      "en": "modified trapezoidal",
      "q": "修正梯形、修正正弦和修正摆线有什么共同设计思路？",
      "a": "把加速度的建立、保持、过零和回落拆开设计，以不同过渡段改变峰值与频谱。",
      "w": "与普通梯形比较时同时列出总时间、峰加速度、RMS 和接头连续阶。曲线更圆滑仍可能需要更高峰值。",
      "l": [
        "6.2.1",
        "7.3.1"
      ],
      "b": 119,
      "p": 127
    },
    "4.1": {
      "i": "4.1",
      "k": "4",
      "t": "全局多项式",
      "en": "polynomial interpolation",
      "q": "为什么加了一个插值点，远处曲线也变了？",
      "a": "全局多项式的系数由全部条件共同决定。点越多所需次数通常越高，数据扰动可能放大。",
      "w": "检查点间振荡和端部超调。更换正交基有助于数值计算，但同一个唯一插值多项式的形状不会因此改变。",
      "l": [
        "4.4"
      ],
      "b": 151,
      "p": 159
    },
    "4.4": {
      "i": "4.4",
      "k": "4",
      "t": "三次样条",
      "en": "cubic spline",
      "q": "n 段三次样条插值且内点 C²，还缺几个条件？",
      "a": "4n 个未知量，2n 个端值条件，2(n−1) 个一、二阶连续条件，仍缺两个标量条件。",
      "w": "按物理边界选夹持端速、自然边界或周期条件。自然边界给零端加速度，未指定零端速。",
      "l": [
        "A.5",
        "4.4.2"
      ],
      "b": 166,
      "p": 174
    },
    "4.4.2": {
      "i": "4.4.2",
      "k": "4",
      "t": "周期样条",
      "en": "periodic cubic",
      "q": "循环运行只令首尾位置相同够吗？",
      "a": "若要求 C²，还需首尾速度和加速度一致，首尾未知量发生耦合。",
      "w": "将周期末和下一周期初放到同一时间轴。普通三对角算法若忽略角上的非零项会破坏接缝。",
      "l": [
        "A.5",
        "1.3"
      ],
      "b": 172,
      "p": 180
    },
    "4.4.5": {
      "i": "4.4.5",
      "k": "4",
      "t": "平滑样条",
      "en": "smoothing cubic",
      "q": "测量点有噪声，如何在贴合与平滑间权衡？",
      "a": "最小化加权残差平方和加 λ 倍的二阶导数平方积分。此写法中 λ 增大会更偏向平滑。",
      "w": "控制点权重与平滑参数作用不同。硬性过点用等式约束，且核对所用库的参数方向。",
      "l": [
        "8.6"
      ],
      "b": 180,
      "p": 188
    },
    "4.4.6": {
      "i": "4.4.6",
      "k": "4",
      "t": "节点时间分配",
      "en": "centripetal",
      "q": "经过同一组点，怎样改善局部速度过高？",
      "a": "检查相邻位移和时间差之比。自由时刻可试等间隔、弦长或弦长平方根分配，再根据超限段调整。",
      "w": "每次更改时刻都要重新解样条。若重复点表示停歇，不能让弦长规则分配出零时长。",
      "l": [
        "8.4",
        "5.2.1"
      ],
      "b": 188,
      "p": 196
    },
    "4.5": {
      "i": "4.5",
      "k": "4",
      "t": "高连续性样条",
      "en": "B-spline",
      "q": "一般三次 B 样条在简单内节点能保证 jerk 连续吗？",
      "a": "通常只保证 C²。需要 C³ 可用四次配简单内节点，需要 C⁴ 可用五次。",
      "w": "还要匹配边界导数及时间律。升次数后重复节点仍会降低连续阶。",
      "l": [
        "B.1",
        "8.1"
      ],
      "b": 194,
      "p": 202
    },
    "4.6": {
      "i": "4.6",
      "k": "4",
      "t": "非线性在线滤波",
      "en": "nonlinear filter",
      "q": "二阶和三阶在线规划器怎么选？",
      "a": "速度和加速度受限时可考虑二阶。还需限制 jerk 时引入加速度状态，并对 jerk 进行决策。",
      "w": "跟踪新命令时测量滞后、超调及约束切换后的状态。在线跟踪不自动保证逐个按时穿过路点。",
      "l": [
        "3.4.4"
      ],
      "b": 208,
      "p": 216
    },
    "5.1": {
      "i": "5.1",
      "k": "5",
      "t": "几何变换",
      "en": "geometric modification",
      "q": "位置平移、幅值缩放各怎样影响导数？",
      "a": "q̃=b+cq 时，常数 b 对各阶导数无影响，所有正阶导数乘 c。",
      "w": "镜像时保留符号检查单向极限。几何平移可能改变重力矩和工作空间可达性。",
      "l": [
        "3.4.2",
        "5.2.2"
      ],
      "b": 223,
      "p": 229
    },
    "5.2.1": {
      "i": "5.2.1",
      "k": "5",
      "t": "时间缩放",
      "en": "kinematic scaling",
      "q": "速度合格、加速度和 jerk 超限，时长至少放大几倍？",
      "a": "保持形状和位移，取 r=max(1,v峰/V,√(a峰/A),(j峰/J)^(1/3))。新时长 rT，导数按 r 的相应次幂相除。",
      "w": "公式用绝对峰值和正限值。固定非零端速、指定中间时刻或导数跳变时不能直接套用。",
      "l": [
        "2.1.5",
        "5.2.2"
      ],
      "b": 230,
      "p": 236
    },
    "5.2.2": {
      "i": "5.2.2",
      "k": "5",
      "t": "动力学缩放",
      "en": "dynamic scaling",
      "q": "动作慢一倍，电机力矩会变为四分之一吗？",
      "a": "同路径匀比例放慢两倍，刚体惯性和速度二次项缩为四分之一。重力不变，黏性摩擦减半。",
      "w": "按各项带符号重算。慢速时静态负载仍可能超过可用力矩，不能仅看原峰值。",
      "l": [
        "6.1.1"
      ],
      "b": 236,
      "p": 242
    },
    "5.3": {
      "i": "5.3",
      "k": "5",
      "t": "多轴同步",
      "en": "synchronization",
      "q": "同时到达与全程同步有什么区别？",
      "a": "同一结束时刻只约束终点。要求全过程配合时让各轴使用公共进度 s(t)，按各自映射 qᵢ=fᵢ(s) 执行。",
      "w": "若 qᵢ=qᵢ₀+hᵢs，则 s 的速度上限取所有非零轴 Vᵢ/abs(hᵢ) 的最小值。非线性映射另算。",
      "l": [
        "1.3",
        "9.1"
      ],
      "b": 241,
      "p": 247
    },
    "6.1": {
      "i": "6.1",
      "k": "6",
      "t": "速度力矩包络",
      "en": "continuous torque",
      "q": "最大速度和峰值力矩都未超标，为什么还要画工作点？",
      "a": "可用力矩可能随转速变化。要按同一时刻的 (ω,τ) 检查整条轨迹是否落在允许区域。",
      "w": "将转动惯量、工艺力、摩擦和传动统一到同一侧。另查短时过载的持续时间。",
      "l": [
        "6.1.1",
        "5.2.2"
      ],
      "b": 245,
      "p": 251
    },
    "6.1.1": {
      "i": "6.1.1",
      "k": "6",
      "t": "均方根力矩",
      "en": "RMS",
      "q": "电机选型时如何纳入停歇期的保持力矩？",
      "a": "对完整周期算 τrms=√(Στᵢ²Δtᵢ/T周期)，分段常值时精确。保持期也有力矩就计入分子。",
      "w": "正负扭矩不相消。与连续额定比较仅是热筛查，还要考虑转速、冷却和峰值持续时间。",
      "l": [
        "6.1"
      ],
      "b": 249,
      "p": 255
    },
    "6.2": {
      "i": "6.2",
      "k": "6",
      "t": "运动特征系数",
      "en": "coefficient",
      "q": "如何公平比较不同运动规律的峰值？",
      "a": "把位移和时间都归一化。令 Cᵥ=max abs(f′)，Cₐ=max abs(f″)，则实际峰值为 CᵥL/T 和 CₐL/T²。",
      "w": "同样可定义 RMS 系数。统一是否计入停歇、加减速时间比例、端点条件后再排序。",
      "l": [
        "5.2.1",
        "6.2.1"
      ],
      "b": 250,
      "p": 256
    },
    "6.2.1": {
      "i": "6.2.1",
      "k": "6",
      "t": "梯形与双 S 取舍",
      "en": "double S",
      "q": "相同总时间、位移和加速时长，双 S 的峰值加速度会更低吗？",
      "a": "对称情况下峰速相同。双 S 用部分时间爬升和回落，在相同速度增量下峰加速度反而更大。",
      "w": "若加速总长 Ta，单边过渡 Tj，峰加速度之比为 Ta/(Ta−Tj)。换成同一上限比较时，问题变成谁用时更长。",
      "l": [
        "3.4",
        "7.3.1"
      ],
      "b": 256,
      "p": 262
    },
    "7.1": {
      "i": "7.1",
      "k": "7",
      "t": "柔性模态",
      "en": "vibrations",
      "q": "单自由度基座激励模型里，为什么关注命令加速度？",
      "a": "基座位移 y，负载位移 x，相对变形 z=x−y。弹簧阻尼并联时 z″+2ζωₙz′+ωₙ²z=−y″。",
      "w": "要确认模型输入是实际基座运动还是控制指令。多个共振峰或明显非线性时扩充模型。",
      "l": [
        "7.2",
        "7.3.1"
      ],
      "b": 265,
      "p": 271
    },
    "7.2": {
      "i": "7.2",
      "k": "7",
      "t": "残余振动",
      "en": "residual vibration",
      "q": "两个动作的结束位置相同，残振为什么不同？",
      "a": "柔性系统在命令结束时还有相对位移和速度。二者共同决定后续自由响应。",
      "w": "统一负载、初态和结束后观察窗口，分别量运动中误差、停后最大振幅与稳定时间。",
      "l": [
        "7.4.2"
      ],
      "b": 271,
      "p": 277
    },
    "7.3.1": {
      "i": "7.3.1",
      "k": "7",
      "t": "加速度频谱",
      "en": "acceleration spectrum",
      "q": "为什么峰加速度小的运动仍可能激起较大振动？",
      "a": "振动还取决于输入在结构模态附近的频谱和系统增益。孤立峰值无法描述频率分布。",
      "w": "比较相同位移和节拍下的加速度谱，再在可疑模态附近结合频响或时域响应验证。",
      "l": [
        "D.4",
        "7.1"
      ],
      "b": 287,
      "p": 293
    },
    "7.3.3": {
      "i": "7.3.3",
      "k": "7",
      "t": "周期谐波",
      "en": "harmonic content",
      "q": "单次运动谱与周期生产线的激励有什么区别？",
      "a": "单次有限时长激励有连续频谱。按周期 P 重复后，谱线位于 k/P Hz，系数由全周期波形决定。",
      "w": "回程和停歇都影响谱线。不能用单程耗时代替完整周期。",
      "l": [
        "D.2",
        "2.4"
      ],
      "b": 299,
      "p": 305
    },
    "7.3.4": {
      "i": "7.3.4",
      "k": "7",
      "t": "频谱缩放",
      "en": "frequency properties",
      "q": "放慢运动为何可能让某个模态更响？",
      "a": "若时长乘 r，a新(t)=a旧(t/r)/r²，连续傅里叶谱 A新(ω)=A旧(rω)/r。谱峰与谱零点都会移动。",
      "w": "即使总幅度趋势下降，特定频率也可能离开原来的零点。检查一段节拍范围。",
      "l": [
        "5.2.1",
        "7.3.3"
      ],
      "b": 303,
      "p": 309
    },
    "7.4.1": {
      "i": "7.4.1",
      "k": "7",
      "t": "Polydyne 补偿",
      "en": "polydyne",
      "q": "若希望柔性负载按指定多项式运动，应从哪端设计？",
      "a": "先设定负载的期望输出，再利用动力学方程反求驱动输入。Splinedyne 将构造推广到分段样条。",
      "w": "逆算涉及更高阶导数，检查接点、前后静止条件和输入峰值，并测试模型偏差。",
      "l": [
        "7.4.3"
      ],
      "b": 305,
      "p": 311
    },
    "7.4.2": {
      "i": "7.4.2",
      "k": "7",
      "t": "输入整形",
      "en": "input shaping",
      "q": "ZV 与 ZVD 为什么在延迟和鲁棒性上有取舍？",
      "a": "ZV 用延时加权副本抵消标称模态的残振。ZVD 还压平标称频率附近的敏感度，通常需要更长序列。",
      "w": "无阻尼单模态时 ZV 两个等权脉冲相隔半周期。频率不确定时比较整段误差带，计入最后一个脉冲的延迟。",
      "l": [
        "7.2",
        "7.3.4"
      ],
      "b": 318,
      "p": 324
    },
    "7.4.3": {
      "i": "7.4.3",
      "k": "7",
      "t": "逆模型前馈",
      "en": "feedforward",
      "q": "为什么理想逆模型未必能直接实现？",
      "a": "被控对象的逆可能不因果、不稳定或需要高阶微分。高频误差和模型偏差还会被放大。",
      "w": "审查相对阶、零点、可用预览及带宽。对比标称与偏差模型下的跟踪误差和控制量峰值。",
      "l": [
        "7.4.1"
      ],
      "b": 330,
      "p": 336
    },
    "8.1": {
      "i": "8.1",
      "k": "8",
      "t": "几何连续性",
      "en": "geometric continuity",
      "q": "两段曲线切向相同就能无速度跳变地通过吗？",
      "a": "G¹ 允许切向长度不同。要让实际速度连续，需要两侧 p′(u)u̇ 相等。",
      "w": "若接头两侧导矢相差两倍，参数速度应作反向补偿。进一步核对加速度，尤其曲率变化。",
      "l": [
        "9.1",
        "B.1"
      ],
      "b": 343,
      "p": 348
    },
    "8.2": {
      "i": "8.2",
      "k": "8",
      "t": "工具姿态",
      "en": "orientation",
      "q": "如何判断位置与姿态应该独立规划还是耦合规划？",
      "a": "只要求若干规定姿态时可分别插值再同步。若工具必须沿切向或法向，姿态需要由路径及工艺方向一起构造。",
      "w": "单个方向还缺绕该方向的自由度。处理切向退化和参考向量近平行，检查相邻姿态是否翻转。",
      "l": [
        "C.2",
        "C.4"
      ],
      "b": 347,
      "p": 352
    },
    "8.3": {
      "i": "8.3",
      "k": "8",
      "t": "运动基元",
      "en": "motion primitives",
      "q": "直线与圆弧相切，恒速通过时加速度连续吗？",
      "a": "直线法向加速度为零，圆弧为 v²/R。非零恒速下曲率跳变造成法向加速度跳变。",
      "w": "允许偏离时加入曲率渐变过渡，否则调整速度或停下。仅增加采样密度不能消除几何跳变。",
      "l": [
        "8.11",
        "9.4"
      ],
      "b": 356,
      "p": 361
    },
    "8.4": {
      "i": "8.4",
      "k": "8",
      "t": "全局插值",
      "en": "global interpolation",
      "q": "三维 B 样条插值为什么先要选数据参数？",
      "a": "每个路点都需关联一个参数值 uᵢ，基函数矩阵 Nⱼ(uᵢ) 才能确定。三个坐标应共用同一参数列。",
      "w": "弦长参数按累计弦长归一化。它只近似弧长，检查点间误差、切线和参数导数范数。",
      "l": [
        "4.4.6",
        "B.1"
      ],
      "b": 359,
      "p": 364
    },
    "8.6": {
      "i": "8.6",
      "k": "8",
      "t": "混合插值与逼近",
      "en": "mixed interpolation",
      "q": "工艺关键点必须命中，扫描点有噪声，怎样一起拟合？",
      "a": "将关键点写为等式约束，对其他点最小化加权残差。若还要抑制弯曲，可另加平滑惩罚。",
      "w": "分别报告硬点误差和软点最大偏差。平均误差小不能保证局部公差。",
      "l": [
        "4.4.5",
        "9.6"
      ],
      "b": 368,
      "p": 373
    },
    "8.9": {
      "i": "8.9",
      "k": "8",
      "t": "权重调形",
      "en": "NURBS",
      "q": "局部提高一个正权重会怎样？",
      "a": "在该基函数非零处，曲线会向对应控制点靠近。所有权重同乘一个正数不改变曲线。",
      "w": "改变某个权重后原来精确命中的点可能偏移，需要重新测量误差。",
      "l": [
        "B.2"
      ],
      "b": 391,
      "p": 396
    },
    "8.10": {
      "i": "8.10",
      "k": "8",
      "t": "局部贝塞尔插值",
      "en": "Bézier curves",
      "q": "局部段怎样从端点切向生成控制柄？",
      "a": "三次段在单位参数上的两端导数分别为 3(P₁−P₀)、3(P₃−P₂)。按导数反推两个内部控制点。",
      "w": "若两段参数跨度不同，要先换算导数。还需指定两端二阶导数时可转五次段。",
      "l": [
        "B.3",
        "8.1"
      ],
      "b": 393,
      "p": 398
    },
    "8.11": {
      "i": "8.11",
      "k": "8",
      "t": "拐角过渡",
      "en": "polynomial blends",
      "q": "为什么光滑圆角可能违反过点要求？",
      "a": "削角会使路径偏离原折点。先区分必须到达的点和允许在公差带内通过的点。",
      "w": "检查最大偏差、相邻过渡区是否重叠和进出导数。严格尖角若方向突变，连续速度必须在该点为零。",
      "l": [
        "8.3",
        "9.6"
      ],
      "b": 406,
      "p": 411
    },
    "9.1": {
      "i": "9.1",
      "k": "9",
      "t": "路径复合求导",
      "en": "motion law",
      "q": "为什么只约束参数加速度不够？",
      "a": "p 的时间加速度为 p″(u)u̇²+p′(u)ü。即使 ü=0，只要路径二阶导数非零仍会有加速度。",
      "w": "对每个坐标和关节分别复合。jerk 还包含 3p″u̇ü 的交叉项。",
      "l": [
        "8.1",
        "5.3"
      ],
      "b": 415,
      "p": 420
    },
    "9.2": {
      "i": "9.2",
      "k": "9",
      "t": "恒定参数速度",
      "en": "constant scaling",
      "q": "参数匀速的情况下怎么估算可取的参数速度？",
      "a": "若 u̇=c>0，对单轴坐标 x(u) 要求 c max abs(x′)≤V 且 c² max abs(x″)≤A，所有轴取交集。",
      "w": "对导数恒零的项无需相除。此估算仅针对内部匀速段，启动与停止要另算。",
      "l": [
        "9.4"
      ],
      "b": 416,
      "p": 421
    },
    "9.4": {
      "i": "9.4",
      "k": "9",
      "t": "恒定进给",
      "en": "constant feed rate",
      "q": "参数匀速为什么会导致刀尖忽快忽慢？",
      "a": "实际进给 F=‖p′(u)‖u̇，假设正向运动。保持 F 恒定要令 u̇=F/‖p′‖，或先反求弧长参数。",
      "w": "‖p′‖接近零时先处理路径退化。离散实现检查弧长增量、弦误差与末点剩余量。",
      "l": [
        "9.5",
        "8.3"
      ],
      "b": 421,
      "p": 426
    },
    "9.5": {
      "i": "9.5",
      "k": "9",
      "t": "变进给规划",
      "en": "generic feed rate",
      "q": "怎样把一维双 S 用到曲线路径上？",
      "a": "对总弧长 L 设计 s(t)，令 F=ṡ。通过累计弧长表或积分求 u(t)，再计算 p(u(t))。",
      "w": "弧长方向 jerk 受限不保证各坐标 jerk 合格。弯道要留法向加速度预算，提前减速。",
      "l": [
        "3.4",
        "9.1"
      ],
      "b": 424,
      "p": 429
    },
    "9.6": {
      "i": "9.6",
      "k": "9",
      "t": "复杂三维任务",
      "en": "3D tasks",
      "q": "如何比较多项式过渡和样条路线？",
      "a": "固定原始路点、公差与姿态要求。先比较几何偏差及导数，再使用同一进给目标比较速度、加速度和耗时。",
      "w": "离散点到曲线的误差可能漏掉点间凸起。图元逼近可加入双向距离检查，并加密高曲率区。",
      "l": [
        "8.6",
        "8.11"
      ],
      "b": 429,
      "p": 434
    },
    "A.3": {
      "i": "A.3",
      "k": "A",
      "t": "系数方程",
      "en": "linear system",
      "q": "拼接多项式怎样系统构造方程？",
      "a": "把每段系数排成向量。给定值写成一行基函数，连续条件写成前段末值减后段初值等于零。",
      "w": "局部归一化后 k 阶导数行带 T段 的负 k 次幂。解完要回代原物理量。",
      "l": [
        "3.6"
      ],
      "b": 461,
      "p": 464
    },
    "A.4": {
      "i": "A.4",
      "k": "A",
      "t": "霍纳求值",
      "en": "Horner",
      "q": "如何降低多项式在线计算量？",
      "a": "从最高次系数开始，每步累积 y←yu+aᵢ，按次数递减直到常数项。",
      "w": "导数系数先按幂次乘出，再用相同方法求值。离线用直接展开式交叉核对。",
      "l": [
        "2.1.5"
      ],
      "b": 463,
      "p": 466
    },
    "A.5": {
      "i": "A.5",
      "k": "A",
      "t": "三对角求解",
      "en": "tridiagonal",
      "q": "普通三对角系统怎样在线性复杂度内求解？",
      "a": "非零且稳定的主元条件下，前向消去次对角线，再反向回代。每行只接触相邻行。",
      "w": "周期系统有首尾耦合项，要用循环三对角方法或通用求解器。监控小主元和残差。",
      "l": [
        "4.4.2"
      ],
      "b": 464,
      "p": 467
    },
    "B.1": {
      "i": "B.1",
      "k": "B",
      "t": "节点重数",
      "en": "multiplicity",
      "q": "次数 p 的 B 样条在重数 m 的内节点通常达到几阶连续？",
      "a": "通常保证 C^(p−m)，这里 1≤m≤p。三次样条简单节点为 C²，双节点降到 C¹。",
      "w": "区分次数 p 和有些软件所称的阶数 p+1。端点夹持重数不能按内节点规则解释。",
      "l": [
        "4.5"
      ],
      "b": 467,
      "p": 470
    },
    "B.1.4": {
      "i": "B.1.4",
      "k": "B",
      "t": "样条导数",
      "en": "derivative of a B-spline",
      "q": "为什么相邻控制点距离小也可能导数很大？",
      "a": "导数控制点为 p(Pᵢ₊₁−Pᵢ)/(Uᵢ₊ₚ₊₁−Uᵢ₊₁)，节点跨度很小时会放大差分。",
      "w": "导数曲线次数降一，节点向量首尾各去一个。处理零跨度并注明导数相对于哪个参数。",
      "l": [
        "9.4"
      ],
      "b": 475,
      "p": 478
    },
    "B.2": {
      "i": "B.2",
      "k": "B",
      "t": "有理样条",
      "en": "NURBS",
      "q": "NURBS 与普通 B 样条的公式差别是什么？",
      "a": "把每个基函数乘权重，再除以加权基函数之和。相等正权重时退化为普通 B 样条。",
      "w": "有理形式可精确表示圆弧。求导必须考虑分母随参数的变化。",
      "l": [
        "8.9"
      ],
      "b": 481,
      "p": 484
    },
    "B.3": {
      "i": "B.3",
      "k": "B",
      "t": "贝塞尔递推",
      "en": "de Casteljau",
      "q": "怎样用反复线性插值求 Bézier 曲线上的点？",
      "a": "把每对相邻控制点替换为 (1−u)Pᵢ+uPᵢ₊₁，逐层减少一个点，直到只剩一个。",
      "w": "保留每层首末点还能用于分割曲线。验证 u=0 和 1 精确返回首末控制点。",
      "l": [
        "8.10"
      ],
      "b": 483,
      "p": 486
    },
    "C.1": {
      "i": "C.1",
      "k": "C",
      "t": "旋转矩阵",
      "en": "rotation matrix",
      "q": "检查旋转矩阵是否合法，需要哪两个条件？",
      "a": "RᵀR=I 且 det R=+1。只检正交还会接受镜像。",
      "w": "线性插值矩阵元素会离开旋转群。检查坐标系方向及左右乘约定。",
      "l": [
        "C.2"
      ],
      "b": 489,
      "p": 491
    },
    "C.2": {
      "i": "C.2",
      "k": "C",
      "t": "轴角表示",
      "en": "angle-axis",
      "q": "怎样构造绕固定相对轴的姿态过渡？",
      "a": "采用列向量，分解 R₀ᵀR₁ 为轴 n 和角 θ，再用 R₀Rot(n,sθ) 及从 0 到 1 的进度 s。",
      "w": "接近零角时轴不唯一，接近 π 时要稳定选轴和符号。跨多段还需检验角速度。",
      "l": [
        "8.2"
      ],
      "b": 490,
      "p": 492
    },
    "C.4": {
      "i": "C.4",
      "k": "C",
      "t": "欧拉角与 RPY",
      "en": "roll-pitch-yaw",
      "q": "为何角度分量做平滑插值仍可能出问题？",
      "a": "旋转顺序影响结果，角度还有跨 ±π 的跳变和参数奇异。角度导数一般不等于空间角速度。",
      "w": "先固定内禀或外禀、轴序、单位和坐标系。用重建旋转矩阵交叉核验。",
      "l": [
        "C.1"
      ],
      "b": 493,
      "p": 495
    },
    "D.1": {
      "i": "D.1",
      "k": "D",
      "t": "连续傅里叶变换",
      "en": "Fourier transform",
      "q": "时域延迟如何影响连续频谱？",
      "a": "采用 exp(−jωt) 约定，延迟 d 使频谱乘 exp(−jωd)，幅值不变而相位改变。",
      "w": "整形器正是叠加多个不同相位的副本。频率用 Hz 时应把 ω 换为 2πf。",
      "l": [
        "7.4.2"
      ],
      "b": 495,
      "p": 496
    },
    "D.2": {
      "i": "D.2",
      "k": "D",
      "t": "傅里叶级数",
      "en": "Fourier series",
      "q": "如何得到周期波形的第 k 条复谱线？",
      "a": "在一周期 P 内对 x(t)exp(−j2πkt/P) 积分再除以 P。k=0 是平均值。",
      "w": "频率位置由 P 决定，幅值由波形决定。单边实幅值与双边复系数的归一化不同。",
      "l": [
        "7.3.3"
      ],
      "b": 497,
      "p": 498
    },
    "D.4": {
      "i": "D.4",
      "k": "D",
      "t": "采样与 FFT",
      "en": "FFT",
      "q": "采样频率 fs、N 个实测样本时，原始 DFT 栅格间距是多少？",
      "a": "Δf=fs/N。采样率影响可表示频带，观测时长 N/fs 影响分辨能力。",
      "w": "补零只细化显示栅格。检查混叠、窗函数、周期截断和幅值归一化，再判谱峰。",
      "l": [
        "7.3.1"
      ],
      "b": 500,
      "p": 501
    }
  },
  "g": [
    {
      "t": "运动规律选型与五次定时",
      "l": [
        "1.1",
        "1.6",
        "2.1.4",
        "2.1.5",
        "2.1.6",
        "2.2.2",
        "5.2.1"
      ],
      "a": [
        "先写一行规格",
        "位置单位、时间单位、起终 q/v/a、是否接停歇、正负向 V/A/J、允许时间、必须经过的点及容差、控制周期。缺一项就明确它影响哪个结论。文中 h 为有符号位移，L=abs(h)，V、A、J 为正上限，u=(t−t₀)/T。",
        "按硬条件缩小范围",
        "• 只限速度和加速度，允许加速度阶跃，可以梯形作为时间基准。若 jerk 必须有限，排除理想梯形。",
        "• 零端速和零端加速度，想要单个解析式，选五次或摆线。需要使用分段饱和值争取节拍，试双 S。",
        "• 与停歇连接要求 C³，检查七次或更高连续性方案。多个强制时刻转多点样条。在线目标改变时必须保留当前状态。",
        "把五次式用于任意端态",
        "在单位区间写 q=Σcₖuᵏ。令 c₀=q₀，c₁=Tv₀，c₂=T²a₀/2。再令 D=q₁−c₀−c₁−c₂，E=Tv₁−c₁−2c₂，G=T²a₁−2c₂。",
        "由末端三条方程得 c₃=10D−4E+G/2，c₄=−15D+7E−G，c₅=6D−3E+G/2。物理导数要分别除以 T、T²、T³。求 v、a、j 峰值时取区间内下一阶导数的实根和两端，分别计算绝对值。",
        "只在静止起停且两端加速度为零时",
        "归一化五次的一阶导数为 30u²(1−u)²，在 1/2 达峰。二阶导数在 (3±√3)/6 取极值。三阶导数的绝对峰值在端点。于是 T 至少取 1.875L/V、√(10L/(√3 A))、(60L/J)^(1/3) 三者最大值。",
        "算例取 L=100 mm，V=200 mm/s，A=500 mm/s²，J=5000 mm/s³。三个时长下界分别约 0.9375、1.07457、1.06266 s。因此加速度决定节拍。若周期 1 ms 且只能按整周期结束，取 1.075 s 后重新求值。",
        "验收要点",
        "非零端态改变 T 时系数随 T 改变。不要用零端态的峰值常数或假定时长越长一定越可行。给定总时长达不到要求时只说明该候选不合格。"
      ]
    },
    {
      "t": "对称双 S 分支与逐段积分",
      "l": [
        "3.2",
        "3.2.7",
        "3.4",
        "3.4.2",
        "3.4.3",
        "3.4.4",
        "6.2.1"
      ],
      "a": [
        "适用域",
        "单轴单调，起终速度和加速度均为零，V、A、J 正且正负对称。先取 L=abs(q₁−q₀)，σ=sign(q₁−q₀)。L=0 时直接静止。非零端速对照 §3.4.1–3.4.2 与图 3.18，不套下列简式。",
        "先问够不够到 V",
        "令 b=min(A/J,√(V/J)) 为一次 jerk 过渡时长，Ta=max(2b,b+V/A) 为整个加速段时长。若达到 V，加减速距离共 VTa，所以匀速时长 c=L/V−Ta。",
        "若 c≥0，沿用上述值。若 c<0，令 c=0 并重新计算。L≥2A³/J² 时 b=A/J，Ta=b/2+√((b/2)²+L/A)。否则 b=(L/(2J))^(1/3)，Ta=2b。依据是无匀速时 L=v峰 Ta，且 v峰=Jb(Ta−b)。",
        "从相位得到状态",
        "置 d=Ta−2b，七段时长为 [b,d,b,c,b,d,b]，jerk 为 σJ 乘 [1,0,−1,0,−1,0,1]。跳过零长段。总时长 2Ta+c，峰加速度 Jb。每段内用起点状态和局部时间 x 同时更新。",
        "q新=q+vx+ax²/2+jx³/6，v新=v+ax+jx²/2，a新=a+jx。不可先覆盖 a 再用它算 v。切换时核验 q、v、a 的左右极限。jerk 允许阶跃。",
        "原书例 3.13 的数值复核",
        "书页 93（PDF 101）给 q₀=0、q₁=10、V=10、A=20、J=30。按同页公式，b=(10/60)^(1/3)≈0.550321，Ta=2b≈1.100642，c=0。时长与原书一致。末段文字给峰速 8.6329、加速度幅值 6.9641，与前述参数不相符。",
        "复算得加速度幅值 Jb≈16.5096，峰速 Jb²≈9.0856，总用时 4b≈2.20128。将峰速乘 Ta 可还原行程 10。下一页图 3.19 也支持复算结果。此处按公式使用复算值，属于本库核算记录。可运行 python scripts/profile.py 0 10 10 20 30 核对。",
        "用四种行程做回归",
        "固定 A=500，J=5000。V=200 时 L=150 有两个平台，L=100 恰达限速且 c=0，L=40 只达 A，L=5 两个都达不到。再改 V=20、L=100 验证限速可达而 A 不可达。反向用相同时间、相反导数。",
        "命令示例",
        "在技能目录运行 python scripts/profile.py 0 100 200 500 5000 --kind s --dt 0.001 --csv trial.csv 。将 s 换成 quintic 或 trap 可比较。输出文件须为新文件。采样末点可能不足一个周期，脚本保留精确终点。trap 的 j_regular 不含冲激。"
      ]
    },
    {
      "t": "多点插值与边界条件",
      "l": [
        "4.1",
        "4.4",
        "4.4.2",
        "4.4.5",
        "4.4.6",
        "4.5",
        "4.6",
        "A.5"
      ],
      "a": [
        "数据与选择",
        "先按时刻检查 t₀<…<tₙ。相同时刻要求不同位置需先解决冲突。相同位置不同时间也未必会停歇，若要静止需显式插入常值段并匹配边界。噪声点优先考虑平滑，硬点显式约束。",
        "用节点加速度 Mᵢ 求三次样条",
        "令 hᵢ=tᵢ₊₁−tᵢ，δᵢ=(qᵢ₊₁−qᵢ)/hᵢ。内点 i=1…n−1 的方程为 hᵢ₋₁Mᵢ₋₁+2(hᵢ₋₁+hᵢ)Mᵢ+hᵢMᵢ₊₁=6(δᵢ−δᵢ₋₁)。",
        "自然边界取 M₀=Mₙ=0。指定端速时首行 2h₀M₀+h₀M₁=6(δ₀−v₀)，末行 h末Mₙ₋₁+2h末Mₙ=6(vₙ−δ末)。周期边界则首尾导数一致，保留循环耦合项。若同时指定端速端加速度，需要额外自由度，参见 §4.4.4。",
        "逐段重建",
        "以 x=t−tᵢ 为局部时间，段系数按升幂排为 qᵢ、δᵢ−hᵢ(2Mᵢ+Mᵢ₊₁)/6、Mᵢ/2、(Mᵢ₊₁−Mᵢ)/(6hᵢ)。速度极值在端点或加速度零点，加速度峰在段端，段内 jerk 为常数。",
        "手算校验",
        "t=[0,1,2]，q=[0,1,0]。自然边界给 M=[0,−3,0]，首段 q=1.5x−0.5x³，起速 1.5。改成两端零速，M=[6,−6,6]，首段 q=3x²−2x³。两者都过点，只有后一条满足指定端速，且其端加速度非零。",
        "验收要点",
        "报告最大过点残差、接头导数残差、段内超调、越限时刻。若时刻可调，修改超限段时长后重解整组。若只改一个控制点，仍需复核受其基函数影响的所有区间。"
      ]
    },
    {
      "t": "多轴同步与电机复核",
      "l": [
        "1.3",
        "1.4",
        "5.2.1",
        "5.2.2",
        "5.3",
        "6.1",
        "6.1.1",
        "6.2"
      ],
      "a": [
        "先确定同步对象",
        "只要求同时结束，可给各轴重定相同时长。若必须沿轴空间直线，采用 qᵢ=qᵢ₀+hᵢs，s 从 0 到 1。取 Vₛ=min(Vᵢ/abs(hᵢ))，Aₛ、Jₛ 同理。排除静止轴的除零项，但仍计算保持力矩。",
        "算例与反例",
        "X、Y 位移 100、50 mm，限速 200、60 mm/s，进度速度上限 min(2,1.2)=1.2 s⁻¹，由 Y 限制。若 X 用五次而 Y 用梯形，即使同时结束也一般不在直线上。串联机械臂的关节直线也不保证工具直线。",
        "非线性映射与时间缩放",
        "对 q=f(s) 算 v=f′ṡ，a=f″ṡ²+f′s̈，j=f‴ṡ³+3f″ṡs̈+f′s⃛。已有轨迹若可等比放慢，取各轴各阶缩放要求的最大值。固定工艺时刻或非零端态时要重新求解。",
        "驱动核验",
        "在同一电机侧计算转速和力矩。若定义速比 n=ω电机/ω负载，理想刚性传动的负载惯量折算为 I负载/n²，静态负载力矩折算为 τ负载/n。实际效率、反驱、重力、摩擦和工艺负载要按实物补足。避免将同一惯量计入两次。",
        "把每个 (转速,力矩) 点与相应转速的可用包络比较，检查过载时长。两段各 0.2 s 的 ±6 N·m 加 0.6 s 的 2 N·m 保持，整周期 RMS=√16.8≈4.10 N·m。漏算保持力矩会得到约 3.79 N·m。",
        "交付结果",
        "列出限制轴、发生时刻、峰值、RMS、周期和缺失数据。只有运动学信息时，将驱动可行性标为未验证。热模型与实际设备额定条件需要另行核对。"
      ]
    },
    {
      "t": "残振排查与整形试算",
      "l": [
        "7.1",
        "7.2",
        "7.3.1",
        "7.3.3",
        "7.3.4",
        "7.4.1",
        "7.4.2",
        "7.4.3",
        "D.4"
      ],
      "a": [
        "建立对照",
        "固定负载、采样时间和初始条件，同时记录指令、基座、末端。区分指令跟踪误差与结构相对变形。用同一阈值和持续窗口定义稳定时间，记录从发令到稳定的总时间。",
        "从波形到原因",
        "单次动作以加速度为输入候选，周期动作包含完整回程及停歇。对比结构频响峰与运动谱线。只改变周期，若谱线随节拍移动而共振峰大致固定，检查二者交会处。若只在反向瞬间异常，另查间隙、饱和和摩擦。",
        "单模态 ZV 示例",
        "欠阻尼 0≤ζ<1，ωₙ=2πfₙ，ωd=ωₙ√(1−ζ²)，d=π/ωd，K=exp(−ζπ/√(1−ζ²))。用 [q(t)+Kq(t−d)]/(1+K) 形成新命令。起点前和终点后按相应静止值延拓。权重和为 1，可保持最终位移。",
        "无阻尼 20 Hz 时 d=25 ms，两个权重各 0.5。ZV 自卷积得到常用 ZVD，权重 1/4、1/2、1/4，延时 0、25、50 ms。多轴各自滤波可能扭曲轮廓。",
        "验证与止损",
        "分别在 18、20、22 Hz 试算残振和完成时间。若 d 非整数采样周期，比较取整或分数延时实现的误差。多模态、非线性或负载变化显著时不保证相消。复核延迟、控制量和闭环响应，避免仅凭标称仿真下结论。"
      ]
    },
    {
      "t": "空间路径、姿态与进给",
      "l": [
        "8.1",
        "8.2",
        "8.4",
        "8.6",
        "8.10",
        "8.11",
        "9.1",
        "9.4",
        "9.5",
        "9.6",
        "B.1.4",
        "C.2"
      ],
      "a": [
        "先处理几何",
        "标注必经点、参考点、轮廓容差和切向。先清除无意重复点，再按弦长初始化参数。插值解 N P=Q，逼近对软点做最小二乘并保留硬点等式。检查点间最大偏差，沿高曲率或短段加密。控制点通常不在曲线上。",
        "姿态单独验收",
        "若工具须沿法线，以法线和另一非平行参考方向构造正交标架，避免相邻轴翻转。独立姿态可采用相对轴角插值。角度误差可取 acos(clamp((tr(R目标ᵀR实际)−1)/2,−1,1))。位置与角度分别设容差。",
        "建立弧长表",
        "对每个非零参数区间积分 ‖p′(u)‖，保存累计 (u,s)。细分直到弧长估计变化在预算内。按给定 s(t) 二分查表，线性初猜后用 u←u−(s(u)−s目标)/‖p′(u)‖ 修正。越界改二分，近零导数或弧长平台先拆段处理。末点显式核验。",
        "按曲率检查速度",
        "弧长速度 F=ds/dt，法向加速度 κF²，切向加速度 dF/dt，二者正交。圆弧 R=50 mm、可用法向加速度 800 mm/s²，恒速最多 200 mm/s。若总加速度也限 800，达到该速度时没有剩余切向预算。",
        "验证输出",
        "在每个控制时刻重建位置与姿态，选连续逆解，检查各轴行程与各阶导数。报告弧长进给波动、轮廓偏差、姿态误差与轴峰值。区分实际弧长增量和采样弦长。严格尖角须降到零速或获得圆角公差。"
      ]
    },
    {
      "t": "代码与论文审查清单",
      "l": [
        "1.6",
        "3.4.3",
        "4.4",
        "5.2.1",
        "6.1.1",
        "7.2",
        "8.1",
        "9.4",
        "D.4"
      ],
      "a": [
        "先把主张变成可证伪的问题",
        "“最优”要追问目标函数、可行集和对照方法。有限 jerk 的双 S 与理想梯形若约束不同，耗时差不能单独证明优越性。“无振动”要明确传感器、频带、噪声底、窗口和模型范围。",
        "核对推导",
        "标出每个导数的自变量。检查单位、位置方向、端态、连续阶、平台时长非负与时间缩放幂次。每个分支代入临界点，在两侧取微小扰动，核对总时长和峰值是否连续。不要把零长段当作除数。",
        "核对程序",
        "检查零程、反向、极短程、恰达上限、低速度上限、非整周期结束和非法限值。对分段式用解析极值或区间界做主检，再以密集采样交叉检查。在末端强制赋目标值之前先验证积分残差。差分时记录步长和相位偏移。",
        "核对实验",
        "固定行程、边界、节拍或限制集合，交代哪些量被允许改变。分别列速度、加速度、jerk、峰值及 RMS 力矩、轮廓误差、运动中误差、停后残振和总稳定时间。扰动负载、频率、采样周期检查稳健性。",
        "可直接复用的审查格式",
        "主张 → 成立前提 → 原稿页码或代码位置 → 推导或最小反例 → 影响 → 修正建议 → 回归测试。区分已证实问题、证据不足和可选改进。原书提供方法依据，具体稿件结论要由其数据支持。"
      ]
    }
  ]
};
