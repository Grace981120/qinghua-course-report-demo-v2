// 核辐射物理及探测学-六教6A216——第三章原子核的衰变 课程真实数据（教学态度维度，取自希沃原始报告）
export const attitudeData = {
  "description": "教师准时上课、准时下课，着装规范，课堂语言健康，无敏感词与异常行为；活跃动作时长占比为 15.15%，巡堂覆盖主要学生区域。",
  "score": 77.5,
  "duration": 6000,
  "summary": "教师准时上课、准时下课，着装规范，课堂无敏感词与异常行为；肢体语言活跃动作占比 15.15%；巡堂 333 次、学生区域时长 79分38秒，覆盖良好。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "准时上课",
      "status": "正常",
      "time": "17:38",
      "detail": "本节课于 2026-12-18 17:38 进入课堂，准时上课。"
    },
    {
      "label": "教师离开",
      "value": "准时下课",
      "status": "正常",
      "time": "19:18",
      "detail": "本节课于 2026-12-18 19:18 离开课堂，准时下课。"
    },
    {
      "label": "代课情况",
      "value": "无法评估",
      "status": "待核查",
      "time": "全课节",
      "detail": "本课堂未识别到代课核验数据，不展示代课情况指标卡。"
    },
    {
      "label": "教师着装",
      "value": "规范",
      "status": "正常",
      "time": "全课节",
      "detail": "教师着装规范。"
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
    },
    {
      "label": "肢体语言",
      "value": "15.15%",
      "status": "可提升",
      "time": "全课节",
      "detail": "教师活跃动作时长占比为 15.15%。"
    },
    {
      "label": "巡堂轨迹",
      "value": "333",
      "unit": "次",
      "status": "正常",
      "time": "全课节",
      "detail": "学生区域巡堂 333 次、79分38秒（占全课 79.6%），讲台区域 20分22秒（占全课 20.4%），巡堂覆盖良好。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "status": "正常",
      "observation": "本节课开课时间17:38，教师进入教室时间17:38，准时上课；计划下课时间19:18，教师离开教室时间19:18，准时下课。",
      "summary": "",
      "examples": []
    },
    {
      "id": "dress",
      "name": "教师着装",
      "status": "正常",
      "observation": "教师穿着得体且规范。",
      "summary": "教师着装规范。",
      "examples": []
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "status": "正常",
      "observation": "课堂语言健康，无敏感词。",
      "summary": "课堂语言健康。",
      "examples": []
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "status": "正常",
      "observation": "\"教师移动\"共 48 段，合计 97分53秒（占全课 97.9%）；就坐时间 0 秒，教师全程站立授课，课堂投入度较高。",
      "summary": "",
      "examples": []
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "status": "单一",
      "observation": "教师活跃动作时长占比为 15.15%。",
      "summary": "活跃动作占比 15.15%；该指标仅反映可识别的活跃动作。",
      "examples": []
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "status": "正常",
      "observation": "巡堂 333 次，学生区域时长 79分38秒（占全课 79.6%），讲台区域 20分22秒（占全课 20.4%）；教师高频深入学生区域，覆盖良好。",
      "summary": "巡堂 333 次、79分38秒，学生区域覆盖良好。",
      "examples": []
    },
    {
      "id": "management",
      "name": "课堂管理",
      "status": "可提升",
      "observation": "本节课未识别到课堂秩序管理事件。",
      "summary": "本节课未识别到课堂管理事件。",
      "examples": []
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "status": "正常",
      "observation": "课堂行为正常。",
      "summary": "本课堂未识别到使用手机、接听电话或吸烟的行为，课堂行为正常。",
      "examples": []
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
      "seconds": 5873,
      "segments": [
        [
          0,
          695
        ],
        [
          696,
          737
        ],
        [
          738,
          749
        ],
        [
          750,
          765
        ],
        [
          776,
          787
        ],
        [
          800,
          1444
        ],
        [
          1444,
          1495
        ],
        [
          1496,
          1535
        ],
        [
          1536,
          1742
        ],
        [
          1747,
          1772
        ],
        [
          1773,
          1799
        ],
        [
          1801,
          1905
        ],
        [
          1905,
          1946
        ],
        [
          1947,
          1980
        ],
        [
          2001,
          2052
        ],
        [
          2055,
          2068
        ],
        [
          2083,
          2140
        ],
        [
          2150,
          2222
        ],
        [
          2222,
          2812
        ],
        [
          2813,
          3131
        ],
        [
          3133,
          3276
        ],
        [
          3276,
          3322
        ],
        [
          3323,
          3506
        ],
        [
          3509,
          3536
        ],
        [
          3538,
          3556
        ],
        [
          3565,
          3658
        ],
        [
          3658,
          3694
        ],
        [
          3696,
          3867
        ],
        [
          3868,
          3908
        ],
        [
          3908,
          3947
        ],
        [
          3948,
          4248
        ],
        [
          4250,
          4483
        ],
        [
          4484,
          4799
        ],
        [
          4801,
          4878
        ],
        [
          4880,
          5210
        ],
        [
          5210,
          5226
        ],
        [
          5226,
          5242
        ],
        [
          5243,
          5366
        ],
        [
          5366,
          5403
        ],
        [
          5403,
          5414
        ],
        [
          5415,
          5448
        ],
        [
          5449,
          5502
        ],
        [
          5503,
          5588
        ],
        [
          5588,
          5646
        ],
        [
          5647,
          5675
        ],
        [
          5675,
          5698
        ],
        [
          5699,
          5965
        ],
        [
          5966,
          5996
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
      "percent": 20.4,
      "time": "20分22秒",
      "detail": "讲台区域时长 20分22秒（占全课 20.4%）。"
    },
    {
      "label": "学生区域",
      "percent": 79.6,
      "time": "79分38秒",
      "detail": "学生区域巡堂 333 次，时长 79分38秒（占全课 79.6%），教师高频深入学生座位区域。"
    }
  ]
};

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }
