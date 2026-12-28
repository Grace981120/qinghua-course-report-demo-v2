// 数字电子技术基础-五教5102——4.29周三第三大节 课程真实数据（教学态度，单视频口径）
export const attitudeData = {
  "description": "教师按时上课、准时下课，着装规范，课堂无敏感词与异常行为；肢体语言活跃动作占比偏低，学生区域巡堂充足。",
  "score": 80.0,
  "duration": 6000,
  "summary": "教师按时上课、准时下课；着装规范，课堂无敏感词与异常行为。肢体语言活跃动作占比 11.39%，手部动作较少；学生区域巡堂累计 64 分 19 秒（占比 64.3%），巡堂充足。",
  "sensitiveTerms": [],
  // 规则 §7.4/§15.1：本课堂无人脸库与教师识别数据，不显示代课情况卡片；
  // 规则 §7.6：教师异常行为按固定名称拆分为看手机、接打电话、吸烟三个观测点，未命中显示0次；
  // 规则 §5.2/§17：考勤 time 为物理时间 hh:mm（09:37 开课、11:17 计划下课）。
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "09:37",
      "detail": "教师进入教室时间09:37，准时上课。"
    },
    {
      "label": "教师离开",
      "value": "准时下课",
      "status": "正常",
      "time": "11:17",
      "detail": "教师离开教室时间11:17，准时下课。"
    },
    {
      "label": "教师着装",
      "value": "规范",
      "status": "正常",
      "time": "全课节",
      "detail": "教师着装规范、得体。"
    },
    {
      "label": "敏感词",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "events": [],
      "detail": "课堂语言健康，无敏感词。"
    },
    {
      "label": "看手机",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "events": [],
      "detail": "未记录看手机行为。"
    },
    {
      "label": "接打电话",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "events": [],
      "detail": "未记录接打电话行为。"
    },
    {
      "label": "吸烟",
      "value": "0",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "events": [],
      "detail": "未记录吸烟行为。"
    },
    {
      "label": "肢体语言",
      "value": "单一",
      "status": "正常",
      "time": "全课节",
      "detail": "活跃动作时长占比 11.39%，教师授课时手部动作较少，建议适当增加以增强课堂表现力。"
    },
    {
      "label": "巡堂轨迹",
      "value": "64",
      "unit": "分钟",
      "status": "正常",
      "time": "全课节",
      "detail": "学生区域巡堂累计 64 分 19 秒，占比 64.3%，巡堂充足。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "status": "正常",
      "observation": "本节课开课时间09:37，教师进入教室时间09:37，准时上课；计划下课时间11:17，教师离开教室时间11:17，准时下课"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "status": "正常",
      "observation": "教师穿着得体且规范。"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "status": "正常",
      "observation": "课堂语言健康，无敏感词。"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "status": "正常",
      "observation": "检出教师移动 41 段合计 71 分 43 秒，占全课 72%；站立与就坐均为 0 秒"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "status": "单一",
      "observation": "活跃动作时长占比 11.39%"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "status": "正常",
      "observation": "学生区域巡堂累计 64 分 19 秒，占比 64.3%，巡堂充足"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "status": "无法评估",
      "observation": "本节课未识别到考勤、纪律管理、提醒看黑板 / 屏幕、提醒看书本 / 教材、提醒做笔记等课堂管理事件"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "status": "正常",
      "observation": "课堂行为正常。"
    }
  ],
  "posture": [
    {
      "name": "站立",
      "label": "站立",
      "color": "#1d70f2",
      "seconds": 468,
      "segments": [
        [
          234,
          340
        ],
        [
          398,
          712
        ],
        [
          836,
          858
        ],
        [
          3538,
          3540
        ],
        [
          4421,
          4445
        ]
      ]
    },
    {
      "name": "走动",
      "label": "走动",
      "color": "#00cc7e",
      "seconds": 3835,
      "segments": [
        [
          0,
          233
        ],
        [
          341,
          398
        ],
        [
          713,
          734
        ],
        [
          747,
          836
        ],
        [
          1078,
          1119
        ],
        [
          1249,
          1636
        ],
        [
          1657,
          1713
        ],
        [
          1714,
          1861
        ],
        [
          1874,
          1945
        ],
        [
          1996,
          2009
        ],
        [
          2125,
          2159
        ],
        [
          2224,
          2254
        ],
        [
          2257,
          2290
        ],
        [
          2327,
          2344
        ],
        [
          2414,
          2429
        ],
        [
          2459,
          2805
        ],
        [
          2806,
          2820
        ],
        [
          2821,
          2846
        ],
        [
          2871,
          3002
        ],
        [
          3116,
          3162
        ],
        [
          3285,
          3538
        ],
        [
          3551,
          3604
        ],
        [
          3619,
          3770
        ],
        [
          3944,
          4028
        ],
        [
          4047,
          4081
        ],
        [
          4121,
          4168
        ],
        [
          4251,
          4275
        ],
        [
          4302,
          4421
        ],
        [
          4470,
          4514
        ],
        [
          4598,
          4744
        ],
        [
          4760,
          4852
        ],
        [
          4872,
          5199
        ],
        [
          5218,
          5234
        ],
        [
          5283,
          5316
        ],
        [
          5362,
          5650
        ],
        [
          5673,
          5991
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
  // 规则 §7.6：课堂管理观测点名称锁定为考勤、纪律管理、提醒看黑板 / 屏幕、提醒看书本 / 教材、提醒做笔记；
  // 本课堂未命中任何课堂管理事件，managementCounts 全为 0，页面保留固定名称显示 0 次。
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
      "percent": 35.7,
      "time": "35分41秒",
      "detail": "教师在讲台区域停留约 35 分 41 秒。"
    },
    {
      "label": "学生区域",
      "percent": 64.3,
      "time": "64分19秒",
      "detail": "学生区域巡堂 149 次、时长 64 分 19 秒，占比 64.3%。"
    }
  ]
};

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }
