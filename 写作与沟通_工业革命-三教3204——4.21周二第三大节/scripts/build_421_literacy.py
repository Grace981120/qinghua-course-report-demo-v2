#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
4.21 写作与沟通：工业革命 —— literacy-data.js（教学素养维度数据）构建脚本

数据决策（与 课程报告规则.md 对齐）：
- score=95.0（平台教学素养维度分）。
- 审辩/表达/合作：平台 classroomLiteracy 三个维度各有 3 项证据（时长 311070/70080/56630ms），
  均有证据可展示（区别于 L12 表达/合作为 0 的"无法评估"）。
- 课程思政：采用 asr-indicators/课程思政.json 的 4 个观测点（丰富性/融合性/适切性/情景性），
  与 L12 civic 结构一致；思政元素类别取 keypoint label，缺失时按内容映射。
- 高阶性/创新性/挑战度：采用 asr-indicators/高阶性、创新性与挑战度.json（4/2/3 个 keypoints）。
- 时间修正：高阶性第 3 个 keypoint 的引用 01:44:14/01:44:24/01:45:35 为平台小时错位
  （课程总时长仅 100:01）；经 seewo-asr.json 原文核验，实际话语位于 44:14/44:24/45:35
  （"文章的几个要点之间是什么"等），构建时使用核验后时间。
"""
import json

from course_asr import COURSE, load_report_asr, evidence_at

BASE = str(COURSE.parent)
SRC_DIR = f"{BASE}/报告数据/写作与沟通_工业革命-三教3204——4.21周二第三大节"
DST = f"{BASE}/写作与沟通_工业革命-三教3204——4.21周二第三大节"
REF = 1797826323088

# 平台小时错位修正表（已经 ASR 原文核验）
TIME_FIX = {"01:44:14": "00:44:14", "01:44:24": "00:44:24", "01:45:35": "00:45:35"}

def load_json(path):
    src = open(path, encoding="utf-8").read()
    d, _ = json.JSONDecoder().raw_decode(src)
    return d

report = load_json(f"{SRC_DIR}/report-data.json")
ind = report["indicators"]
transcript = load_report_asr(COURSE)
asrind = {k: load_json(f"{SRC_DIR}/原始数据/asr-indicators/{k}.json")
          for k in ["课程思政", "高阶性、创新性与挑战度"]}

def hhmmss(seconds):
    seconds = int(seconds)
    return f"{seconds//3600:02d}:{seconds%3600//60:02d}:{seconds%60:02d}"

def norm_hms(t):
    t = TIME_FIX.get(t, t)
    parts = t.split(":")
    return ":".join(["00"] + parts) if len(parts) == 2 else t

def clip(text, limit=80):
    if len(text) <= limit:
        return text
    cut = text[:limit]
    for p in "。？！":
        i = cut.rfind(p)
        if i > limit * 0.5:
            return cut[: i + 1]
    return cut + "…"

# ---------- 平台课堂素养 ----------
cl = ind["classroomLiteracy"]["indicatorData"]
cl_op = {p["code"]: p for p in cl["observationPoints"]}
assert cl_op["criticalThinkingDuration"]["value"] == "311070"
assert cl_op["expressionAbilityDuration"]["value"] == "70080"
assert cl_op["cooperationAbilityDuration"]["value"] == "56630"
assert cl_op["culturalLiteracyDuration"]["value"] == "275760"

def platform_examples(code, limit=3):
    out = []
    for det in cl_op[code].get("details", [])[:limit]:
        t0 = det["texts"][0]
        sec = round((t0["startTimestamp"] - REF) / 1000)
        out.append({"time": hhmmss(sec), "text": clip(evidence_at(transcript, sec))})
    return out

critical_examples = platform_examples("criticalThinking")
expression_examples = platform_examples("expressionAbility")
cooperation_examples = platform_examples("cooperationAbility")
assert len(critical_examples) == 3 and len(expression_examples) == 3 and len(cooperation_examples) == 3

sections = [
    {"id": "critical", "name": "审辩思维", "status": "有证据",
     "observation": "平台识别审辩思维 5分11秒、3 处证据",
     "summary": cl_op["criticalThinkingSummary"]["value"], "examples": critical_examples},
    {"id": "communication", "name": "表达能力", "status": "有证据",
     "observation": "平台记录表达能力 1分10秒、3 项",
     "summary": cl_op["expressionAbilitySummary"]["value"], "examples": expression_examples},
    {"id": "collaboration", "name": "合作能力", "status": "有证据",
     "observation": "平台记录合作能力 56秒、3 项",
     "summary": cl_op["cooperationAbilitySummary"]["value"], "examples": cooperation_examples},
]

# ---------- 课程思政（ASR 指标 4 观测点） ----------
sz = asrind["课程思政"][0]
# 思政元素类别兜底映射（keypoint label 缺失时按内容判定）
CATEGORY_FALLBACK = [
    ("工业门类", "政治认同"),
    ("家国情怀", "家国情怀"),
    ("学术诚信", "职业修养"),
]
def categorize(kp):
    label = (kp.get("label") or "").strip()
    if label:
        return label
    for kw, cat in CATEGORY_FALLBACK:
        if kw in kp.get("title", ""):
            return cat
    return "价值引导"

civic_items = []
for op in sz["observation_points"]:
    examples = []
    for kp in op["keypoints"]:
        ref = kp["references"][0]
        examples.append({
            "time": norm_hms(ref["time"]),
            "text": clip(evidence_at(transcript, norm_hms(ref["time"]))),
            "category": categorize(kp),
        })
    civic_items.append({"name": op["label"], "examples": examples})
civic_item_counts = [len(it["examples"]) for it in civic_items]
assert civic_item_counts == [3, 3, 3, 1], civic_item_counts

# ---------- 高阶性、创新性与挑战度 ----------
gj = asrind["高阶性、创新性与挑战度"][0]
gj_op = {sub["label"]: sub["keypoints"] for sub in gj["observation_point"]}
assert len(gj_op["高阶性"]) == 4 and len(gj_op["创新性"]) == 2 and len(gj_op["挑战度"]) == 3
DESC = {
    "高阶性": "分析、评价、论证、综合和复杂问题解决。",
    "创新性": "新问题、新方法、新情境或跨领域方案。",
    "挑战度": "任务复杂度、推理链长度、综合要求和学生完成门槛。",
}
advanced_items = []
for name in ["高阶性", "创新性", "挑战度"]:
    examples = []
    for kp in gj_op[name]:
        ref = kp["references"][0]
        examples.append({"time": norm_hms(ref["time"]), "text": clip(evidence_at(transcript, norm_hms(ref["time"])))})
    advanced_items.append({"name": name, "description": DESC[name], "examples": examples})
# 校验修正后时间均在课程时长内
for it in advanced_items + civic_items:
    for e in it["examples"]:
        h, m, s = [int(x) for x in e["time"].split(":")]
        assert h * 3600 + m * 60 + s <= 6001, e

literacy_data = {
    "score": 95.0,
    "summary": cl_op["classroomLiteracySummary"]["value"],
    "description": "审辩、表达、合作与课程思政均有平台证据支撑；建议补充系统性思政设计与当堂个体表达机会。",
    "insight": "以金字塔原理与学术写作任务为主线，观察证据判断、表达机会、协作任务与价值引导；价值引导依托工业史与企业案例展开，学生个体产出尚缺少可核验记录。",
    "civic": {"title": "课程思政", "summary": sz["evaluate_suggestions"], "items": civic_items},
    "advanced": {"title": "高阶性、创新性与挑战度", "summary": gj["evaluate_suggestions"], "items": advanced_items},
    "sections": sections,
}

body = json.dumps(literacy_data, ensure_ascii=False, indent=2)
out = "// 写作与沟通：工业革命（4.21 周二第三大节）课程真实数据\nexport const literacyData = " + body + ";\n"
with open(f"{DST}/literacy-data.js", "w", encoding="utf-8") as f:
    f.write(out)

print("已写入 literacy-data.js")
print("审辩/表达/合作示例:", len(critical_examples), len(expression_examples), len(cooperation_examples))
print("思政观测点示例:", civic_item_counts, "类别:", sorted({e['category'] for it in civic_items for e in it['examples']}))
print("高阶示例:", [len(it["examples"]) for it in advanced_items])