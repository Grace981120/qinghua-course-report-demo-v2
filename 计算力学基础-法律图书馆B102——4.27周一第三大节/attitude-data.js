// 计算力学基础（4.27 课堂）教学态度真实数据（干净单层，全部来自希沃原始报告与课堂语音转写）
export const attitudeData =
{
  "description": "按时上课、准时下课，着装得体且规范，无敏感词；识别到看手机行为 3 次，肢体语言较为单一，学生区域巡堂占比 0%。",
  // 维度分口径（Grace 裁定 2026-12-25，循数电133000 3fa2e52）：score 为 rubric 观测点聚合值 63/80×100=78.75→78.8，不再用平台维度分 76.3；平台原值留存 merged-report-data.js。
  "score": 78.8,
  "duration": 6001,
  "summary": "教师按时上课、准时下课，着装得体且规范，课堂无敏感词；识别到看手机行为 3 次，肢体语言较为单一，教师全程位于讲台区域、未识别到学生区域巡堂，课堂纪律管理 1 次。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "2026-12-22 12:05 进入教室，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "准时下课",
      "status": "正常",
      "time": "100:01",
      "detail": "2026-12-22 13:45 离开教室，准时下课。"
    },
    {
      "label": "代课情况",
      "value": "无法评估",
      "status": "无法评估",
      "time": "全课节",
      "detail": "本课堂未识别到代课核验数据。"
    },
    {
      "label": "教师着装",
      "value": "规范",
      "status": "正常",
      "time": "全课节",
      "detail": "教师穿着得体且规范。"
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
      "label": "看手机行为",
      "value": "3",
      "unit": "次",
      "status": "需关注",
      "time": "全课节",
      "detail": "本节课识别到看手机行为 3 次。",
      "events": [
        ["08:59", "看手机"],
        ["28:00", "看手机"],
        ["34:30", "看手机"]
      ]
    },
    {
      "label": "接打电话",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "未记录接打电话行为。",
      "events": []
    },
    {
      "label": "吸烟",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "未记录吸烟行为。",
      "events": []
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "本节课开课时间12:05，教师进入教室时间12:05，准时上课；计划下课时间13:45，教师离开教室时间13:45，准时下课。",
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
      "observation": "本节课识别到“教师移动”20 段，合计 93 分 02 秒（占全课 93%）；就坐时长占比 0%。",
      "status": "无法评估"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "教师手部动作丰富的时长占比7.78%，授课时手部动作较少，建议在讲解与提问环节适当增加手势与肢体表达，增强课堂互动与生动性",
      "status": "单一"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "学生区域巡堂次数 0 次、时长 0 分钟，学生区介入稍显不足，对学生状态的覆盖仍有提升空间。",
      "status": "可提升"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "关注课堂秩序 1 次：教师以投稿当点名，提醒学生注意节奏与自律；关注学习状态 0 次。",
      "status": "正常"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "课堂中出现看手机3次，接打电话0次，吸烟0次。",
      "status": "需关注"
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
      "seconds": 5582,
      "segments": [
        [0, 774], [790, 833], [838, 886], [897, 973], [1018, 1407],
        [1509, 1653], [1670, 1743], [1765, 1839], [1839, 1895], [1895, 2018],
        [2034, 2874], [2905, 3312], [3321, 3336], [3357, 3374], [3375, 3402],
        [3437, 3657], [3682, 3702], [3742, 5149], [5153, 5594], [5613, 6001]
      ]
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
      "color": "#1D70F2"
    },
    {
      "name": "纪律管理",
      "color": "#FF7626"
    },
    {
      "name": "提醒看黑板 / 屏幕",
      "color": "#E545D2"
    },
    {
      "name": "提醒看书本 / 教材",
      "color": "#00CC7E"
    },
    {
      "name": "提醒做笔记",
      "color": "#19ABEA"
    }
  ],
  "management": [
    {
      "type": 1,
      "time": 322,
      "text": "以投稿当今天的点名，提醒学生注意节奏与自律安排"
    }
  ],
  "managementCounts": [
    0,
    1,
    0,
    0,
    0
  ],
  "patrol": [
    {
      "label": "讲台区域",
      "percent": 100,
      "time": "全课节",
      "detail": "教师全程位于讲台区域。"
    },
    {
      "label": "学生区域",
      "percent": 0,
      "time": "全课节",
      "detail": "未检测到教师进入学生区域，巡堂次数 0 次、时长 0 分钟。"
    }
  ]
};

export function formatTime(seconds) {
  const whole = Math.floor(Number(seconds) || 0);
  const m = Math.floor(whole / 60), s = whole % 60;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }