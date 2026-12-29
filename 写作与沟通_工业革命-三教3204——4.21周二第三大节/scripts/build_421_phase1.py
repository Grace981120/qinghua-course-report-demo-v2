# -*- coding: utf-8 -*-
"""
4.21 写作与沟通：工业革命 —— 教评报告 Demo Phase 1 数据构建脚本
数据来源：报告数据/写作与沟通_工业革命-三教3204——4.21周二第三大节/
口径决策（经用户确认）：
  1. 仅用单课程单录像（vodId a5a7bbcbf9a74131b3c8789de9fc4c13），不合并 4.7；
  2. 教师/学院/班级源数据为空，按用户决定直接填入演示推测值并注释标注；
  3. 时间口径用录像实际时间：2026-12-21 12:12:03–13:52:04，总时长 6001 秒。
生成文件：course-data.js / merged-report-data.js / merged-report-data.json /
  course-analysis-results.json / raw-indicator-merge.js / body-language-data.js /
  posture-data.js / recording-signals.js / recording-data-extra.js / recording-data.js
"""
import json
import os

from course_asr import COURSE, load_report_asr

BASE = str(COURSE.parent)
SRC = os.path.join(BASE, "报告数据/写作与沟通_工业革命-三教3204——4.21周二第三大节/原始数据")
DST = os.path.join(BASE, "写作与沟通_工业革命-三教3204——4.21周二第三大节")

TITLE_FULL = "写作与沟通：工业革命-三教3204——4.21周二第三大节"   # report-data.json meta.title 精确值
TITLE = "写作与沟通：工业革命"                                    # 页面展示课程名
VOD_ID = "a5a7bbcbf9a74131b3c8789de9fc4c13"
VIDEO_URL = f"https://kdl-edge.ke.seewo.com/kindlink/frontend/player?vodId={VOD_ID}&playType=demand"
REPORT_UID = "1361773220097196032"
VIDEO_NAME = "汇文楼128_20261221 12:12"
ROOM_NAME = "汇文楼128"          # 录播教室（录像元数据）
CLASSROOM = "三教3204"           # 课程名称中的授课教室
DURATION = 6001                  # seewo-vod-info.json recordDuration
DISPLAY_TIME = "2026-12-21 12:12–13:52"
OVERALL = 84.1
DIMS = [("教学态度", 80.0), ("教学内容", 87.1), ("教学方法", 98.3), ("教学素养", 95.0)]

# 教师/学院/班级：源数据 teacherTeams 为空，以下为经用户确认的演示推测值
TEACHER = "李老师"
COLLEGE = "清华大学写作与沟通教学中心"
CLASS_NAME = "写作与沟通课程班"

report = json.load(open(os.path.join(SRC, "..", "report-data.json")))
part = report.get("data", report)
meta = part["meta"]
vod = json.load(open(os.path.join(SRC, "seewo-vod-info.json")))
asr = json.load(open(os.path.join(SRC, "seewo-asr.json")))["result"]
raw_transcript = [
    {"time": round(e["start"] / 1000), "speaker": "教师", "text": e["text"]}
    for e in asr
]
transcript = load_report_asr(COURSE, raw_transcript)

assert meta["title"] == TITLE_FULL, meta["title"]
assert meta["vodId"] == VOD_ID
assert meta["reportUid"] == REPORT_UID
assert meta["videoName"] == VIDEO_NAME

# ---------- 1. course-data.js ----------
course_data = f"""// 写作与沟通：工业革命 课程共享身份数据
// 注意：教师、学院、班级为推测值——源数据 teacherTeams 为空，经用户确认直接填入演示值。
// 教室“三教3204”来自课程名称；录像元数据显示录播教室为汇文楼128。
export const courseData = {{
  "id": "qinghua-writing-communication-industrial-revolution-20261221",
  "title": "{TITLE}",
  "topic": "工业革命",
  "teacher": "{TEACHER}",
  "college": "{COLLEGE}",
  "classroom": "{CLASSROOM}",
  "className": "{CLASS_NAME}",
  "date": "2026-12-21",
  "schedule": "{DISPLAY_TIME}",
  "duration": {DURATION}
}};
"""
open(os.path.join(DST, "course-data.js"), "w").write(course_data)

# ---------- 2/3. merged-report-data.js / .json ----------
merged = {
    "title": TITLE,
    "durationSec": DURATION,
    "displayTimes": [DISPLAY_TIME],
    "parts": [{
        "name": TITLE_FULL,
        "meta": meta,
        "data": part,
        "offsetSec": 0,
        "durationSec": DURATION,
    }],
    "overallScore": OVERALL,
    "dimensions": [{"name": n, "score": s} for n, s in DIMS],
    "sourceScores": [OVERALL],
    "videos": [VIDEO_URL],
}
merged_json = json.dumps(merged, ensure_ascii=False)
open(os.path.join(DST, "merged-report-data.js"), "w").write(
    "// 写作与沟通：工业革命 课程真实数据（单录像，reportUid %s）\nexport const mergedReportData = %s;\n" % (REPORT_UID, merged_json)
)
open(os.path.join(DST, "merged-report-data.json"), "w").write(merged_json)

# ---------- 4. course-analysis-results.json ----------
analysis = {
    "title": TITLE,
    "durationSec": DURATION,
    "displayTimes": [DISPLAY_TIME],
    "parts": [{
        "vodId": VOD_ID,
        "videoName": VIDEO_NAME,
        "reportUid": REPORT_UID,
        "durationSeconds": DURATION,
        "reportTotalScore": OVERALL,
    }],
    "overallScore": OVERALL,
    "dimensions": [{"name": n, "score": s} for n, s in DIMS],
    "aiSuggestions": ["提升课堂参与", "优化提问设计", "精简语言冗余"],
    "wordStatistics": {
        "speechSpeed": {"value": 280, "unit": "字/分钟"},
        "speechVolume": {"value": 64, "unit": "dB"},
        "toneWordTotal": {"value": 672, "unit": "次"},
        # 高频词来自本课 ASR 课程词项统计（含首次出现时间）
        "highFrequencyWords": [
            {"word": "文章", "count": 121, "first": "03:32"},
            {"word": "板块", "count": 37, "first": "03:05"},
            {"word": "研究", "count": 36, "first": "16:54"},
            {"word": "讨论", "count": 30, "first": "05:08"},
            {"word": "观点", "count": 29, "first": "09:57"},
            {"word": "摘要", "count": 23, "first": "52:28"},
            {"word": "文献", "count": 23, "first": "14:00"},
            {"word": "写作", "count": 20, "first": "03:05"},
            {"word": "逻辑", "count": 18, "first": "06:36"},
            {"word": "工业体系", "count": 17, "first": "03:32"},
        ],
    },
}
open(os.path.join(DST, "course-analysis-results.json"), "w").write(
    json.dumps(analysis, ensure_ascii=False, indent=2)
)

# ---------- 5. raw-indicator-merge.js（归档，单源） ----------
ind = {c: i.get("indicatorData", {}) for c, i in part["indicators"].items()}
SOURCE = VIDEO_NAME

def ops(code, points):
    return {"code": code, "dimension": "", "sources": [{
        "source": SOURCE, "score": None, "status": "SUCCESS", "observationPoints": points
    }], "weightedScore": None}

merge = {
    "肢体语言": {**ops("bodyLanguage", [{"name": "教师肢体丰富度，活跃动作时长", "value": 0.1317, "score": None}]), "dimension": "教学态度"},
    "巡堂轨迹": {**ops("patrolTrack", [{"name": "学生区域巡堂时长", "value": "0", "score": None}]), "dimension": "教学态度"},
    "教师着装": {**ops("teachingDress", [{"name": "着装规范度", "value": "10", "score": None}]), "dimension": "教学态度"},
    "敏感词": {**ops("sensitiveWords", [{"name": "敏感词次数", "value": "0", "score": None}]), "dimension": "教学态度"},
    "教师异常行为": {**ops("teachersAbnormalBehavior", [{"name": "教师异常行为次数", "value": 0, "score": None}]), "dimension": "教学态度"},
    "课堂管理": {**ops("classroomManagement", [
        {"name": "考勤提醒", "value": 0, "score": None},
        {"name": "纪律管理", "value": 0, "score": None},
        {"name": "学习状态提醒", "value": 0, "score": None}]), "dimension": "教学态度"},
    "语言表达": {**ops("languageExpression", [
        {"name": "平均语速", "value": "280", "score": None},
        {"name": "平均音量", "value": "64", "score": None},
        {"name": "语气词总量（平台统计）", "value": "672", "score": None},
        {"name": "高频词总量（平台统计）", "value": "380", "score": None}]), "dimension": "教学方法"},
    "课堂板书": {**ops("classroomBoardWriting", [{"name": "板书时长", "value": "557451", "score": None}]), "dimension": "教学方法"},
    "教学提问": {**ops("teachingQuestioning", [
        {"name": "提问时段数", "value": "2", "score": None},
        {"name": "布鲁姆类型数", "value": "5", "score": None},
        {"name": "四何模型类型数", "value": "3", "score": None}]), "dimension": "教学方法"},
    "师生互动": {**ops("teacherAndStudentInteraction", [
        {"name": "互动类型", "value": "混合型", "score": None},
        {"name": "Rt", "value": "0.68", "score": None},
        {"name": "Ch", "value": "0.24", "score": None}]), "dimension": "教学方法"},
    "引导课后学习": {**ops("guidingAfterClassStudy", [
        {"name": "课后任务", "value": "true", "score": None},
        {"name": "拓展资源", "value": "true", "score": None}]), "dimension": "教学方法"},
    "教学素养": {**ops("classroomLiteracy", [
        {"name": "审辩思维时长", "value": "311070", "score": None},
        {"name": "表达能力时长", "value": "70080", "score": None},
        {"name": "合作能力时长", "value": "56630", "score": None},
        {"name": "课程思政时长", "value": "275760", "score": None}]), "dimension": "教学素养"},
    "教学目标": {**ops("courseObjectives", [{"name": "课程目标数量", "value": "1", "score": None}]), "dimension": "教学内容"},
    "教学重难点": {**ops("keyAndDifficultPoints", [{"name": "重点难点数量", "value": "0", "score": None}]), "dimension": "教学内容"},
    "理论联系实际": {**ops("relatedTheoryAndPractice", [{"name": "理论联系实际次数", "value": "5", "score": None}]), "dimension": "教学内容"},
    "学科特点": {**ops("subjectCharacteristics", [
        {"name": "学科思维时长", "value": "287560", "score": None},
        {"name": "跨学科联系时长", "value": "115110", "score": None}]), "dimension": "教学内容"},
}
open(os.path.join(DST, "raw-indicator-merge.js"), "w").write(
    "// 写作与沟通：工业革命 原始报告指标归档（单录像，reportUid %s）\nexport const rawIndicatorMerge = %s;\n"
    % (REPORT_UID, json.dumps(merge, ensure_ascii=False))
)

# ---------- 6. body-language-data.js（192 点真实时序） ----------
tl = ind["bodyLanguage"]["timeLine"]
segs = [[p["sourceTime"], round(p["value"], 4)] for p in tl]
body_js = f"""// 写作与沟通：工业革命 肢体语言时序（来自希沃原始报告 timeLine，{len(segs)} 点）
export const bodyLanguageSegments = {json.dumps(segs)};
export const bodyLanguageDuration = {DURATION};

export function renderBodyLanguageSVG(durationSec={DURATION}){{
  const width=1315,height=79;
  if(!Array.isArray(bodyLanguageSegments)||!bodyLanguageSegments.length)return '';
  const points=bodyLanguageSegments.map(([ms,value])=>`${{((ms/1000)/durationSec*width).toFixed(2)}},${{(height-value*height).toFixed(2)}}`).join(' ');
  return `<polyline points="${{points}}" fill="none" stroke="#1d70f2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>`;
}}
"""
open(os.path.join(DST, "body-language-data.js"), "w").write(body_js)

# ---------- 7. posture-data.js（4.21 姿态时序：teachingPosture timeLine 的 5 段 Move） ----------
# 修正记录：初版仅看标量值（timelineDetail=0、sitDownTime=0）误置空；
# 实际 observationPoints[0].timeLine 含 5 段 Move（与 L12 基线口径一致：Move→教师移动/走动）。
_posture_tl = ind["teachingPosture"]["observationPoints"][0]["timeLine"]
_posture_segs = [[round(s["start"] / 1000), round(s["end"] / 1000)] for s in _posture_tl]
_posture_total = sum(b - a for a, b in _posture_segs)
assert all(s["type"] == "Move" for s in _posture_tl), "存在非 Move 姿态片段"
open(os.path.join(DST, "posture-data.js"), "w").write(
    "// 写作与沟通：工业革命 教师姿态时序（Move，来自希沃原始报告 teachingPosture timeLine，%d 段）\n"
    "// 原始报告将检测结果归为\"教师移动\"，合计 %d 秒（%d 分 %02d 秒，占全课 %d%%）；\n"
    "// sitDownTime=0，未检出就坐；teachingPostureTypePercentage=0，未区分站立与就坐占比。\n"
    "export const rawPostureSegments=%s;\n" % (
        len(_posture_segs), _posture_total, _posture_total // 60, _posture_total % 60,
        round(_posture_total / DURATION * 100), json.dumps(_posture_segs))
)

# ---------- 8. recording-signals.js（命中阈值的课堂标签） ----------
signals = """// 仅展示命中定义阈值的课堂标签（来自 4.21 写作与沟通：工业革命 真实报告与 ASR 统计）。
// 语速 280 字/分钟 > 150 命中“偏快”；语气词 ASR 统计 155 次（哈 72 次）> 40 命中 D 档；
// 理论联系实际平台识别 5 次（B 档，平台评价“生动恰当”）。音量 64 dB 属适中，不展示标签。
const metrics = [
  {label:'语速偏快',value:'280',unit:'字/分钟',result:'280字/分钟',kind:'anomaly',color:'#ff7626'},
  {label:'语气词',value:'155',unit:'次',result:'累计155次',kind:'anomaly',color:'#ff7626'},
  {label:'理论联系实际',value:'5',unit:'次',result:'累计5次',kind:'example',color:'#1d70f2'}
];
export const recordingSignal={id:'labels',label:'课堂标签',metrics};
"""
open(os.path.join(DST, "recording-signals.js"), "w").write(signals)

# ---------- 9. recording-data-extra.js（单视频链接） ----------
extra = """// 写作与沟通：工业革命 视频链接与实录元数据（单录像）
export const recordingVideos = [
  "%s"
];
""" % VIDEO_URL
open(os.path.join(DST, "recording-data-extra.js"), "w").write(extra)

# ---------- 10. recording-data.js（ASR 1011 条重建实录） ----------

recording = {
    "title": TITLE,
    "teacher": TEACHER,
    "college": COLLEGE,
    "classroom": CLASSROOM,
    "className": CLASS_NAME,
    "date": "2026-12-21",
    "duration": DURATION,
    "initialTime": 0,
    "segment": "课堂实录 100:01",
    "lessons": [
        {"label": "课堂实录", "range": DISPLAY_TIME, "time": 0}
    ],
    "attendance": {"present": "按时上课", "expected": "按时离开"},
    # 内容节点时间均经平台指标时序/ASR 核验（相对秒）
    "slides": [
        {"time": 185, "type": "PPT", "thumbnail": "assets/figma/recording-img.svg",
         "summary": "课程导入：初稿六大板块与金字塔原理",
         "description": "从初稿结构切入，明确金字塔原理的四项安排原则与本课整体任务。"},
        {"time": 246, "type": "PPT", "thumbnail": "assets/figma/recording-img1.svg",
         "summary": "记忆实验：散乱材料的归类与逻辑",
         "description": "以购物清单式记忆实验引出归类分组与逻辑递进原则。"},
        {"time": 985, "type": "PPT", "thumbnail": "assets/figma/recording-img2.svg",
         "summary": "范文剖析：郭建顺论文的金字塔结构",
         "description": "以真实论文为范文，逐板块剖析问题、观点、理由与证据层级。"},
        {"time": 1046, "type": "PPT", "thumbnail": "assets/figma/recording-img3.svg",
         "summary": "情境案例：开电池厂与工业体系要素",
         "description": "以资助开厂假设情境，讲解工业体系的构成及其在生产生活中的循环。"},
        {"time": 2297, "type": "PPT", "thumbnail": "assets/figma/recording-img.svg",
         "summary": "文献综述辨析：AI 生成文本的缺陷",
         "description": "对比罗列式与分类评述式综述，辨析 AI 生成空泛综述的问题。"},
        {"time": 3148, "type": "PPT", "thumbnail": "assets/figma/recording-img1.svg",
         "summary": "摘要写法：优劣比较与要素取舍",
         "description": "比较两篇摘要，确立摘要、引言与结语的详略与功能边界。"},
        {"time": 4048, "type": "PPT", "thumbnail": "assets/figma/recording-img2.svg",
         "summary": "工业体系与国家工业化：比亚迪案例",
         "description": "从一五计划到比亚迪，理解工业体系的历史与现实与产业报国背景。"},
        {"time": 4447, "type": "PPT", "thumbnail": "assets/figma/recording-img3.svg",
         "summary": "竞聘演讲稿重构：要点取舍与论证",
         "description": "以竞聘稿修改任务，演练金字塔结构原则在真实稿件中的迁移应用。"},
    ],
    "ratings": [
        {"label": "非常满意", "value": "5"},
        {"label": "满意", "value": "4"},
        {"label": "一般", "value": "3"},
        {"label": "不满意", "value": "2"},
        {"label": "非常不满意", "value": "1"},
    ],
    "questions": [
        {"section": "教学目标", "text": "教师是否明确了金字塔原理与初稿六大板块的学习要求？"},
        {"section": "教学方法", "text": "范文剖析与情境案例是否有助于理解工业体系与写作结构？"},
        {"section": "课堂互动", "text": "是否增加了学生表达观点与互评修改建议的机会？"},
        {"section": "教学素养", "text": "课程是否引导学生辨析 AI 文本缺陷并严谨对待文献综述？"},
    ],
    "transcript": raw_transcript,
}
rec_body = json.dumps(recording, ensure_ascii=False, indent=2)
open(os.path.join(DST, "recording-data.js"), "w").write(
    "// 写作与沟通：工业革命 课程真实数据（转写来自 seewo-asr.json，%d 条）\n"
    "import {applyAsrCorrections} from '../verified-asr.js?v=optimized1';\n"
    "import {optimizedAsr} from './asr-optimized.js';\n"
    "export const recordingData = %s;\n\n"
    "applyAsrCorrections(recordingData.transcript, optimizedAsr);\n\n"
    "export function recordingScore(a){return Math.round(a.reduce((s,v)=>s+(Number.isFinite(v)?v:0),0)/recordingData.questions.length*10)/10;}\n"
    "export function transcriptIndex(t){return Math.max(0,recordingData.transcript.findLastIndex(r=>r.time<=t));}\n"
    "export function recordingTime(s){return `${String(Math.floor(s/60)).padStart(2,\"0\")}:${String(Math.floor(s%%60)).padStart(2,\"0\")}`;}\n"
    % (len(transcript), rec_body)
)

print("Phase 1 完成：")
for f in ["course-data.js", "merged-report-data.js", "merged-report-data.json",
          "course-analysis-results.json", "raw-indicator-merge.js", "body-language-data.js",
          "posture-data.js", "recording-signals.js", "recording-data-extra.js", "recording-data.js"]:
    p = os.path.join(DST, f)
    print(f"  {f}: {os.path.getsize(p)} bytes")
print("transcript 条数:", len(transcript))
print("首条:", transcript[0])
print("末条:", transcript[-1])