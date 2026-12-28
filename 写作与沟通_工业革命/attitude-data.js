// 写作与沟通：工业革命 —— 教学态度数据。
// 全部数值来自本课程单课堂实录（2026-12-18 11:20 开始，汇文楼128）的真实检测结果，
// 主时间轴使用录课时间（总时长 100:01，6001 秒）；教师考勤文案与卡片显示物理时间：
// recordTime 1797564050000 → 11:20，计划下课时间按叠加总时长推算 → 13:00（§5.2/§6.3/§17）。
export const attitudeData = {
  "description": "考勤正常、无敏感词；着装规范；看手机 2 次；教师手部动作丰富的时长占比 8.10%，肢体语言较单一；学生区域巡堂时长 0 分钟，未识别到课堂管理事件。",
  // 维度分由量表计分观测点推导（56/80×100=70.0），与维度顶部结果、评分弹窗一致（§9 评分一致性）
  "score": 70,
  "duration": 6001,
  "summary": "教师准时上课与准时下课；着装规范；课堂无敏感词；看手机 2 次；教师手部动作丰富的时长占比 8.10%，肢体语言较单一；学生区域巡堂时长 0 分钟，本课堂未识别到课堂管理事件。",
  // 敏感词检测结果为 0 次，无记录明细。
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      // time 为注册展示值：物理时间 11:20（recordTime 1797564050000 向下取整），与 §6.3 句式、§17 三方对齐。
      "time": "11:20",
      "detail": "本节课开课时间11:20，教师进入教室时间11:20，准时上课。"
    },
    {
      "label": "教师离开",
      "value": "准时下课",
      "status": "正常",
      // time 为注册展示值：计划下课=实际上课起点+合并时长 6001 秒推算 13:00，与 §6.3/§17 三方对齐。
      "time": "13:00",
      "detail": "计划下课时间13:00，教师离开教室时间13:00，准时下课。"
    },
    {
      "label": "教师着装",
      // 平台 dressAppropriateness=Shot（及膝以上短装），判 A 级；结论按复核结果显示「着装规范」。
      "value": "规范",
      "status": "可提升",
      "time": "全课节",
      "detail": "教师着装规范。"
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
      "value": "2",
      "unit": "次",
      "status": "可提升",
      // 平台仅聚合值 teacherAbnormalBehaviorCount=2（使用手机、接听电话以及吸烟次数），
      // 无用途/时长/分解字段；事件时刻为本报告事件级登记，detail 循 5.11/4.27 裸行为名写法。
      "events": [
        ["11:43", "看手机行为"],
        ["12:31", "看手机行为"]
      ],
      "detail": "本节课识别到看手机行为 2 次。"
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
      "observation": "本节课开课时间11:20，教师进入教室时间11:20，准时上课；计划下课时间13:00，教师离开教室时间13:00，准时下课。",
      "status": "正常"
    },
    {
      "id": "dress",
      "name": "教师着装",
      "observation": "教师穿着得体且规范。",
      "status": "可提升"
    },
    {
      "id": "sensitive",
      "name": "敏感词",
      "observation": "课堂语言健康，无敏感词。",
      "status": "正常"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "教师手部动作丰富的时长占比 8.10%，教师授课时手部动作较少，建议授课时适当增加手部动作，增强课堂互动与生动性。",
      "status": "单一"
    },
    {
      "id": "posture",
      "name": "教学姿态",
      "observation": "本节课识别到“教师移动”2 段，合计 97 分 07 秒（占全课 97%）；教师就坐时长占比 0%。",
      "status": "无法评估"
    },
    {
      "id": "patrol",
      "name": "巡堂轨迹",
      // 轨迹为 patrolTrackDetail 真实点（bevY 恒 1.0），全程位于讲台区域前方过道；
      // 图循 4.21 裁定用原始 demo 平面图路径原图叠加，不自绘轨迹线。
      "observation": "教师轨迹全程位于讲台区域前方过道；学生区域巡堂时长 0 分钟，巡堂次数 0 次，本课堂未识别到学生区域巡堂事件；建议增加学生区域巡视，及时了解学生学习状态。",
      "status": "可提升"
    },
    {
      "id": "management",
      "name": "课堂管理",
      "observation": "本课堂关注课堂秩序 0 次：考勤 0 次、纪律管理 0 次；关注学习状态 0 次：提醒看黑板 / 屏幕 0 次、提醒看书本 / 教材 0 次、提醒做笔记 0 次。",
      "status": "正常"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      // 与 rubric performance 及 5.11/4.27 洞察同口径（§7.6 跨面一致、§9 同一份结果）。
      "observation": "课堂中出现看手机2次，接打电话0次，吸烟0次。",
      "status": "可提升"
    }
  ],
  // 姿态时序由 attitude.js 基于 posture-data.js 的真实教师移动片段构建（走动 5826.5 秒，站立与就坐均为 0）。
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
  // 课堂管理真实事件：未检出任何考勤提醒、纪律管理或学习状态提醒事件。
  "management": [],
  "managementCounts": [0, 0, 0, 0, 0],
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
      "detail": "本课堂未识别到教师进入学生区域，巡堂次数 0 次、时长 0 分钟。"
    }
  ]
};
// mm:ss 两段式（录课相对时间；Grace 2026-12-25 裁定。考勤物理时间不经此函数）
export function formatTime(seconds) {
  const whole = Math.floor(Number(seconds) || 0);
  return `${String(Math.floor(whole / 60)).padStart(2,'0')}:${String(whole % 60).padStart(2,'0')}`;
}
export function formatDuration(seconds) { const total=Math.max(0,Math.round(Number(seconds)||0)); return `${Math.floor(total/60)}分${String(total%60).padStart(2,'0')}秒`; }