const catalog = [
  {
    slug: "trajectory-planning",
    title: "自动机械与机器人轨迹规划",
    original: "Trajectory Planning for Automatic Machines and Robots",
    authors: "Luigi Biagiotti · Claudio Melchiorri",
    year: 2008,
    field: "机器人与运动控制",
    summary: "从单轴运动到三维进给。按原书 148 个小节阅读，跟着 69 个知识点推导公式、调参看图和做题。",
    chapters: 9, appendices: 4, cards: 69, methods: 7,
    shortcuts: [["学习路线","route"],["五次多项式","2.1.5"],["双 S 仿真","3.4/6"],["输入整形","7.4.2"],["恒定进给","9.4"]],
    resources: [["AI Skill","skill.zip"],["Obsidian 笔记","notes.zip"],["Anki 闪卡","cards.apkg"],["TSV","cards.tsv"],["三语言代码","codes.zip"]]
  },
{
 "title": "机器人操作的数学导论",
 "original": "A Mathematical Introduction to Robotic Manipulation",
 "authors": "Richard M. Murray · Zexiang Li · S. Shankar Sastry",
 "year": "1994",
 "slug": "robotic-manipulation",
 "edition": "逐节精读",
 "featured": ["9 章与附录 A、B · 从装配到非完整运动规划", "1"],
 "readings": 184,
 "extraCards": 184,
 "summary": "从刚体螺旋、抓取映射和接触约束，推到多指协调与非完整运动。两份不同文件名的 474 页电子版合并为一条记录。",
 "skill": "analyze-dexterous-manipulation",
 "pub": "CRC Press · 1994 电子版",
 "pages": 474,
 "field": "机器人与运动控制",
 "chapters": 9,
 "appendices": 2,
 "cards": 27,
 "methods": 3,
 "shortcuts": [
  ["学习路线","route"],
  ["运动规划","8"],
  ["非完整系统","7"],
  ["手动力学与控制","6"],
  ["多指手运动学","5"],
  ["动力学与控制","4"],
  ["机械臂运动学","3"],
  ["转台功率","2.4.2"],
  ["功率复算","3.6/code"],
  [
   "接触模型",
   "5.2.1"
  ],
  [
   "刚体旋量",
   "2.3.2"
  ],
  [
   "李括号",
   "7.2.2"
  ],
  [
   "自测",
   "quiz"
  ]
 ],
 "resources": [
  ["三语言代码","codes.zip"],
  [
   "AI Skill",
   "skill.zip"
  ],
  [
   "Obsidian 笔记",
   "notes.zip"
  ],
  [
   "Anki 闪卡",
   "cards.apkg"
  ],
  [
   "TSV",
   "cards.tsv"
  ]
 ]
},
{
 "title": "现代机器人学",
 "original": "Modern Robotics: Mechanics, Planning, and Control",
 "authors": "Kevin M. Lynch · Frank C. Park",
 "year": "2019",
 "slug": "modern-robotics",
 "edition": "逐节精读",
 "extraCards": 264,
 "readings": 278,
 "featured": ["第 1–13 章与附录 A–D", "1"],
 "summary": "用同一套螺旋坐标推导运动、力和控制。沿着定位误差、关节限位、移动底盘三条线排查失败。依据 2019 年 12 月第一版更新预印本。",
 "skill": "solve-modern-robotics",
 "pub": "Cambridge University Press · 第一版更新预印本 2019-12-30 · ISBN 9781107156302",
 "pages": 644,
 "field": "机器人与运动控制",
 "chapters": 13,
 "appendices": 4,
 "cards": 27,
 "methods": 3,
 "shortcuts": [
  ["速度与静力","5"],
  ["逆解停滞","6.2.1"],
  ["闭链装配","7"],
  ["逆动力学","8.3"],
  ["双 S","9.2.2.3"],
  ["绕柱避障","10"],
  ["接触控制","11"],
  ["抓取与操作","12"],
  ["姿态表示","B"],
  ["连杆建模","C"],
  ["约束优化","D"],
  ["两杆正解","4/demo"],
  ["转台功率","3.4/demo"],
  ["刚体运动闪卡","quiz-extra"],
  [
   "指数积",
   "4.1"
  ],
  [
   "螺旋插值",
   "9.2"
  ],
  [
   "轮式移动机器人",
   "13"
  ],
  [
   "自测",
   "quiz"
  ]
 ],
 "resources": [
  [
   "AI Skill",
   "skill.zip"
  ],
  [
   "Obsidian 笔记",
   "notes.zip"
  ],
  [
   "Anki 闪卡",
   "cards.apkg"
  ],
  [
   "TSV",
   "cards.tsv"
  ]
 ]
},
{
 "title": "机器人学导论",
 "original": "Introduction to Robotics: Mechanics and Control",
 "authors": "John J. Craig",
 "year": "2005",
 "slug": "craig-robotics",
 "featured": ["从生产节拍到整线仿真", "1"],
 "readings": 127,
 "extraCards": 127,
 "summary": "从改进 DH 建模、逆解分支到伺服和离线编程，逐层核查工业机械臂的几何、力矩和任务接口。第三版。",
 "skill": "check-manipulator-design",
 "pub": "Pearson Prentice Hall · 第三版 · 国际版",
 "pages": 408,
 "field": "机器人与运动控制",
 "chapters": 13,
 "appendices": 3,
 "cards": 25,
 "methods": 3,
 "shortcuts": [
  [
   "改进 DH",
   "3.4"
  ],
  [
   "三次轨迹",
   "7.3"
  ],
  [
   "虚功法",
   "5.9"
  ],
  [
   "自测",
   "quiz"
  ]
 ],
 "resources": [
  [
   "AI Skill",
   "skill.zip"
  ],
  [
   "Obsidian 笔记",
   "notes.zip"
  ],
  [
   "Anki 闪卡",
   "cards.apkg"
  ],
  [
   "TSV",
   "cards.tsv"
  ]
 ]
},
{
 "title": "机器人学：建模、规划与控制",
 "original": "Robotics: Modelling, Planning and Control",
 "authors": "Bruno Siciliano · Lorenzo Sciavicco · Luigi Villani · Giuseppe Oriolo",
 "year": "2010",
 "slug": "robotics-modelling",
 "featured": ["从机器人建模到运动规划", "1"],
 "readings": 256,
 "extraCards": 256,
 "summary": "把运动学、驱动器、动力学、接触与视觉反馈放进同一条控制链。按所读版本版权页记录年份。",
 "skill": "design-robot-control",
 "pub": "Springer London · DOI 10.1007/978-1-84628-642-1",
 "pages": 644,
 "field": "机器人与运动控制",
 "chapters": 12,
 "appendices": 5,
 "cards": 29,
 "methods": 3,
 "shortcuts": [
  [
   "冗余分配",
   "3.4"
  ],
  [
   "惯量折算",
   "5.1"
  ],
  [
   "分层回路",
   "6.1"
  ],
  [
   "自测",
   "quiz"
  ]
 ],
 "resources": [
  [
   "AI Skill",
   "skill.zip"
  ],
  [
   "Obsidian 笔记",
   "notes.zip"
  ],
  [
   "Anki 闪卡",
   "cards.apkg"
  ],
  [
   "TSV",
   "cards.tsv"
  ]
 ]
},
{
 "title": "鲁棒控制精要",
 "original": "Essentials of Robust Control",
 "authors": "Kemin Zhou",
 "year": "1999",
 "slug": "robust-control",
 "featured": ["从模型误差到鲁棒裕量", "1"],
 "readings": 132,
 "extraCards": 132,
 "summary": "由内部稳定走向加权性能、模型不确定性与 μ 分析。用一阶算例区分能量、最坏增益和结构化裕量，再检查降阶闭环。",
 "skill": "review-robust-control",
 "pub": "所读电子稿标注 1999-05-25 · 上游书单列 1998 年版",
 "pages": 425,
 "field": "高级控制理论 · 鲁棒控制",
 "chapters": 18,
 "appendices": 0,
 "cards": 23,
 "methods": 3,
 "shortcuts": [
  [
   "内部稳定",
   "5.3"
  ],
  [
   "隐藏模态",
   "3.2"
  ],
  [
   "平衡坐标",
   "7.2"
  ],
  [
   "自测",
   "quiz"
  ]
 ],
 "resources": [
  [
   "AI Skill",
   "skill.zip"
  ],
  [
   "Obsidian 笔记",
   "notes.zip"
  ],
  [
   "Anki 闪卡",
   "cards.apkg"
  ],
  [
   "TSV",
   "cards.tsv"
  ]
 ]
},
{
 "title": "系统与控制理论中的线性矩阵不等式",
 "original": "Linear Matrix Inequalities in System and Control Theory",
 "authors": "Stephen Boyd · Laurent El Ghaoui · Eric Feron · Venkataramanan Balakrishnan",
 "year": "1994",
 "slug": "lmi-control",
 "featured": ["从稳定证书到反馈综合", "1"],
 "readings": 56,
 "extraCards": 56,
 "summary": "把稳定性、性能与状态反馈要求写成凸约束。逐步检查变量代换、公共证书的保守性和求解后的残差。",
 "skill": "formulate-control-lmis",
 "pub": "SIAM · 1994 · ISBN 0-89871-334-X",
 "pages": 205,
 "field": "初级控制理论 · 线性矩阵不等式",
 "chapters": 10,
 "appendices": 0,
 "cards": 18,
 "methods": 3,
 "shortcuts": [
  [
   "仿射性",
   "2.1"
  ],
  [
   "变量代换",
   "7.1"
  ],
  [
   "耗散与增益",
   "6.3"
  ],
  [
   "自测",
   "quiz"
  ]
 ],
 "resources": [
  [
   "AI Skill",
   "skill.zip"
  ],
  [
   "Obsidian 笔记",
   "notes.zip"
  ],
  [
   "Anki 闪卡",
   "cards.apkg"
  ],
  [
   "TSV",
   "cards.tsv"
  ]
 ]
},
{
 "title": "应用非线性控制",
 "original": "Applied Nonlinear Control",
 "authors": "Jean-Jacques E. Slotine · Weiping Li",
 "year": "1991",
 "slug": "applied-nonlinear-control",
 "featured": ["临界线性化与局部稳定", "3.3"],
 "summary": "先辨认非线性现象，再选相平面、Lyapunov、反馈线性化、滑模或自适应方法。用机械臂例子检查稳定性证明的缺口。",
 "skill": "analyze-nonlinear-feedback",
 "pub": "Prentice Hall · 1991 · ISBN 0-13-040890-5 · 部分扫描标题已校正",
 "pages": 478,
 "field": "初级控制理论 · 非线性系统",
 "chapters": 9,
 "appendices": 0,
 "cards": 19,
 "methods": 3,
 "shortcuts": [
  [
   "临界线性化",
   "3.3"
  ],
  [
   "动态抵消",
   "6.1"
  ],
  [
   "滑模面",
   "7.1"
  ],
  [
   "自测",
   "quiz"
  ]
 ],
 "resources": [
  [
   "AI Skill",
   "skill.zip"
  ],
  [
   "Obsidian 笔记",
   "notes.zip"
  ],
  [
   "Anki 闪卡",
   "cards.apkg"
  ],
  [
   "TSV",
   "cards.tsv"
  ]
 ]
},
{
 "title": "时滞系统导论",
 "original": "Introduction to Time-Delay Systems: Analysis and Control",
 "authors": "Emilia Fridman",
 "year": "2014",
 "slug": "time-delay-systems",
 "featured": ["历史函数与分步法", "1.2"],
 "summary": "从初始历史和特征根出发，选择时滞相关或无关的稳定性条件，分析采样、丢包、输入饱和对闭环的影响。",
 "skill": "analyze-time-delay-systems",
 "pub": "Springer · 2014 · DOI 10.1007/978-3-319-09393-2",
 "pages": 378,
 "field": "复杂动态系统 · 时滞系统",
 "chapters": 7,
 "appendices": 0,
 "cards": 18,
 "methods": 3,
 "shortcuts": [
  [
   "历史函数",
   "1.2"
  ],
  [
   "临界时滞",
   "2.3"
  ],
  [
   "采样锯齿时滞",
   "7.1"
  ],
  [
   "自测",
   "quiz"
  ]
 ],
 "resources": [
  [
   "AI Skill",
   "skill.zip"
  ],
  [
   "Obsidian 笔记",
   "notes.zip"
  ],
  [
   "Anki 闪卡",
   "cards.apkg"
  ],
  [
   "TSV",
   "cards.tsv"
  ]
 ]
}
]
