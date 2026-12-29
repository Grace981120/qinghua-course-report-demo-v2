#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
4.21 写作与沟通：工业革命 —— content-data.js（教学内容维度数据）构建脚本

数据决策（与 课程报告规则.md 对齐）：
- score=87.1（平台教学内容维度分）。
- 教学目标：平台识别 1 条（courseObjectivesNum=1），目标全文来自平台 details[0].title，
  证据话语为平台 texts 4 条（185s/1721s/1753s/1788s）；不拆分编造知识/能力/素养三组。
- 重难点：平台 keyAndDifficultPointsNum=0 → challenges=[]，节状态"无法评估"（规则§43 禁止编造）。
- 学科特点：仅列有证据的组（学科思维 3 条、跨学科联系 1 条）；学科历史/前沿平台计 0，
  在节 summary 中说明（平台 subjectCharacteristicsSummary 原文）。
- 理论联系实际：平台 theoryPracticeCount=5（LIFE 2 + PRODUCTION 3），案例标题与引用时间
  全部来自平台 details；示例时间必须与 recording-data.js transcript 精确匹配（content.js 抽屉依赖）。
- 内容深度与广度：asr-indicators/教学内容深度与广度.json 23 个 keypoints（记忆8/运用12/发现3）。
- 知识性错误：asr-indicators 判定未发现 → knowledgeErrors=[]，沿用 L12 空网格+说明文案模式。
"""
import json, os, re

from course_asr import COURSE, load_report_asr, evidence_at

BASE = str(COURSE.parent)
SRC_DIR = f"{BASE}/报告数据/写作与沟通_工业革命-三教3204——4.21周二第三大节"
DST = f"{BASE}/写作与沟通_工业革命-三教3204——4.21周二第三大节"
REF = 1797826323088

def load_json(path):
    src = open(path, encoding="utf-8").read()
    d, _ = json.JSONDecoder().raw_decode(src)
    return d

report = load_json(f"{SRC_DIR}/report-data.json")
ind = report["indicators"]
transcript = load_report_asr(COURSE)

# transcript 时间集合（用于示例时间精确匹配校验）
transcript_times = {row["time"] for row in transcript}

def hhmmss(seconds):
    seconds = int(seconds)
    return f"{seconds//3600:02d}:{seconds%3600//60:02d}:{seconds%60:02d}"

def time_to_sec(t):
    parts = [int(p) for p in t.split(":")]
    return parts[0] * 3600 + parts[1] * 60 + parts[2] if len(parts) == 3 else parts[0] * 60 + parts[1]

def norm_hms(t):
    """ASR 引用时间 mm:ss 或 hh:mm:ss → hh:mm:ss"""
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

def assert_times(times):
    for t in times:
        sec = time_to_sec(t)
        assert sec in transcript_times, f"时间 {t}({sec}s) 不在 transcript 中"

# ---------- 1) 教学目标 ----------
co = ind["courseObjectives"]["indicatorData"]
co_op = {p["code"]: p for p in co["observationPoints"]}
assert co_op["courseObjectivesNum"]["value"] == "1"
goal_title = co_op["courseObjectives"]["details"][0]["title"]
goal_texts = co_op["courseObjectives"]["details"][0]["texts"]
goal_evidence_times = [hhmmss(round((t["startTimestamp"] - REF) / 1000)) for t in goal_texts]
assert goal_evidence_times == ["00:03:05", "00:28:41", "00:29:13", "00:29:48"], goal_evidence_times
co_summary = co_op["courseObjectivesSummary"]["value"]

# ---------- 2) 重难点（平台 0 条） ----------
kd = ind["keyAndDifficultPoints"]["indicatorData"]
kd_num = {p["code"]: p["value"] for p in kd["observationPoints"]}["keyAndDifficultPointsNum"]
assert kd_num == "0"

# ---------- 3) 学科特点 ----------
sc = ind["subjectCharacteristics"]["indicatorData"]
sc_details = {}
for p in sc["observationPoints"]:
    if p.get("details"):
        sc_details[p["code"]] = p["details"]
assert len(sc_details.get("subjectThought", [])) == 3 and len(sc_details.get("interdisciplinaryConnection", [])) == 1
sc_summary = next(p["value"] for p in sc["observationPoints"] if p["code"] == "subjectCharacteristicsSummary")

def feature_examples(details):
    out = []
    for det in details:
        t0 = det["texts"][0]
        sec = round((t0["startTimestamp"] - REF) / 1000)
        out.append({"time": hhmmss(sec), "text": clip(evidence_at(transcript, sec))})
    return out

thought_examples = feature_examples(sc_details["subjectThought"])
inter_examples = feature_examples(sc_details["interdisciplinaryConnection"])
assert_times([e["time"] for e in thought_examples + inter_examples])
features = [
    {"name": "学科思维", "examples": thought_examples},
    {"name": "跨学科联系", "examples": inter_examples},
]

# ---------- 4) 理论联系实际 ----------
rt = ind["relatedTheoryAndPractice"]["indicatorData"]
rt_detail = next(p["details"] for p in rt["observationPoints"] if p["code"] == "theoryPracticeDetail")
rt_count = next(p["value"] for p in rt["observationPoints"] if p["code"] == "theoryPracticeCount")
assert rt_count == "5" and len(rt_detail) == 1
cases = rt_detail[0]["references"]
assert len(cases) == 5
def pick_times(ref, picks):
    """按平台 texts 中出现的时间挑选关键引用"""
    avail = [round((t["startTimestamp"] - REF) / 1000) for t in ref["texts"]]
    out = []
    for want in picks:
        sec = time_to_sec(want)
        assert sec in avail, f"{ref['case']} 缺少时间 {want}"
        out.append(want)
    return out
life_cases = [c for c in cases if c["type"] == "LIFE"]
prod_cases = [c for c in cases if c["type"] == "PRODUCTION"]
assert len(life_cases) == 2 and len(prod_cases) == 3
practice = [
    {"knowledge": "生活案例", "examples": [
        {"text": life_cases[0]["case"], "type": "生活",
         "time": "00:04:07", "asrTimes": ["00:04:07", "00:06:22", "00:07:59"]},
        {"text": life_cases[1]["case"], "type": "生活",
         "time": "00:11:25", "asrTimes": ["00:11:25", "00:12:34"]},
    ]},
    {"knowledge": "生产案例", "examples": [
        {"text": prod_cases[0]["case"], "type": "生产",
         "time": "00:17:34", "asrTimes": ["00:17:34", "00:21:01", "00:24:11"]},
        {"text": prod_cases[1]["case"], "type": "生产",
         "time": "01:07:36", "asrTimes": ["01:07:36", "01:11:51"]},
        {"text": prod_cases[2]["case"], "type": "生产",
         "time": "01:15:08", "asrTimes": ["01:15:08", "01:16:19"]},
    ]},
]
for p in practice:
    assert_times([e["time"] for e in p["examples"]] + [t for e in p["examples"] for t in e["asrTimes"]])
rt_summary = next(s["text"] for det in rt["observationPoints"] if det.get("code") == "theoryPracticeSummary"
                  for s in det["details"][0]["summarys"] if s["type"] == "EVALUATE_SUGGESTIONS")

# ---------- 5) 内容深度与广度 ----------
db = load_json(f"{SRC_DIR}/原始数据/asr-indicators/教学内容深度与广度.json")[0]
depth_breadth = []
for kp in db["keypoints"]:
    depth_breadth.append({
        "title": kp["title"], "depth": kp["type"], "description": "",
        "evidenceTimes": [norm_hms(r["time"]) for r in kp["references"]],
    })
assert len(depth_breadth) == 23
from collections import Counter
depth_counter = Counter(x["depth"] for x in depth_breadth)
assert depth_counter == {"运用": 12, "记忆": 8, "发现": 3}, depth_counter
db_summary = db["evaluate_suggestions"]

# ---------- 6) 知识性错误（未发现） ----------
ke = load_json(f"{SRC_DIR}/原始数据/asr-indicators/知识性错误.json")[0]
ke_summary = ke["evaluate_suggestions"]

# ---------- 7) 节 ----------
sections = [
    {"id": "goals", "name": "教学目标", "observation": "识别到 1 条明确表达的教学目标", "status": "有证据", "summary": co_summary},
    {"id": "challenges", "name": "教学重难点", "observation": "平台未识别到明确的重点与难点表述", "status": "无法评估",
     "summary": "平台未识别到明确的重点与难点表述，无法评估；开场目标呈现与六大板块逐节讲解可作为知识主线参考。"},
    {"id": "features", "name": "学科特点", "observation": "平台学科思维 3 次、跨学科联系 1 次；学科历史与学科前沿未检出", "status": "有证据", "summary": sc_summary},
    {"id": "practice", "name": "理论联系实际", "observation": "平台识别 5 次理论联系实际（生活案例 2、生产案例 3）", "status": "有证据", "summary": rt_summary},
    {"id": "depth-breadth", "name": "内容深度与广度", "observation": "识别 23 个实质展开的知识点", "status": "有证据", "summary": db_summary},
    {"id": "knowledge-errors", "name": "知识性错误", "observation": "本节课未发现知识性错误", "status": "正常", "summary": ke_summary},
]

content_data = {
    "score": 87.1,
    "summary": "课堂以金字塔原理与学术写作初稿六大板块为主线，目标呈现明确，理论联系实际 5 次、知识点层级展开 23 个；重难点平台未识别。建议补充学科历史脉络与素养目标表述。",
    "description": "目标与板块讲解显性呈现，理论联系实际与学科思维有充分证据；重难点未被平台识别。",
    "goals": [goal_title],
    "challenges": [],
    "goalGroups": [{"title": "课程目标", "items": [{"text": goal_title, "status": ""}]}],
    "features": features,
    "practice": practice,
    "depthBreadth": depth_breadth,
    "knowledgeErrors": [],
    "sections": sections,
}

body = json.dumps(content_data, ensure_ascii=False, indent=2)
out = "// 写作与沟通：工业革命（4.21 周二第三大节）课程真实数据\nexport const contentData = " + body + ";\n"
with open(f"{DST}/content-data.js", "w", encoding="utf-8") as f:
    f.write(out)

print(f"已写入 content-data.js")
print(f"目标 1 条（证据 {goal_evidence_times}）；重难点 0；学科特点 {sum(len(f['examples']) for f in features)} 条；"
      f"理论联系 {len(practice)} 组 {sum(len(p['examples']) for p in practice)} 案例；深度广度 {len(depth_breadth)} 个")