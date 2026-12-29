#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
4.21 写作与沟通：工业革命 —— method-data.js（教学方法维度数据）构建脚本

数据决策（与 课程报告规则.md 对齐）：
- 语速 280 字/分钟 → 偏快（rubric A=120–150 适中，>150 偏快）；音量 64 dB → 适中（A=60–80）。
- 高频词 → 本课 ASR 课程词项统计（按频次前 10，详情注明首次出现时间；规则 §365）。
- 语气词 → 本课 ASR 逐词统计，内容过滤后 107 次（仅保留真语气助词哈/呢/嘛/吧；
  过滤附加问句「对吧」40 与连词「那么」6，另「嘛」中「干嘛」成分用字 2 剔除循范式链；
  「啊」无 ASR 记录不添加。2026-12-25 补审九，规则 §198/§366）。
- 口头禅 → 原始报告平台统计总量 672 次 + 词项排行（规则 §197/§367）。
- 教师讲解 → 学习金字塔 Lecture 段话语合并（间隔≤2s），规则 §142/§283 允许复用其行为时间片段。
- 学生行为行 0 段：本课 1011 条 ASR 话语全部 role=major，无学生独立话语可核验；
  平台识别的小组讨论环节（4563–5145s）在行为节 summary 中说明，不计入学生行为。
- 板书 47 段 / 557451ms（9分17秒），与教学行为教师板书行一致（规则 §199/§368）。
- 互动：平台识别 混合型 Rt=0.68、Ch=0.24，S-T 采样 197 点（S=64/T=133），不用示例值替换（规则 §371）。
- 四何分类映射：what=是何、why=为何、how=如何、supposing=若何
  （平台 aiSummary 原文使用"若何"指代 supposing 类，其余按同一命名体系）。
- 提问 8 条、理答 5 条，均来自 teachingQuestioning timeLine 真实标签。
- 教学方法 5 类，来自 原始数据/asr-indicators/教学方法.json 的 7 个 keypoints 按类型归组。
"""
import json, os

from course_asr import COURSE, load_report_asr, evidence_at

BASE = str(COURSE.parent)
SRC_DIR = f"{BASE}/报告数据/写作与沟通_工业革命-三教3204——4.21周二第三大节"
OUT = f"{BASE}/写作与沟通_工业革命-三教3204——4.21周二第三大节/method-data.js"
REF = 1797826323088          # 录像起始基准（2026-12-21 12:12:03，录像实际时间口径）
DURATION = 6001              # 100:01

def load_json(path):
    src = open(path, encoding="utf-8").read()
    d, _ = json.JSONDecoder().raw_decode(src)
    return d

report = load_json(f"{SRC_DIR}/report-data.json")
tm_asr = load_json(f"{SRC_DIR}/原始数据/asr-indicators/教学方法.json")
ind = report["indicators"]
transcript = load_report_asr(COURSE)

def sec(ms):
    """毫秒 → 整数秒（与 L12 基线一致，保证 methodDuration 显示整洁）"""
    return round(ms / 1000)

def hhmmss(seconds):
    seconds = int(seconds)
    return f"{seconds//3600:02d}:{seconds%3600//60:02d}:{seconds%60:02d}"

def norm_time(t):
    """ASR keypoint 时间归一为 hh:mm:ss（04:06 → 00:04:06）"""
    parts = t.split(":")
    return ":".join(["00"] + parts) if len(parts) == 2 else t

def clip(text, limit=90):
    """证据文本摘录：超长时在句读处截断"""
    if len(text) <= limit:
        return text
    cut = text[:limit]
    for p in "。？！":
        i = cut.rfind(p)
        if i > limit * 0.5:
            return cut[: i + 1]
    return cut + "…"

# ---------- 1) 板书 47 段 ----------
bw = ind["classroomBoardWriting"]["indicatorData"]
bw_op = {p["code"]: p["value"] for p in bw["observationPoints"]}
assert bw_op["boardWriting"] == "557451", f"板书时长异常: {bw_op}"
board_segs = sorted((sec(s["sourceStartTime"]), sec(s["sourceEndTime"])) for s in bw["timeLine"])
board_segs = [[a, max(b, a + 1)] for a, b in board_segs]  # 保证时长≥1s
assert len(board_segs) == 47
# 整数取整可能使总时长偏离平台值（557451ms=9分17秒）：从最长片段微调，使总和恰为 557 秒
BOARD_TOTAL = 557
board_total = sum(b - a for a, b in board_segs)
while board_total > BOARD_TOTAL:
    i = max(range(len(board_segs)), key=lambda k: board_segs[k][1] - board_segs[k][0])
    if board_segs[i][1] - board_segs[i][0] <= 1:
        break
    board_segs[i][1] -= 1
    board_total -= 1
board_segs = [tuple(s) for s in board_segs]
assert board_total == BOARD_TOTAL, f"板书总时长未对齐: {board_total}"

# ---------- 2) 提问 8 条 / 理答 5 条 ----------
tq = ind["teachingQuestioning"]["indicatorData"]
questions, evaluations = [], []
for seg in tq["timeLine"]:
    for it in seg["text"]:
        rec = {
            "start": sec(it["startTimestamp"] - REF), "end": max(sec(it["endTimestamp"] - REF), sec(it["startTimestamp"] - REF) + 1),
            "text": evidence_at(transcript, sec(it["startTimestamp"] - REF)), "bloom": it.get("bloomType", ""), "mat": it.get("fourMatType", ""),
            "etype": it.get("evaluationType", ""),
        }
        (questions if it.get("teachingTimeType") == "teacherQuestion" else evaluations).append(rec)
assert len(questions) == 8 and len(evaluations) == 5

# ---------- 3) 教师讲解：学习金字塔 Lecture 段话语合并 ----------
lp = ind["learningPyramid"]["indicatorData"]
pyr_tl = lp["observationPoints"][0]["timeLine"]
lecture_blocks = []
GAP = 2000  # 间隔≤2s 的话语合并为同一讲解块
for item in pyr_tl:
    if item.get("type") != "Lecture":
        continue
    dets = sorted(item["details"], key=lambda d: d["startTimestamp"])
    cur_s, cur_e = None, None
    for d in dets:
        s, e = d["startTimestamp"] - REF, d["endTimestamp"] - REF
        if cur_s is None:
            cur_s, cur_e = s, e
        elif s - cur_e <= GAP:
            cur_e = max(cur_e, e)
        else:
            lecture_blocks.append((sec(cur_s), sec(cur_e)))
            cur_s, cur_e = s, e
    if cur_s is not None:
        lecture_blocks.append((sec(cur_s), sec(cur_e)))
lecture_blocks = [(a, max(b, a + 1)) for a, b in lecture_blocks]

# ---------- 4) 语言表达 ----------
le = ind["languageExpression"]["indicatorData"]
le_op = {p["code"]: p["value"] for p in le["observationPoints"]}
assert le_op["speechSpeedAvgValue"] == "280" and le_op["speechVolumeAvgValue"] == "64"
assert le_op["toneWordTotalCount"] == "672" and le_op["highFrequencyWordTotalCount"] == "380"
platform_words = {}
for p in le["observationPoints"]:
    if p.get("code") in ("toneWord", "highFrequencyWord"):
        platform_words[p["code"]] = [(x["word"], x["num"]) for x in p.get("details", [])]

# ASR 词频（前会话已从 seewo-asr.json 统计，此处内联已核验结果）
asr_terms = [("文章", 121, "03:32"), ("板块", 37, "03:05"), ("研究", 36, "16:54"), ("讨论", 30, "05:08"),
             ("观点", 29, "09:57"), ("摘要", 23, "52:28"), ("文献", 23, "14:00"), ("写作", 20, "03:05"),
             ("逻辑", 18, "06:36"), ("工业体系", 17, "03:32")]
# 语气词内容过滤（2026-12-25 补审九，Grace 确认口径 + 深审修正）：仅保留真语气助词「哈/呢/嘛/吧」。
# 过滤链：①「对吧」（附加问句）40 与「那么」（连词）6 非语气词（Grace 确认）；
# ②「嘛」9 次中 2 次为「干嘛」成分用字（循 4.7/Ch8/5.20 范式链一致剔除），嘛 9→7。
# 「啊」在本课 ASR 统计词表中无记录，不虚构添加。边缘项保留并披露：句首哈 1、杂糅吧 2、边缘嘛 2、边缘呢 1。
asr_tones = [("哈", 72), ("呢", 20), ("嘛", 7), ("吧", 8)]
assert sum(n for _, n in asr_tones) == 107

tone_words = platform_words["toneWord"]  # 口头禅=平台统计（规则§197）
# §20 来源隐藏：生成文案主语为「本节课」，来源口径仅留在本脚本注释中
tone_detail = "本节课口头禅总量 672 次：" + "、".join(f"{w} {n} 次" for w, n in tone_words)
hf_detail = "本节课高频词统计：" + "、".join(f"{w} {n} 次（首现 {t}）" for w, n, t in asr_terms)

language = [
    {"name": "语速", "value": 280, "unit": "字/分钟",
     "detail": "本课实际均值语速 280 字/分钟，按定义属偏快区间，超出认知负荷舒适阈值；建议核心概念后适当停顿，采用'三秒停顿＋关键词板书'聚焦锚点。"},
    {"name": "音量", "value": 64, "unit": "dB",
     "detail": "本课实际均值音量 64 dB，按定义属适中区间。"},
    {"name": "高频词", "value": 10, "unit": "类", "detail": hf_detail,
     "words": [{"text": w, "count": n} for w, n, _ in asr_terms]},
    {"name": "语气词", "value": 107, "unit": "次",
     "detail": "本节课逐词统计：哈 72 次、呢 20 次、嘛 7 次、吧 8 次，共 107 次；多用于句末确认与话题衔接。",
     "words": [{"text": w, "count": n} for w, n in asr_tones]},
    {"name": "口头禅", "value": 672, "unit": "次", "detail": tone_detail,
     "words": [{"text": w, "count": n} for w, n in tone_words]},
]

# ---------- 5) 教学方法（asr-indicators 7 keypoints 按类型归组） ----------
kp_by_type = {}
for kp in tm_asr[0]["keypoints"]:
    kp_by_type.setdefault(kp["type"], []).append(kp)
# 案例教学含 3 个 keypoints，各取首条参考作代表证据
method_order = ["启发式教学", "案例教学", "情境教学", "讨论式教学", "任务驱动教学"]
teaching_methods = []
for mtype in method_order:
    kps = kp_by_type.get(mtype, [])
    examples = []
    for kp in kps:
        ref = kp["references"][0]
        examples.append({"time": norm_time(ref["time"]), "text": clip(evidence_at(transcript, norm_time(ref["time"])), 80)})
    teaching_methods.append({"name": mtype, "examples": examples})

# ---------- 6) 引导课后学习 ----------
ga = ind["guidingAfterClassStudy"]["indicatorData"]
ga_op = {p["code"]: p.get("value") for p in ga["observationPoints"]}
assert ga_op["assignmentOrTask"] in (True, "true") and ga_op["recommendResources"] in (True, "true")
ga_tl = sorted(ga["timeLine"], key=lambda t: t["sourceTime"])
def ga_text(ms_target):
    for t in ga_tl:
        if t["sourceTime"] == ms_target:
            return clip(evidence_at(transcript, round(ms_target / 1000)), 80)
    raise KeyError(ms_target)
homework = [
    {"name": "布置课后任务", "available": True,
     "detail": "识别到 1 项课后任务：填写五板块写作框架，用于中期汇报；不必写完初稿，把每个板块打算写的内容填入即可。",
     "suggestion": "建议在课堂结尾明确任务提交要求与核验标准，并增加方法论深化任务（如对比两篇推荐论文的理论框架构建逻辑）。",
     "examples": [
         {"time": hhmmss(3752300 / 1000), "text": ga_text(3752300)},
         {"time": hhmmss(3786290 / 1000), "text": ga_text(3786290)},
     ]},
    {"name": "提供拓展资源", "available": True,
     "detail": "识别到 2 项拓展资源：郭建顺期刊论文（往年模仿较多的结构范本）、陆丰期刊论文（话题拓展阅读）。",
     "suggestion": "建议增加方法论深化任务，如对比分析两篇推荐论文的理论框架构建逻辑，强化研究设计能力。",
     "examples": [
         {"time": hhmmss(3525460 / 1000), "text": ga_text(3525460)},
         {"time": hhmmss(4390410 / 1000), "text": ga_text(4390410)},
     ]},
]

# ---------- 7) 提问分类（平台 observationPoints 真实数值） ----------
def q_text(pred):
    for q in questions:
        if pred(q):
            return clip(q["text"], 80)
    return "未识别到该类提问。"
bloom_examples = {
    "记忆": q_text(lambda q: q["bloom"] == "memory"),
    "理解": q_text(lambda q: q["bloom"] == "understanding"),
    "应用": q_text(lambda q: q["bloom"] == "application"),
    "分析": q_text(lambda q: q["bloom"] == "analysis"),
    "评价": q_text(lambda q: q["bloom"] == "evaluation"),
    "创造": "未识别到创造层级的提问（平台计数 0 次）。",
}
mat_examples = {
    "是何": q_text(lambda q: q["mat"] == "what"),
    "为何": q_text(lambda q: q["mat"] == "why"),
    "如何": q_text(lambda q: q["mat"] == "how"),
    "若何": "未识别到'若何'类提问（平台计数 0 次），建议在案例后嵌入链式追问。",
}
classifications = {
    "bloom": {"name": "布鲁姆分类", "labels": ["记忆", "理解", "应用", "分析", "评价", "创造"],
              "values": [1, 2, 3, 1, 1, 0], "groups": [],
              "examples": [bloom_examples[k] for k in ["记忆", "理解", "应用", "分析", "评价", "创造"]]},
    "mat": {"name": "四何分类", "labels": ["是何", "为何", "如何", "若何"],
            "values": [4, 1, 3, 0], "groups": [],
            "examples": [mat_examples[k] for k in ["是何", "为何", "如何", "若何"]]},
}

# ---------- 8) 行为时序 ----------
behavior = [
    {"group": "teacher", "name": "教师讲解", "description": "教师讲解知识、概念、原理等教学内容的行为。时间片段来自学习金字塔 Lecture 段话语合并。", "color": "#1D70F2", "segments": lecture_blocks},
    {"group": "teacher", "name": "教师提问", "description": "由教学提问指标识别，记录教师发起提问的行为与时间。", "color": "#00CC7E", "segments": [(q["start"], q["end"]) for q in questions]},
    {"group": "teacher", "name": "教师板书", "description": "由课堂板书指标识别，记录教师在黑板或白板书写的行为与时间。", "color": "#E545D2", "segments": board_segs},
    {"group": "teacher", "name": "教师巡堂", "description": "记录教师走下讲台巡视的行为与时间。", "color": "#FF7626", "segments": []},
    {"group": "teacher", "name": "教师演示", "description": "记录教师示范操作或演示实验的行为。", "color": "#FFB743", "segments": []},
    {"group": "student", "name": "学生回答", "description": "记录学生回答教师提问的行为与时间。", "color": "#19ABEA", "segments": []},
    {"group": "student", "name": "学生讨论", "description": "记录学生小组交流讨论的行为。", "color": "#8066F5", "segments": []},
    {"group": "student", "name": "学生汇报", "description": "记录学生汇报展示的行为。", "color": "#4B5563", "segments": []},
    {"group": "student", "name": "学生练习", "description": "记录学生课堂练习的行为。", "color": "#9CA3AF", "segments": []},
]

question_timeline = [
    {"name": "教师提问", "color": "#00CC7E", "segments": [(q["start"], q["end"]) for q in questions]},
    {"name": "教师理答", "color": "#FFB743", "segments": [(e["start"], e["end"]) for e in evaluations]},
]

# ---------- 9) 章节 ----------
tm_summary = tm_asr[0]["evaluate_suggestions"]
sections = [
    {"id": "behavior", "name": "教学行为",
     "observation": "教师讲解、提问、板书可核验；平台识别 76:03–85:45 为小组讨论环节，未检出学生独立话语",
     "status": "时序分析",
     "summary": "按合并时间轴展示教师讲解、提问与板书片段；平台识别的小组讨论环节（76:03–85:45）未检出学生独立话语，学生回答、讨论、汇报、练习显示无法评估。"},
    {"id": "language", "name": "语言表达",
     "observation": "语速 280 字/分钟，音量 64 dB，语气词 107 次",
     "status": "关注语速",
     "summary": "语速 280 字/分钟（偏快），音量 64 dB（适中）；高频词与语气词来自本课 ASR 统计，口头禅来自原始报告平台统计。"},
    {"id": "questions", "name": "教学提问",
     "observation": "ASR 识别 8 处提问、5 条理答；平台分类命中布鲁姆 5 类、四何 3 类",
     "status": "可提升",
     "summary": "提问集中于引言板块辨析与竞聘演讲稿修改，覆盖记忆、理解、应用、分析与评价；创造层级与'若何'类问题为 0 次，建议在案例后嵌入链式追问并记录学生回答。"},
    {"id": "board", "name": "课堂板书",
     "observation": "47 段板书，共 9分17秒",
     "status": "片段分析",
     "summary": "板书时间片段贯穿课堂全程（08:36–93:22），在时间上与金字塔原理、郭建顺论文范文研读、工业体系与竞聘演讲稿小组修改等教学节点对应；共 47 段、9分17秒。"},
    {"id": "interaction", "name": "教学互动",
     "observation": "平台识别为混合型，Rt=0.68、Ch=0.24",
     "status": "混合型",
     "summary": "平台识别为混合型：S-T 采样 197 处中教师行为 133 处、学生行为 64 处，教师行为占比仍偏高；建议在讲解与案例节点增加学生复述与比较环节。"},
    {"id": "homework", "name": "引导课后学习",
     "observation": "识别 1 项课后任务，2 项拓展资源",
     "status": "可提升",
     "summary": "教师布置 1 项课后任务（填写五板块写作框架），推荐 2 项学术资源（郭建顺、陆丰期刊论文）；建议增加方法论深化任务，如对比分析两篇推荐论文的理论框架构建逻辑。"},
    {"id": "teaching-methods", "name": "教学方法",
     "observation": "识别 5 类有独立目的的教学活动",
     "status": "有证据",
     "summary": tm_summary},
]

method_data = {
    "score": 98.3,
    "duration": DURATION,
    "description": "教学行为时序来自真实报告与 ASR，课堂以讲授、提问与板书为主，含小组讨论环节。",
    "summary": "课堂以金字塔原理与学术写作训练为主线，结合记忆实验、电池厂情境与论文范文研读，穿插追问与小组修改演讲稿任务。建议在案例后嵌入'若何'链式追问，增加创造层级提问与学生回答记录。",
    "sections": sections,
    "teachingMethods": teaching_methods,
    "multimedia": {"distribution": [], "overlap": 0, "slideRepetition": 0},
    "behavior": behavior,
    "questionTimeline": question_timeline,
    "board": [{"name": "课堂板书", "color": "#E545D2", "segments": board_segs}],
    "ratios": {
        "wait": {"title": "候答时间", "segments": []},
        "answerBuild": {"title": "组织回答", "segments": []},
        "answer": {"title": "学生回答", "segments": []},
        "feedback": {"title": "教师反馈", "segments": []},
    },
    "classifications": classifications,
    "language": language,
    "homework": homework,
}

body = json.dumps(method_data, ensure_ascii=False, indent=2)
out = (
    "// 写作与沟通：工业革命（4.21 周二第三大节）课程真实数据\n"
    "export const methodData =\n" + body + "\n;\n"
    "export const methodColors=['#1D70F2','#00CC7E','#E545D2','#FF7626','#FFB743','#19ABEA'];\n"
    "export const methodTime=seconds=>{const whole=Math.floor(Number(seconds)||0);return `${Math.floor(whole/60).toString().padStart(2,'0')}:${(whole%60).toString().padStart(2,'0')}`;};\n"
    "export const methodDuration=seconds=>`${Math.floor(seconds/60)}分${seconds%60?`${seconds%60}秒`:''}`;\n"
    "export const rowDuration=r=>r.segments.reduce((total,[a,b])=>total+b-a,0);\n"
)
with open(OUT, "w", encoding="utf-8") as f:
    f.write(out)

print(f"已写入 {OUT}")
print(f"板书 {len(board_segs)} 段 / {board_total}s；讲解块 {len(lecture_blocks)} 个；提问 {len(questions)}；理答 {len(evaluations)}")
print(f"教学方法 {len(teaching_methods)} 类: {[t['name'] for t in teaching_methods]}")