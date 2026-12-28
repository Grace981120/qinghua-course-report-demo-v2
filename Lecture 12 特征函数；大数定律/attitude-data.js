// Lecture 12 特征函数；大数定律 课程真实数据
export const attitudeData = {
  "description": "着装规范、课堂语言健康，教师按时到课与离开；本课堂识别到看手机 1 次，未识别到学生区域巡堂与课堂管理事件。",
  "score": 80.0,
  "duration": 9431,
  "summary": "教师按时上课、准时下课，着装规范，课堂无敏感词；识别到看手机 1 次；肢体语言活跃动作占比 36.5%，本课堂未识别到学生区域巡堂与课堂管理事件。",
  "sensitiveTerms": [],
  "basics": [
    {
      "label": "教师到课",
      "value": "按时上课",
      "status": "正常",
      "time": "16:03",
      "detail": "2026-12-17 16:03 进入课堂，按时上课。"
    },
    {
      "label": "教师离开",
      "value": "准时下课",
      "status": "正常",
      "time": "18:40",
      "detail": "2026-12-18 11:13 离开课堂，准时下课。"
    },
    {
      "label": "代课情况",
      "value": "未识别",
      "status": "未识别",
      "time": "全课节",
      "detail": "本课堂未识别到代课核验结果，不作代课事实判断。"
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
      "label": "看手机",
      "value": "1",
      "unit": "次",
      "status": "注意",
      "time": "48:21–48:35",
      "events": [["48:21", "本课堂识别到看手机行为，发生于 48:21–48:35。"]],
      "detail": "识别到看手机 1 次（48:21–48:35）。"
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
      "value": "丰富",
      "status": "丰富",
      "time": "全课节",
      "detail": "教师手部动作丰富的时长占比36.5%。"
    },
    {
      "label": "巡堂轨迹",
      "value": "0",
      "unit": "次",
      "status": "未识别",
      "time": "全课节",
      "detail": "学生区域巡堂 0 次、0 分钟。"
    }
  ],
  "sections": [
    {
      "id": "attendance",
      "name": "教师考勤",
      "observation": "本节课开课时间16:03，教师进入教室时间16:03，准时上课；计划下课时间18:40，教师离开教室时间18:40，准时下课。",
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
      "observation": "教师移动（走动）时长合计 120分12秒，占全课 76%；站立时长0秒，就坐时长0秒。",
      "status": "未识别"
    },
    {
      "id": "bodylanguage",
      "name": "肢体语言",
      "observation": "教师手部动作丰富的时长占比36.5%。",
      "status": "丰富"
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
      "observation": "本课堂未识别到对应的课堂管理事件；考勤、纪律管理、提醒看黑板 / 屏幕、提醒看书本 / 教材、提醒做笔记均为 0 次。",
      "status": "未识别"
    },
    {
      "id": "abnormal",
      "name": "教师异常行为",
      "observation": "课堂中出现看手机1次，接打电话0次，吸烟0次。",
      "status": "注意"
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
      "seconds": 7212,
      "segments": [
        [
          0,
          351
        ],
        [
          380,
          443
        ],
        [
          443,
          478
        ],
        [
          489,
          532
        ],
        [
          534,
          606
        ],
        [
          607,
          619
        ],
        [
          619,
          1121
        ],
        [
          1121,
          1192
        ],
        [
          1192,
          1294
        ],
        [
          1300,
          1414
        ],
        [
          1414,
          1441
        ],
        [
          1445,
          1548
        ],
        [
          1548,
          1668
        ],
        [
          1681,
          1844
        ],
        [
          1844,
          1910
        ],
        [
          1911,
          1944
        ],
        [
          1944,
          1967
        ],
        [
          1967,
          1989
        ],
        [
          1990,
          2016
        ],
        [
          2016,
          2138
        ],
        [
          2138,
          2159
        ],
        [
          2159,
          2183
        ],
        [
          2184,
          2250
        ],
        [
          2250,
          2406
        ],
        [
          2418,
          2567
        ],
        [
          2568,
          2587
        ],
        [
          2602,
          2727
        ],
        [
          2730,
          2755
        ],
        [
          2768,
          2926
        ],
        [
          2978,
          3050
        ],
        [
          3051,
          3110
        ],
        [
          3110,
          3134
        ],
        [
          3138,
          3217
        ],
        [
          3217,
          3281
        ],
        [
          3281,
          3331
        ],
        [
          3331,
          3414
        ],
        [
          3433,
          3451
        ],
        [
          3454,
          3484
        ],
        [
          3484,
          3664
        ],
        [
          3667,
          3678
        ],
        [
          3679,
          3899
        ],
        [
          3899,
          3962
        ],
        [
          3962,
          3986
        ],
        [
          4024,
          4123
        ],
        [
          4123,
          4331
        ],
        [
          4332,
          4363
        ],
        [
          4364,
          4576
        ],
        [
          4576,
          4656
        ],
        [
          4656,
          4684
        ],
        [
          4772,
          4831
        ],
        [
          4831,
          4862
        ],
        [
          4863,
          4882
        ],
        [
          4940,
          5026
        ],
        [
          5026,
          5039
        ],
        [
          5054,
          5160
        ],
        [
          5218,
          5533
        ],
        [
          5626,
          5763
        ],
        [
          5774,
          5959
        ],
        [
          5959,
          6000
        ],
        [
          6002,
          6052
        ],
        [
          6062,
          6205
        ],
        [
          6206,
          6345
        ],
        [
          6358,
          6460
        ],
        [
          6499,
          6563
        ],
        [
          8148,
          8167
        ],
        [
          8169,
          8215
        ],
        [
          8215,
          8333
        ],
        [
          8333,
          8346
        ],
        [
          8346,
          8361
        ],
        [
          8362,
          9425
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
      "detail": "讲台区域占比 100%，本课堂未识别到学生区域巡堂。"
    },
    {
      "label": "学生区域",
      "percent": 0,
      "time": "全课节",
      "detail": "学生区域巡堂 0 次、0 分钟。"
    }
  ]
};

export function formatTime(seconds) {
  const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
export function formatDuration(seconds) { return `${Math.floor(seconds/60)}分${String(seconds%60).padStart(2,'0')}秒`; }

import {rawIndicatorMerge} from './raw-indicator-merge.js?v=source-replace-20261224d'; // 内部数据登记，不直接渲染
const rawAttitudeNames=['教师着装','敏感词','肢体语言','巡堂轨迹','课堂管理','教师异常行为'];
for (const name of rawAttitudeNames) {
  const section=attitudeData.sections.find(item=>item.name===name), detail=rawIndicatorMerge[name];
  if (!section || !detail) continue;
  const score=detail.weightedScore;
  const points=detail.sources.flatMap(source=>source.observationPoints||[]).filter(point=>point.value!==undefined).map(point=>`${point.name}：${point.value}`).join('；');
  section.observation=score===null?`本课堂未识别到可用的${name}评分数据。`:`本课堂${name}得分 ${score.toFixed(1)} 分。${points}`;
  section.status=score===null?'未识别':section.status;
  section.summary=section.observation;
}
attitudeData.patrol=[
  {label:'讲台区域',percent:100,time:'全课节',detail:'讲台区域占比 100%，本课堂未识别到学生区域巡堂。'},
  {label:'学生区域',percent:0,time:'全课节',detail:'学生区域巡堂 0 次、0 分钟。'}
];
const attitudeRuleSections = {
  '教师着装': '教师穿着得体且规范。',
  '敏感词': '课堂语言健康，无敏感词。',
  '肢体语言': '教师手部动作丰富的时长占比36.5%。',
  '巡堂轨迹': '巡堂次数0次，时长0分钟，学生区介入稍显不足，对学生状态的覆盖仍有提升空间。',
  '课堂管理': '本课堂未识别到对应的课堂管理事件；考勤、纪律管理、提醒看黑板 / 屏幕、提醒看书本 / 教材、提醒做笔记均为 0 次。',
  '教师异常行为': '课堂中出现看手机1次，接打电话0次，吸烟0次。'
};
for (const section of attitudeData.sections) {
  if (attitudeRuleSections[section.name]) {
    section.observation = attitudeRuleSections[section.name];
    section.status = section.name==='巡堂轨迹' ? '可提升' : (section.name==='教师异常行为' ? '注意' : (section.name==='肢体语言' ? '丰富' : '正常'));
    section.summary = section.observation;
  }
}
const attendanceSection = attitudeData.sections.find(section=>section.name==='教师考勤');
if (attendanceSection) attendanceSection.observation='本节课开课时间16:03，教师进入教室时间16:03，准时上课；计划下课时间18:40，教师离开教室时间18:40，准时下课。';
attitudeData.managementCounts=[0,0,0,0,0];
