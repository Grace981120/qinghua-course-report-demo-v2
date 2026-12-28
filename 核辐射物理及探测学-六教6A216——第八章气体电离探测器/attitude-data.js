// 核辐射物理及探测学-六教6A216——第八章气体电离探测器 课程真实数据（单视频报告）
export const attitudeData =
{
  "description": "着装规范、课堂语言健康、无迟到早退，学生区域巡堂覆盖较全面。",
  "score": 80.0,
  "duration": 6001,
  "summary": "教师按时上课、准时下课，着装规范，课堂无敏感词与异常行为；教师手部动作丰富的时长占比 13.14%，肢体表达较为单一；学生区域巡堂 174 次、时长 95 分钟（占全课 94.5%），学生区覆盖较全面；本课堂未识别到课堂秩序管理事件。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "2026-12-22 16:31 进入课堂，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "准时下课",
      "status": "正常",
      "time": "100:01",
      "detail": "2026-12-22 18:11 离开课堂，准时下课。"
    },
    {
      "label": "代课情况",
      "value": "无法评估",
      "status": "待核查",
      "time": "全课节",
      "detail": "本课堂未识别到代课核验数据。"
    },
    {
      "label": "教师着装",
      "value": "规范",
      "status": "正常",
      "time": "全课节",
      "detail": "教师着装整洁、仪态得体，本课堂未记录着装异常。"
    },
    {
      "label": "敏感词",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "课堂语言健康，无敏感词。"
    },
    {
      "label": "看手机",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "events": [],
      "detail": "未记录看手机行为。"
    },
    {
      "label": "接打电话",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "events": [],
      "detail": "未记录接打电话行为。"
    },
    {
      "label": "吸烟",
      "value": "无",
      "status": "正常",
      "time": "全课节",
      "detail": "未记录吸烟行为。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "本节课开课时间16:31，教师进入教室时间16:31，准时上课；计划下课时间18:11，教师离开教室时间18:11，准时下课。",
      "status": "正常"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "observation": "教师穿着得体且规范。",
      "status": "正常"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "observation": "课堂语言健康，无敏感词。",
      "status": "正常"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "observation": "“教师移动”共 55 段，合计 99 分钟，占全课 99%，教师课堂投入度较高；站立和就坐时长均为0。",
      "status": "无法评估"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "教师手部动作丰富的时长占比 13.14%，授课中手部动作较少，建议在讲解与推导环节适当增加手势与肢体表达，增强课堂互动与生动性。",
      "status": "单一"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "学生区域巡堂 174 次、时长 95 分钟（占全课 94.5%），讲台区域时长约 5 分钟，学生区覆盖较全面。",
      "status": "正常"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "本节课未识别到课堂秩序管理事件。",
      "status": "无法评估"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "课堂行为正常。",
      "status": "正常"
    }
  ],
  "posture": [
    {
      "name": "站立",
      "label": "站立（含走动）",
      "color": "#1d70f2",
      "seconds": 0,
      "segments": []
    },
    {
      "name": "走动",
      "label": "走动",
      "color": "#00cc7e",
      "seconds": 5939,
      "segments": []
    },
    {
      "name": "就坐",
      "label": "就坐",
      "color": "#e545d2",
      "seconds": 0,
      "segments": []
    }
  ],
  "managementTypes": [
    {
      "name": "考勤",
      "color": "#1d70f2"
    },
    {
      "name": "纪律管理",
      "color": "#8b6cf4"
    },
    {
      "name": "提醒看黑板 / 屏幕",
      "color": "#00cc7e"
    },
    {
      "name": "提醒看书本 / 教材",
      "color": "#e545d2"
    },
    {
      "name": "提醒做笔记",
      "color": "#ff7626"
    }
  ],
  "management": [],
  "managementCounts": [
    0,
    0,
    0,
    0,
    0
  ],
  "patrol": [
    {
      "label": "讲台区域",
      "percent": 5.5,
      "minutes": 5,
      "time": "讲解与板书",
      "detail": "教师在讲台区域进行公式推导与板书讲解，时长约 5 分钟。"
    },
    {
      "label": "学生区域",
      "percent": 94.5,
      "minutes": 95,
      "time": "巡视与指导",
      "detail": "教师沿过道进入学生区域巡视 174 次、时长 95 分钟，学生区覆盖较全面。"
    }
  ]
};

// 2026-12-25 Grace 裁定：时间戳口径为 mm:ss（规则文件「hh:mm」表述让位于本裁定）；教师考勤为特例，显示物理时间。
export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.round(seconds/60)}分钟`; }