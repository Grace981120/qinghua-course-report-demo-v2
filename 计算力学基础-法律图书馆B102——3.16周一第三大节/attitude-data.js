// 计算力学基础（3.16 课堂）教学态度真实数据（按时考勤、着装规范；1 次看手机行为；学生区域巡堂 0%）
export const attitudeData =
{
  "description": "按时上课、准时下课，着装规范；识别到 1 次看手机行为，肢体语言较为单一，学生区域巡堂占比 0%。",
// 维度分口径（Grace 裁定 2026-12-25）：score 为 rubric 观测点聚合值 59/80×100=73.75→73.8，不再用平台维度分 71.3；平台原值留存 merged-report-data.js。
  "score": 73.8,
  "duration": 6001,
  "summary": "教师按时上课、准时下课，教师穿着得体且规范，课堂语言规范；1 次看手机行为，肢体语言活跃动作占比 6.1% 较为单一，教师全程位于讲台区域、学生区域巡堂占比 0%，未识别到课堂管理事件。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "00:00",
      "detail": "2026-12-21 17:24 进入教室，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "准时下课",
      "status": "正常",
      "time": "100:01",
      "detail": "2026-12-21 19:04 离开教室，准时下课。"
    },
    {
      "label": "代课情况",
      "value": "无法评估",
      "status": "无法评估",
      "time": "全课节",
      "detail": "本课堂未识别到代课核验数据，不展示代课情况指标卡。"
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
      "detail": "课堂语言规范，未识别到相关用语。"
    },
    {
      "label": "教师异常行为",
      "value": "1",
      "unit": "次",
      "status": "需关注",
      "time": "全课节",
      "detail": "本课堂识别到 1 次看手机行为（87:49）。",
      "events": [
        [
          "87:49",
          "教师看手机"
        ]
      ]
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "本节课开课时间17:24，教师进入教室时间17:24，准时上课；计划下课时间19:04，教师离开教室时间19:04，准时下课。",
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
      "observation": "本节课识别到“教师移动”20 段，合计 76 分 03 秒（占全课 76%）；未区分站立与就坐，不评估站立与就坐占比",
      "status": "无法评估"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "活跃动作时长占比 6.1%，教师授课时手部动作较少，建议在讲解与提问环节适当增加手势与肢体表达，增强课堂互动与生动性",
      "status": "单一"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "巡堂点共 4562 个，均位于讲台区域；学生区域巡堂占比 0%，建议在学生练习与讨论环节增加巡堂与介入",
      "status": "可提升"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "未识别到课堂管理事件；建议增加考勤提醒与纪律管理介入",
      "status": "可提升"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "课堂中出现看手机1次，接打电话0次，吸烟0次。",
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
      "seconds": 4563,
      "segments": [
        [
          531,
          610
        ],
        [
          611,
          1323
        ],
        [
          1323,
          1349
        ],
        [
          1350,
          1677
        ],
        [
          1679,
          1821
        ],
        [
          1821,
          1968
        ],
        [
          1983,
          2015
        ],
        [
          2033,
          3280
        ],
        [
          3617,
          3677
        ],
        [
          3905,
          3918
        ],
        [
          3976,
          4008
        ],
        [
          4009,
          4039
        ],
        [
          4061,
          4098
        ],
        [
          4117,
          4187
        ],
        [
          4289,
          4618
        ],
        [
          4650,
          4954
        ],
        [
          4965,
          5044
        ],
        [
          5092,
          5751
        ],
        [
          5752,
          5781
        ],
        [
          5789,
          5998
        ]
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
      "percent": 100,
      "time": "全课节",
      "detail": "教师全程位于讲台区域。"
    },
    {
      "label": "学生区域",
      "percent": 0,
      "time": "全课节",
      "detail": "学生区域巡堂 0 次，学生区介入稍显不足，建议增加巡堂。"
    }
  ]
};

// 2026-12-25 用户裁定（修正版）：时间戳 mm:ss 含秒；考勤物理时钟为特例，不走本函数
export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }
