"""Build independent chapter Anki decks with Python 3.10+ and genanki==0.13.1.

Edit chapter-specific *-cards.tsv files in each book folder by hand. For an
updated chapter, advance its revision without changing the GUID namespace.
Run python tools/pack-rigid-cards.py from the repository root.
"""
from contextlib import closing
from dataclasses import dataclass
from datetime import datetime, timezone
import io
import json
from pathlib import Path
import re
import sqlite3
import tempfile
import zipfile

import genanki


BOOKS = Path(__file__).resolve().parents[1] / "books"


@dataclass(frozen=True)
class Spec:
    chapter: str
    key: str
    model_id: int
    deck_id: int
    model_name: str
    name: str
    revision: datetime

    @property
    def prefix(self):
        return self.key + "-cards"


SPECS = (
    Spec("3", "rigid", 1926103427, 1926103428, "Book Lab Rigid Motions v1",
         "工程书架::现代机器人学 · 刚体运动精读", datetime(2026, 12, 26, 10, 0, tzinfo=timezone.utc)),
    Spec("4", "fk", 1926103429, 1926103430, "Book Lab Forward Kinematics v1",
         "工程书架::现代机器人学 · 正运动学精读", datetime(2026, 12, 26, 11, 30, tzinfo=timezone.utc)),
    Spec("5", "velocity", 1926103433, 1926103434, "Book Lab Velocity v1",
         "工程书架::现代机器人学 · 速度与静力精读", datetime(2026, 12, 26, 13, 0, tzinfo=timezone.utc)),
    Spec("6", "inverse", 1926103435, 1926103436, "Book Lab Inverse v1",
         "工程书架::现代机器人学 · 逆运动学精读", datetime(2026, 12, 26, 13, 10, tzinfo=timezone.utc)),
    Spec("7", "parallel", 1926103437, 1926103438, "Book Lab Parallel v1",
         "工程书架::现代机器人学 · 闭链运动学精读", datetime(2026, 12, 26, 13, 20, tzinfo=timezone.utc)),
    Spec("9", "timing", 1926103439, 1926103440, "Book Lab Timing v1",
         "工程书架::现代机器人学 · 轨迹生成精读", datetime(2026, 12, 26, 13, 30, tzinfo=timezone.utc)),
    Spec("10", "planning", 1926103441, 1926103442, "Book Lab Motion Planning v1",
         "工程书架::现代机器人学 · 运动规划精读", datetime(2026, 12, 26, 15, 0, tzinfo=timezone.utc)),
    Spec("11", "control", 1926103443, 1926103444, "Book Lab Robot Control v1",
         "工程书架::现代机器人学 · 机器人控制精读", datetime(2026, 12, 26, 16, 0, tzinfo=timezone.utc)),
    Spec("12", "grasp", 1926103445, 1926103446, "Book Lab Grasping v1",
         "工程书架::现代机器人学 · 抓取与操作精读", datetime(2026, 12, 27, 9, 0, tzinfo=timezone.utc)),
    Spec("13", "mobile", 1926103447, 1926103448, "Book Lab Mobile Robotics v1",
         "工程书架::现代机器人学 · 轮式移动机器人精读", datetime(2026, 12, 27, 10, 0, tzinfo=timezone.utc)),
    Spec("A", "formulas", 1926103449, 1926103450, "Book Lab Appendix A v1",
         "工程书架::现代机器人学 · 附录 A 公式选取", datetime(2026, 12, 27, 10, 1, tzinfo=timezone.utc)),
    Spec("B", "orientation", 1926103451, 1926103452, "Book Lab Appendix B v1",
         "工程书架::现代机器人学 · 附录 B 姿态表示", datetime(2026, 12, 27, 10, 2, tzinfo=timezone.utc)),
    Spec("C", "dh", 1926103453, 1926103454, "Book Lab Appendix C v1",
         "工程书架::现代机器人学 · 附录 C 连杆建模", datetime(2026, 12, 27, 10, 3, tzinfo=timezone.utc)),
    Spec("D", "optimization", 1926103455, 1926103456, "Book Lab Appendix D v1",
         "工程书架::现代机器人学 · 附录 D 约束优化", datetime(2026, 12, 27, 10, 4, tzinfo=timezone.utc)),
    Spec("8", "dynamics", 1926103431, 1926103432, "Book Lab Open Chain Dynamics v1",
         "工程书架::现代机器人学 · 开链动力学精读", datetime(2026, 12, 26, 12, 0, tzinfo=timezone.utc)),
)


RM_SPECS = (
    Spec("B", "screws", 1926103521, 1926103522, "Book Lab Manipulation Screws v1",
         "工程书架::机器人操作的数学导论 · 螺旋计算", datetime(2026, 12, 29, 8, 36, tzinfo=timezone.utc)),
    Spec("A", "geometry", 1926103519, 1926103520, "Book Lab Manipulation Geometry v1",
         "工程书架::机器人操作的数学导论 · 李群与运动几何", datetime(2026, 12, 29, 8, 36, tzinfo=timezone.utc)),
    Spec("9", "prospects", 1926103517, 1926103518, "Book Lab Manipulation Prospects v1",
         "工程书架::机器人操作的数学导论 · 应用展望", datetime(2026, 12, 29, 8, 18, tzinfo=timezone.utc)),
    Spec("8", "steering", 1926103515, 1926103516, "Book Lab Manipulation Steering v1",
         "工程书架::机器人操作的数学导论 · 非完整运动规划", datetime(2026, 12, 29, 8, 18, tzinfo=timezone.utc)),
    Spec("7", "brackets", 1926103513, 1926103514, "Book Lab Manipulation Brackets v1",
         "工程书架::机器人操作的数学导论 · 非完整系统", datetime(2026, 12, 29, 7, 58, tzinfo=timezone.utc)),
    Spec("6", "hands", 1926103511, 1926103512, "Book Lab Manipulation Hands v1",
         "工程书架::机器人操作的数学导论 · 手动力学与控制", datetime(2026, 12, 29, 7, 43, tzinfo=timezone.utc)),
    Spec("5", "fingers", 1926103509, 1926103510, "Book Lab Manipulation Fingers v1",
         "工程书架::机器人操作的数学导论 · 多指手运动学", datetime(2026, 12, 29, 7, 25, tzinfo=timezone.utc)),
    Spec("4", "energy", 1926103507, 1926103508, "Book Lab Manipulation Energy v1",
         "工程书架::机器人操作的数学导论 · 动力学与控制", datetime(2026, 12, 29, 7, 0, tzinfo=timezone.utc)),
    Spec("3", "kinematics", 1926103505, 1926103506, "Book Lab Manipulation Kinematics v1",
         "工程书架::机器人操作的数学导论 · 机械臂运动学", datetime(2026, 12, 29, 6, 31, tzinfo=timezone.utc)),
    Spec("1", "tasks", 1926103501, 1926103502, "Book Lab Manipulation Tasks v1",
         "工程书架::机器人操作的数学导论 · 操作任务", datetime(2026, 12, 29, 5, 0, tzinfo=timezone.utc)),
    Spec("2", "motion", 1926103503, 1926103504, "Book Lab Manipulation Motion v1",
         "工程书架::机器人操作的数学导论 · 刚体运动", datetime(2026, 12, 29, 5, 1, tzinfo=timezone.utc)),
)


LMI_SPECS = (
    Spec("1", "lmi-convex", 1926103801, 1926103802, "Book Lab lmi convex v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 控制问题的凸化", datetime(2026, 12, 30, 10, 0, tzinfo=timezone.utc)),
    Spec("2", "lmi-forms", 1926103803, 1926103804, "Book Lab lmi forms v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 标准问题与矩阵工具", datetime(2026, 12, 30, 10, 1, tzinfo=timezone.utc)),
    Spec("3", "lmi-scaling", 1926103805, 1926103806, "Book Lab lmi scaling v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 缩放与椭球", datetime(2026, 12, 30, 10, 2, tzinfo=timezone.utc)),
    Spec("4", "lmi-inclusion", 1926103807, 1926103808, "Book Lab lmi inclusion v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 线性微分包含", datetime(2026, 12, 30, 10, 3, tzinfo=timezone.utc)),
    Spec("5", "lmi-stability", 1926103809, 1926103810, "Book Lab lmi stability v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 状态性质", datetime(2026, 12, 30, 10, 4, tzinfo=timezone.utc)),
    Spec("6", "lmi-gain", 1926103811, 1926103812, "Book Lab lmi gain v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 输入输出性能", datetime(2026, 12, 30, 10, 5, tzinfo=timezone.utc)),
    Spec("7", "lmi-synthesis", 1926103813, 1926103814, "Book Lab lmi synthesis v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 状态反馈设计", datetime(2026, 12, 30, 10, 6, tzinfo=timezone.utc)),
    Spec("8", "lmi-sector", 1926103815, 1926103816, "Book Lab lmi sector v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 扇区与乘子", datetime(2026, 12, 30, 10, 7, tzinfo=timezone.utc)),
    Spec("9", "lmi-noise", 1926103817, 1926103818, "Book Lab lmi noise v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 乘性噪声", datetime(2026, 12, 30, 10, 8, tzinfo=timezone.utc)),
    Spec("10", "lmi-extensions", 1926103819, 1926103820, "Book Lab lmi extensions v1",
         "工程书架::系统与控制理论中的线性矩阵不等式 · 其他控制问题", datetime(2026, 12, 30, 10, 9, tzinfo=timezone.utc)),
)

ROBUST_SPECS = (
    Spec("1", "robust-targets", 1926103901, 1926103902, "Book Lab robust targets v1",
         "工程书架::鲁棒控制精要 · 鲁棒性问题", datetime(2026, 12, 30, 10, 0, tzinfo=timezone.utc)),
    Spec("2", "robust-matrix", 1926103903, 1926103904, "Book Lab robust matrix v1",
         "工程书架::鲁棒控制精要 · 矩阵工具", datetime(2026, 12, 30, 10, 1, tzinfo=timezone.utc)),
    Spec("3", "robust-systems", 1926103905, 1926103906, "Book Lab robust systems v1",
         "工程书架::鲁棒控制精要 · 线性系统", datetime(2026, 12, 30, 10, 2, tzinfo=timezone.utc)),
    Spec("4", "robust-norms", 1926103907, 1926103908, "Book Lab robust norms v1",
         "工程书架::鲁棒控制精要 · 信号空间与范数", datetime(2026, 12, 30, 10, 3, tzinfo=timezone.utc)),
    Spec("5", "robust-internal", 1926103909, 1926103910, "Book Lab robust internal v1",
         "工程书架::鲁棒控制精要 · 内部稳定性", datetime(2026, 12, 30, 10, 4, tzinfo=timezone.utc)),
    Spec("6", "robust-specs", 1926103911, 1926103912, "Book Lab robust specs v1",
         "工程书架::鲁棒控制精要 · 性能规格与限制", datetime(2026, 12, 30, 10, 5, tzinfo=timezone.utc)),
    Spec("7", "robust-balance", 1926103913, 1926103914, "Book Lab robust balance v1",
         "工程书架::鲁棒控制精要 · 平衡降阶", datetime(2026, 12, 30, 10, 6, tzinfo=timezone.utc)),
    Spec("8", "robust-uncertainty", 1926103915, 1926103916, "Book Lab robust uncertainty v1",
         "工程书架::鲁棒控制精要 · 不确定性与鲁棒性", datetime(2026, 12, 30, 10, 7, tzinfo=timezone.utc)),
    Spec("9", "robust-lft", 1926103917, 1926103918, "Book Lab robust lft v1",
         "工程书架::鲁棒控制精要 · 线性分式变换", datetime(2026, 12, 30, 10, 8, tzinfo=timezone.utc)),
    Spec("10", "robust-mu", 1926103919, 1926103920, "Book Lab robust mu v1",
         "工程书架::鲁棒控制精要 · 结构奇异值", datetime(2026, 12, 30, 10, 9, tzinfo=timezone.utc)),
    Spec("11", "robust-youla", 1926103921, 1926103922, "Book Lab robust youla v1",
         "工程书架::鲁棒控制精要 · 稳定控制器参数化", datetime(2026, 12, 30, 10, 10, tzinfo=timezone.utc)),
    Spec("12", "robust-riccati", 1926103923, 1926103924, "Book Lab robust riccati v1",
         "工程书架::鲁棒控制精要 · 代数 Riccati 方程", datetime(2026, 12, 30, 10, 11, tzinfo=timezone.utc)),
    Spec("13", "robust-optimal", 1926103925, 1926103926, "Book Lab robust optimal v1",
         "工程书架::鲁棒控制精要 · H₂ 最优控制", datetime(2026, 12, 30, 10, 12, tzinfo=timezone.utc)),
    Spec("14", "robust-hinf", 1926103927, 1926103928, "Book Lab robust hinf v1",
         "工程书架::鲁棒控制精要 · H∞ 控制", datetime(2026, 12, 30, 10, 13, tzinfo=timezone.utc)),
    Spec("15", "robust-reduction", 1926103929, 1926103930, "Book Lab robust reduction v1",
         "工程书架::鲁棒控制精要 · 控制器降阶", datetime(2026, 12, 30, 10, 14, tzinfo=timezone.utc)),
    Spec("16", "robust-shaping", 1926103931, 1926103932, "Book Lab robust shaping v1",
         "工程书架::鲁棒控制精要 · H∞ 回路成形", datetime(2026, 12, 30, 10, 15, tzinfo=timezone.utc)),
    Spec("17", "robust-gap", 1926103933, 1926103934, "Book Lab robust gap v1",
         "工程书架::鲁棒控制精要 · 间隙度量", datetime(2026, 12, 30, 10, 16, tzinfo=timezone.utc)),
    Spec("18", "robust-validation", 1926103935, 1926103936, "Book Lab robust validation v1",
         "工程书架::鲁棒控制精要 · 模型验证", datetime(2026, 12, 30, 10, 17, tzinfo=timezone.utc)),
)

SIC_SPECS = (
    Spec("2", "sic-frames", 1926103703, 1926103704, "Book Lab Siciliano frames v1",
         "工程书架::机器人学建模规划与控制 · 位姿与逆解", datetime(2026, 12, 29, 20, 1, tzinfo=timezone.utc)),
    Spec("3", "sic-differential", 1926103705, 1926103706, "Book Lab Siciliano differential v1",
         "工程书架::机器人学建模规划与控制 · 速度与受力", datetime(2026, 12, 29, 20, 2, tzinfo=timezone.utc)),
    Spec("4", "sic-motion", 1926103707, 1926103708, "Book Lab Siciliano motion v1",
         "工程书架::机器人学建模规划与控制 · 轨迹与定时", datetime(2026, 12, 29, 20, 3, tzinfo=timezone.utc)),
    Spec("5", "sic-drives", 1926103709, 1926103710, "Book Lab Siciliano drives v1",
         "工程书架::机器人学建模规划与控制 · 执行与测量", datetime(2026, 12, 29, 20, 4, tzinfo=timezone.utc)),
    Spec("6", "sic-architecture", 1926103711, 1926103712, "Book Lab Siciliano architecture v1",
         "工程书架::机器人学建模规划与控制 · 分层与调度", datetime(2026, 12, 29, 20, 5, tzinfo=timezone.utc)),
    Spec("7", "sic-dynamics", 1926103713, 1926103714, "Book Lab Siciliano dynamics v1",
         "工程书架::机器人学建模规划与控制 · 动力学与验算", datetime(2026, 12, 29, 20, 6, tzinfo=timezone.utc)),
    Spec("8", "sic-feedback", 1926103715, 1926103716, "Book Lab Siciliano feedback v1",
         "工程书架::机器人学建模规划与控制 · 运动闭环", datetime(2026, 12, 29, 20, 7, tzinfo=timezone.utc)),
    Spec("9", "sic-force", 1926103717, 1926103718, "Book Lab Siciliano force v1",
         "工程书架::机器人学建模规划与控制 · 接触与柔顺", datetime(2026, 12, 29, 20, 8, tzinfo=timezone.utc)),
    Spec("10", "sic-vision", 1926103719, 1926103720, "Book Lab Siciliano vision v1",
         "工程书架::机器人学建模规划与控制 · 视觉伺服", datetime(2026, 12, 29, 20, 9, tzinfo=timezone.utc)),
    Spec("11", "sic-mobile", 1926103721, 1926103722, "Book Lab Siciliano mobile v1",
         "工程书架::机器人学建模规划与控制 · 移动底盘", datetime(2026, 12, 29, 20, 10, tzinfo=timezone.utc)),
    Spec("12", "sic-planning", 1926103723, 1926103724, "Book Lab Siciliano planning v1",
         "工程书架::机器人学建模规划与控制 · 无碰运动", datetime(2026, 12, 29, 20, 11, tzinfo=timezone.utc)),
    Spec("A", "sic-algebra", 1926103725, 1926103726, "Book Lab Siciliano algebra v1",
         "工程书架::机器人学建模规划与控制 · 线性代数", datetime(2026, 12, 29, 20, 12, tzinfo=timezone.utc)),
    Spec("B", "sic-mechanics", 1926103727, 1926103728, "Book Lab Siciliano mechanics v1",
         "工程书架::机器人学建模规划与控制 · 刚体力学", datetime(2026, 12, 29, 20, 13, tzinfo=timezone.utc)),
    Spec("C", "sic-stability", 1926103729, 1926103730, "Book Lab Siciliano stability v1",
         "工程书架::机器人学建模规划与控制 · 反馈与稳定性", datetime(2026, 12, 29, 20, 14, tzinfo=timezone.utc)),
    Spec("D", "sic-geometry", 1926103731, 1926103732, "Book Lab Siciliano geometry v1",
         "工程书架::机器人学建模规划与控制 · 微分几何", datetime(2026, 12, 29, 20, 15, tzinfo=timezone.utc)),
    Spec("E", "sic-search", 1926103733, 1926103734, "Book Lab Siciliano search v1",
         "工程书架::机器人学建模规划与控制 · 图搜索", datetime(2026, 12, 29, 20, 16, tzinfo=timezone.utc)),
    Spec("1", "sic-system", 1926103701, 1926103702, "Book Lab Siciliano system v1",
         "工程书架::机器人学建模规划与控制 · 机器人系统", datetime(2026, 12, 29, 20, tzinfo=timezone.utc)),
)

CRAIG_SPECS = (
    Spec("10", "craig-nonlinear", 1926103619, 1926103620, "Book Lab Craig nonlinear v1",
         "工程书架::机器人学导论 · 非线性控制", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("11", "craig-contact", 1926103621, 1926103622, "Book Lab Craig contact v1",
         "工程书架::机器人学导论 · 力控制", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("12", "craig-program", 1926103623, 1926103624, "Book Lab Craig program v1",
         "工程书架::机器人学导论 · 编程语言", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("13", "craig-offline", 1926103625, 1926103626, "Book Lab Craig offline v1",
         "工程书架::机器人学导论 · 离线编程", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("A", "craig-trig", 1926103627, 1926103628, "Book Lab Craig trig v1",
         "工程书架::机器人学导论 · 三角恒等式", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("B", "craig-orders", 1926103629, 1926103630, "Book Lab Craig orders v1",
         "工程书架::机器人学导论 · 角序", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("C", "craig-quadrants", 1926103631, 1926103632, "Book Lab Craig quadrants v1",
         "工程书架::机器人学导论 · 逆解公式", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("7", "craig-path", 1926103613, 1926103614, "Book Lab Craig path v1",
         "工程书架::机器人学导论 · 轨迹生成", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("8", "craig-design", 1926103615, 1926103616, "Book Lab Craig design v1",
         "工程书架::机器人学导论 · 机构设计", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("9", "craig-servo", 1926103617, 1926103618, "Book Lab Craig servo v1",
         "工程书架::机器人学导论 · 线性控制", datetime(2026, 12, 29, 12, tzinfo=timezone.utc)),
    Spec("5", "craig-jacobian", 1926103609, 1926103610, "Book Lab Craig Jacobian v1",
         "工程书架::机器人学导论 · 速度与静力", datetime(2026, 12, 29, 11, tzinfo=timezone.utc)),
    Spec("6", "craig-dynamics", 1926103611, 1926103612, "Book Lab Craig Dynamics v1",
         "工程书架::机器人学导论 · 动力学", datetime(2026, 12, 29, 11, tzinfo=timezone.utc)),
    Spec("4", "craig-inverse", 1926103607, 1926103608, "Book Lab Craig Inverse v1",
         "工程书架::机器人学导论 · 逆运动学", datetime(2026, 12, 29, 10, tzinfo=timezone.utc)),
    Spec("1", "craig-tasks", 1926103601, 1926103602, "Book Lab Craig Tasks v1",
         "工程书架::机器人学导论 · 从任务到执行", datetime(2026, 12, 29, 10, tzinfo=timezone.utc)),
    Spec("2", "craig-frames", 1926103603, 1926103604, "Book Lab Craig Frames v1",
         "工程书架::机器人学导论 · 空间变换", datetime(2026, 12, 29, 10, tzinfo=timezone.utc)),
    Spec("3", "craig-links", 1926103605, 1926103606, "Book Lab Craig Links v1",
         "工程书架::机器人学导论 · 正运动学", datetime(2026, 12, 29, 10, tzinfo=timezone.utc)),
)


def rows(spec, data, route, book):
    slug = book.name
    url = f"https://books.jcsun.cc/books/{slug}/#"
    namespace = {"modern-robotics": "mr", "robotic-manipulation": "rm", "craig-robotics": "cr", "robotics-modelling": "si", "lmi-control": "lm", "robust-control": "rc"}[slug]
    sections = list(data["ch"][spec.chapter]["toc"])
    decks = [route["deck"], *route.get("moreDecks", [])]
    entry, = [d for d in decks if d["prefix"] == spec.prefix]
    assert entry["chapter"] == spec.chapter, spec.prefix
    assert sections == [step["id"] for step in route["steps"]
                        if step["id"].split(".")[0] == spec.chapter]
    lines = (book / (spec.prefix + ".tsv")).read_text("utf8").splitlines()
    assert lines[:3] == ["#separator:tab", "#html:true", "#tags column:3"]
    assert len(sections) == len(lines) - 3 == entry["count"]
    for sid, line in zip(sections, lines[3:], strict=True):
        front, back, tag = line.split("\t")
        assert re.fullmatch(spec.chapter + r"(?:\.[1-9][0-9]?){0,3}", sid)
        assert tag == f"{slug}::{spec.key}::{sid}", sid
        assert (book / "readings" / (sid + ".md")).is_file(), sid
        link = f'<br><br><a href="{url}{sid}">回到 §{sid} 精读</a>'
        assert back.endswith(link), sid
        plain = back.removesuffix(link)
        assert front.strip() and plain.strip()
        assert not re.search(r'[<>&\x00-\x1f"]', front + plain), sid
        # Use a separate namespace from the original 27 notes. Retain identifiers
        # across wording edits and reorderings. Each section owns two integers.
        guid = genanki.guid_for(f"book-lab-{namespace}-{spec.key}-v1", sid)
        if namespace == "mr" and spec.chapter in ("3", "4"):
            slot = int(sid.replace(".", "").ljust(4, "0"))
        else:
            # Reserve separate numeric namespaces for non-numeric IDs without changing published IDs.
            parts = sid.split(".")
            if parts[0] in ("A", "B", "C", "D", "E"):
                parts[0] = str(80 + "ABCDE".index(parts[0]))
            # Use two digits per component to distinguish 8.1 from 8.10.
            slot = int("".join(f"{int(v):02}" for v in parts).ljust(8, "0"))
        nid = 1798250000000 + slot * 2 + {"mr": 0, "rm": 300000000, "cr": 600000000, "si": 900000000, "lm": 1200000000, "rc": 1500000000}[namespace]
        yield front, back, tag, guid, nid, nid + 1


def make_db(spec, db, cards):
    model = genanki.Model(
        spec.model_id, spec.model_name,
        fields=[{"name": "Front"}, {"name": "Back"}],
        templates=[{"name": "回忆与复算", "qfmt": "{{Front}}",
                    "afmt": '{{Front}}<hr id="answer">{{Back}}'}],
        css=".card {font-family:sans-serif;font-size:19px;line-height:1.7;text-align:left;}",
    )
    deck = genanki.Deck(spec.deck_id, spec.name)
    for order, (front, back, tag, guid, _, _) in enumerate(cards, start=1):
        deck.add_note(genanki.Note(model=model, fields=[front, back], guid=guid,
                                   tags=[tag], due=order))
    ids = (i for row in cards for i in row[-2:])
    with closing(sqlite3.connect(db)) as con:
        genanki.Package(deck).write_to_db(con.cursor(), spec.revision.timestamp(), ids)
        con.commit()
    assert next(ids, None) is None


def package(db):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as out:
        for name, data in (("collection.anki2", db.read_bytes()), ("media", b"{}")):
            out.writestr(zipfile.ZipInfo(name), data, compress_type=zipfile.ZIP_DEFLATED)
    return buf.getvalue()


def snapshot(raw, path):
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        assert z.namelist() == ["collection.anki2", "media"]
        assert z.testzip() is None and json.loads(z.read("media")) == {}
        path.write_bytes(z.read("collection.anki2"))
    with closing(sqlite3.connect(path.as_uri() + "?mode=ro", uri=True)) as con:
        assert con.execute("PRAGMA integrity_check").fetchone() == ("ok",)
        info = con.execute("SELECT decks, models FROM col").fetchone()
        records = con.execute("""
            SELECT n.flds,n.tags,n.guid,n.id,c.id,n.mid,c.did,c.due
            FROM notes n JOIN cards c ON c.nid=n.id ORDER BY c.due
        """).fetchall()
        assert len(records) == con.execute("SELECT COUNT(*) FROM notes").fetchone()[0]
        assert len(records) == con.execute("SELECT COUNT(*) FROM cards").fetchone()[0]
        return json.loads(info[0]), json.loads(info[1]), records


def build(slug, specs):
    book = BOOKS / slug
    data = json.loads((book / "data.js").read_text("utf8").split("=", 1)[1].strip().rstrip(";"))
    route = json.loads((book / "readings" / "route.json").read_text("utf8"))
    outputs = []
    with tempfile.TemporaryDirectory() as tmp:
        base = Path(tmp).resolve()
        decks, models, old = snapshot((book / "cards.apkg").read_bytes(), base / "original.db")
        used_ids = {i for r in old for i in r[3:5]}
        used_guids = {r[2] for r in old}
        used_names = {deck["name"] for deck in decks.values()}
        used_model_ids, used_deck_ids = set(models), set(decks)
        for spec in specs:
            cards = list(rows(spec, data, route, book))
            assert len(set(row[0] for row in cards)) == len(cards)
            db = base / (spec.prefix + ".db")
            make_db(spec, db, cards)
            raw = package(db)
            ds, ms, records = snapshot(raw, base / (spec.prefix + "-verified.db"))
            assert ds[str(spec.deck_id)]["name"] == spec.name
            assert ms[str(spec.model_id)]["name"] == spec.model_name
            assert records == [
                (front + "\x1f" + back, f" {tag} ", guid, nid, cid, spec.model_id, spec.deck_id, order)
                for order, (front, back, tag, guid, nid, cid) in enumerate(cards, start=1)
            ]
            assert str(spec.deck_id) not in used_deck_ids and spec.name not in used_names
            assert str(spec.model_id) not in used_model_ids
            used_deck_ids.add(str(spec.deck_id))
            used_model_ids.add(str(spec.model_id))
            used_names.add(spec.name)
            for _, _, guid, nid, cid, *_ in records:
                assert guid not in used_guids
                assert nid != cid and nid not in used_ids and cid not in used_ids
                used_guids.add(guid)
                used_ids.update((nid, cid))
            outputs.append((book / (spec.prefix + ".apkg"), raw, len(records)))

    # Only replace a package after all decks pass validation.
    for path, raw, size in outputs:
        if not path.exists() or path.read_bytes() != raw:
            path.write_bytes(raw)
        assert path.read_bytes() == raw
        print(f"{path.name}: {size} cards verified")
    print(f"Independent note, model and deck IDs checked against {len(old)} original notes")


if __name__ == "__main__":
    build("modern-robotics", SPECS)
    build("robotic-manipulation", RM_SPECS)
    build("craig-robotics", CRAIG_SPECS)
    build("robotics-modelling", SIC_SPECS)
    build("lmi-control", LMI_SPECS)
    build("robust-control", ROBUST_SPECS)
