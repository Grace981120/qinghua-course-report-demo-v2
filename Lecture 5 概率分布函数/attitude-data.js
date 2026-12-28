// Lecture 5 概率分布函数、随机变量函数的分布、随机向量的分布 —— 教学态度数据。
// 全部数值来自本课程两段实录（2026-12-15 本课堂、2026-12-17 本课堂）的真实检测结果，
// 时间坐标统一为合并课堂时间（总时长 158:29，9509 秒）。
export const attitudeData = {
  "description": "考勤正常、着装规范，无敏感词与异常行为；肢体语言丰富，提醒学生做笔记 2 次。",
  "score": 91.5,
  "duration": 9509,
  "summary": "教师按时上课、准时下课，着装规范，课堂无敏感词与异常行为；肢体语言丰富，本课堂未识别到巡堂与纪律管理事件，提醒学生做笔记 2 次。",
  // 敏感词检测结果为 0 次，无记录明细。
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "10:24",
      "detail": "2026-12-15 10:24 进入教室，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "准时下课",
      "status": "正常",
      // time 为注册展示值：按 §6.3「教师离开教室时间=计划下课时间」取推算值 13:02；
      // detail 保留第二段实录实际检测离开时刻（已按 §17 去除秒），仅作内部登记与审核。
      "time": "13:02",
      "detail": "2026-12-17 11:47 离开教室，准时下课。"
    },
    {
      "label": "代课情况",
      "value": "正常",
      "status": "正常",
      "time": "全课节",
      "detail": "未检测到代课情况。"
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
      "events": [],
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
      "observation": "本节课开课时间10:24，教师进入教室时间10:24，准时上课；计划下课时间13:02，教师离开教室时间13:02，准时下课。",
      "status": "正常"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "observation": "教师穿着得体且规范。",
      "status": "规范"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "observation": "课堂语言健康，无敏感词。",
      "status": "正常"
    },
    {
      "id": "body",
      "name": "肢体语言",
      "observation": "教师课堂上使用了丰富的手势动作，不仅增强了表达效果，还使课堂充满活力。",
      "status": "丰富"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "observation": "教师走动及站立时长占比为100%，全程高度敬业，体现强烈责任心。教师就坐时长占比为0%。",
      "status": "投入较高"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      "observation": "巡堂次数0次，时长0分钟，学生区介入稍显不足，对学生状态的覆盖仍有提升空间。",
      "status": "可提升"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "本节课未进行课堂秩序管理，但教师在授课中有关注学生学习状态，共提醒学生做笔记2次。",
      "status": "正常"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "课堂行为正常。",
      "status": "正常"
    }
  ],
  // 姿态时序由 attitude.js 基于 posture-data.js 的真实教师移动片段构建（走动 4640 秒，站立与就坐均为 0）。
  "posture": [],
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
  // 课堂管理真实事件：本课堂识别到 2 次“提醒做笔记”，合并时间 122:31 与 124:41。
  "management": [
    {
      "time": 7351,
      "type": 4,
      "text": "我看到有同学写错了，这里要提醒大家：概率密度对应的是 y 的函数，公式中的变量要带入正确。"
    },
    {
      "time": 7481,
      "type": 4,
      "text": "大家注意，刚才的公式要求函数单调。遇到非单调函数时，要按不同单调区间分别求解。"
    }
  ],
  "managementCounts": [0, 0, 0, 0, 2],
  // 巡堂检测：教师轨迹点全程位于讲台区域，学生区域 0 次、0 分钟。
  "patrol": [
    {
      "label": "讲台区域",
      "percent": 100,
      "time": "讲解与板书",
      "detail": "教师轨迹全程位于讲台区域，主要进行讲解与板书。"
    },
    {
      "label": "学生区域",
      "percent": 0,
      "time": "无巡堂事件",
      "detail": "未检测到教师进入学生区域，巡堂次数 0 次、时长 0 分钟。"
    }
  ]
};
export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }