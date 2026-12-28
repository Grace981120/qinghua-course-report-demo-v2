// 博弈论基础（英）-五教5103——5.11周一第二大节 观测点评分（判档取自希沃原始报告评分与语音转写；分段明细仅保留于内部归档 raw-indicator-merge.js）
export const rubricData = [
  {
    "name": "教学态度",
    "sourceName": "教学态度",
    "indicators": [
      {
        "name": "教师考勤",
        "description": "遵守教学纪律，准时上下课",
        "target": "attendance",
        "defaultScored": true,
        "points": [
          {
            "name": "教师迟到",
            "performance": "准时上课。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤5分钟",
                "score": 10.0
              },
              {
                "level": "C",
                "condition": "5<x≤10分钟",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>10 分钟",
                "score": 0.0
              }
            ],
            "sourceRow": 4,
            "reason": null
          },
          {
            "name": "教师早退",
            "performance": "准时下课。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤5分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x>5 分钟",
                "score": 0.0
              }
            ],
            "sourceRow": 5,
            "reason": null
          }
        ]
      },
      {
        "name": "肢体语言",
        "description": "教师授课肢体语言丰富",
        "target": "body",
        "defaultScored": true,
        "points": [
          {
            "name": "教师肢体丰富度",
            "performance": "教师手部动作丰富的时长占比8.86%。",
            "scored": true,
            "score": 5.0,
            "max": 10,
            "matchedGrade": "C",
            "grades": [
              {
                "level": "A",
                "condition": "x>20%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "10%<x≤20%",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "5%<x≤10%",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤5%",
                "score": 3.0
              }
            ],
            "sourceRow": 7,
            "reason": null
          }
        ]
      },
      {
        "name": "教学姿态",
        "description": "站立、就坐、走动",
        "target": "posture",
        "defaultScored": false,
        "points": [
          {
            "name": "教师就坐时长",
            "performance": "教师就坐时长占比0%。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤30%",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x＞30%",
                "score": 0.0
              }
            ],
            "sourceRow": 8,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
            {
        "name": "教师着装",
        "description": "遵守教学纪律，着装得体",
        "target": "dress",
        "defaultScored": true,
        "points": [
          {
            "name": "下装类型",
            "performance": "教师穿着及膝以下裤子/裙子。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "及膝以上裤子/裙子",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "及膝以下裤子/裙子",
                "score": 5.0
              }
            ],
            "sourceRow": 10,
            "reason": null
          }
        ]
      },
      {
        "name": "敏感词",
        "description": "遵守教学纪律，文明用语",
        "target": "sensitive",
        "defaultScored": true,
        "points": [
          {
            "name": "敏感词（涉黄/涉政/涉暴）次数",
            "performance": "无敏感词",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤2次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "2<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>3 次",
                "score": 0.0
              }
            ],
            "sourceRow": 11,
            "reason": null
          }
        ]
      },
      {
        "name": "教师异常行为",
        "description": "遵守教学纪律，文明教学",
        "target": "attendance",
        "defaultScored": true,
        "points": [
          {
            "name": "看手机、接打电话以及吸烟次数",
            "performance": "教师看手机、接打电话和吸烟共4次",
            "scored": true,
            "score": 0.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤2次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "2<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>3 次",
                "score": 0.0
              }
            ],
            "sourceRow": 12,
            "reason": null
          }
        ]
      },
      {
        "name": "课堂管理",
        "description": "关注学生听课情况",
        "target": "management",
        "defaultScored": true,
        "points": [
          {
            "name": "关注课堂秩序（考勤、纪律管理）次数",
            "performance": "未关注",
            "scored": true,
            "score": 5.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 次",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0 次",
                "score": 5.0
              }
            ],
            "sourceRow": 13,
            "reason": null
          },
          {
            "name": "关注学习状态（提醒学生看黑板/屏幕、提醒学生看书/教材、提醒学生做笔记）次数",
            "performance": "未关注",
            "scored": true,
            "score": 3.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>5 次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "3<x≤5次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0次",
                "score": 3.0
              }
            ],
            "sourceRow": 14,
            "reason": null
          }
        ]
      }
    ]
  },
  {
    "name": "教学内容",
    "sourceName": "教学内容",
    "indicators": [
      {
        "name": "教学目标",
        "description": "明确具体教学目标",
        "target": "goals",
        "defaultScored": true,
        "points": [
          {
            "name": "教学目标讲述时长",
            "performance": "提及教学目标8项",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7.0
              }
            ],
            "sourceRow": 15,
            "reason": null
          }
        ]
      },
      {
        "name": "教学重难点",
        "description": "突出教学重难点",
        "target": "challenges",
        "defaultScored": true,
        "points": [
          {
            "name": "教学重难点讲述时长",
            "performance": "提及教学重难点6项",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7.0
              }
            ],
            "sourceRow": 16,
            "reason": null
          }
        ]
      },
      {
        "name": "理论联系实际",
        "description": "是否有企业案例的引入或者实践操作环节",
        "target": "practice",
        "defaultScored": true,
        "points": [
          {
            "name": "理论联系实际次数",
            "performance": "提及理论联系实际10次",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>5 次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "3<x≤5次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0次",
                "score": 3.0
              }
            ],
            "sourceRow": 17,
            "reason": null
          }
        ]
      },
      {
        "name": "学科特点",
        "description": "注重学科知识的综合运用，能够反映本学科的学术前沿状况",
        "target": "features",
        "defaultScored": true,
        "points": [
          {
            "name": "学科思维：介绍学科特有核心理论和方法论的时长",
            "performance": "提及学科思维18次",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 18,
            "reason": null
          },
          {
            "name": "学科历史：介绍学科的发展历程和重要历史事件的时长",
            "performance": "提及学科历史1次",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 19,
            "reason": null
          },
          {
            "name": "跨学科联系：提及其他学科的概念、知识、方法、技能、案例的时长",
            "performance": "提及跨学科联系11次",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 20,
            "reason": null
          },
          {
            "name": "学科前沿：分享学科的最新发展研究、发展趋势的时长",
            "performance": "提及学科前沿2次",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 21,
            "reason": null
          }
        ]
      },
      {
        "name": "内容深度与广度",
        "description": "教学内容的深度和广度是否适中",
        "target": "depth-breadth",
        "defaultScored": false,
        "points": [
          {
            "name": "教学内容深度",
            "performance": "本节知识点深度覆盖记忆、运用、发现3个层级。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 22,
            "reason": "未配置评分档位"
          },
          {
            "name": "教学内容广度",
            "performance": "本节共识别32个知识点，覆盖协调博弈、稳定匹配与混合策略均衡。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 23,
            "reason": "未配置评分档位"
          }
        ]
      },
      {
        "name": "知识性错误",
        "description": "概念、原理阐述准确，无知识性错误",
        "target": "knowledge-errors",
        "defaultScored": true,
        "points": [
          {
            "name": "知识性错误的次数",
            "performance": "无知识性错误",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "B",
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤2次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "2<x≤3次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>3 次",
                "score": 0.0
              }
            ],
            "sourceRow": 24,
            "reason": null
          }
        ]
      }
    ]
  },
  {
    "name": "教学方法",
    "sourceName": "教学方法",
    "indicators": [
      {
        "name": "教学提问",
        "description": "采用提问启发等方式，鼓励学生积极参与，给予学生充分自我成长空间",
        "target": "questions",
        "defaultScored": true,
        "points": [
          {
            "name": "使用四何提问模型(4MAT)的类型数",
            "performance": "使用3类四何提问模型。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>2 类",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0类",
                "score": 0.0
              }
            ],
            "sourceRow": 25,
            "reason": null
          },
          {
            "name": "使用布鲁姆类型数",
            "performance": "使用4类布鲁姆提问。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>2 类",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0类",
                "score": 0.0
              }
            ],
            "sourceRow": 26,
            "reason": null
          },
          {
            "name": "平均教师侯答时间",
            "performance": "详见图表",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 27,
            "reason": "未配置评分档位"
          },
          {
            "name": "平均学生应答时间",
            "performance": "详见图表",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 28,
            "reason": "未配置评分档位"
          },
          {
            "name": "教师评价类型",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 29,
            "reason": "未配置评分档位"
          },{
            "name": "学生回答建构水平层级",
            "performance": "详见图表",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 31,
            "reason": "未配置评分档位"
          }
        ]
      },
      {
        "name": "语言表达",
        "description": "反映教师语言表达情况",
        "target": "language",
        "defaultScored": false,
        "points": [
          {
            "name": "教师授课语速",
            "performance": "教师平均授课语速288字/分钟。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "适中（120≤x≤150 字/分钟）",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "较快或较慢",
                "score": 7.0
              }
            ],
            "sourceRow": 32,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "教师授课音量",
            "performance": "教师平均授课音量68dB。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "适中（60≤x≤80 dB）",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "较大或较小",
                "score": 7.0
              }
            ],
            "sourceRow": 33,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "语气词次数",
            "performance": "语气词496次",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤20次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "20<x≤30次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "30<x≤40次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>40次",
                "score": 3.0
              }
            ],
            "sourceRow": 34,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "高频词",
            "performance": "高频词547次",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 35,
            "reason": "未配置评分档位"
          },
          {
            "name": "常用口头禅次数",
            "performance": "常用口头禅329次",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤20次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "20<x≤30次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "30<x≤40次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>40次",
                "score": 3.0
              }
            ],
            "sourceRow": 36,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
      {
        "name": "课堂板书",
        "description": "教学过程适当结合板书",
        "target": "board",
        "defaultScored": true,
        "points": [
          {
            "name": "黑板板书的时长",
            "performance": "黑板板书13分51秒",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 37,
            "reason": null
          }
        ]
      },
      {
        "name": "师生互动",
        "description": "根据师生的互动情况判断课堂类型",
        "target": "interaction",
        "defaultScored": true,
        "points": [
          {
            "name": "课堂互动类型（RT-CH模型）",
            "performance": "讲授型。",
            "scored": true,
            "score": 7.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "对话型/混合型",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "讲授型/练习型",
                "score": 7.0
              }
            ],
            "sourceRow": 38,
            "reason": null
          }
        ]
      },
      {
        "name": "引导课后学习",
        "description": "激发学生课后主动学习",
        "target": "homework",
        "defaultScored": true,
        "points": [
          {
            "name": "提出问题或布置任务的时长",
            "performance": "布置课后任务2项。",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 39,
            "reason": null
          },
          {
            "name": "推荐课外资源的时长",
            "performance": "推荐课外资源2项。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 40,
            "reason": null
          }
        ]
      },

      {
        "name": "教学方法",
        "description": "实现教学目标而采用的方式和手段",
        "target": "teaching-methods",
        "defaultScored": false,
        "points": [
          {
            "name": "运用教学方法的种类",
            "performance": "运用3种教学方法。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>2 类",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0类",
                "score": 0.0
              }
            ],
            "sourceRow": 43,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
      {
        "name": "教学行为",
        "description": "教学行为",
        "target": "behavior",
        "defaultScored": false,
        "points": [
          {
            "name": "教师行为和学生行为的时间分布",
            "performance": "详见图表",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 44,
            "reason": "未配置评分档位"
          }
        ]
      }
    ]
  },
  {
    "name": "教学素养",
    "sourceName": "教学素养",
    "indicators": [
      {
        "name": "教学素养",
        "description": "围绕能力目标开展教学，注重培养学生分析、解决问题的能力",
        "target": "critical",
        "defaultScored": true,
        "points": [
          {
            "name": "审辩思维：提出开放性问题或观点，鼓励学生进行不同观点的分析或回答的时长",
            "performance": "提及审辩思维5次",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 45,
            "reason": null
          },
          {
            "name": "表达能力：提供机会让学生进行口头表达、书面表达的时长",
            "performance": "未提及。",
            "scored": true,
            "score": 7.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>3 分钟",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤3分钟",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7.0
              }
            ],
            "sourceRow": 46,
            "reason": null
          },
          {
            "name": "合作能力：设计小组活动和合作任务，让学生共同解决和汇报的时长",
            "performance": "未提及。",
            "scored": true,
            "score": 8.0,
            "max": 10,
            "matchedGrade": "D",
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 47,
            "reason": null
          }
        ]
      },
      {
        "name": "课程思政",
        "description": "结合专业知识开展课程思政教育",
        "target": "values",
        "defaultScored": false,
        "points": [
          {
            "name": "思政元素的丰富性",
            "performance": "提及课程思政5次",
            "scored": true,
            "score": 10.0,
            "max": 10,
            "matchedGrade": "A",
            "grades": [
              {
                "level": "A",
                "condition": "x>3 分钟",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤3分钟",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 7.0
              }
            ],
            "sourceRow": 48,
            "reason": null
          },
          {
            "name": "思政元素与专业知识的融合性",
            "performance": "☆☆☆☆☆",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "五星",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "四星",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "三星",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "二星",
                "score": 3.0
              }
            ],
            "sourceRow": 49,
            "reason": "未配置评分档位"
          },
          {
            "name": "思政元素融合的适切性",
            "performance": "☆☆☆☆☆",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "五星",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "四星",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "三星",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "二星",
                "score": 3.0
              }
            ],
            "sourceRow": 50,
            "reason": "未配置评分档位"
          },
          {
            "name": "课程思政教学的情景性",
            "performance": "☆☆☆☆☆",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "五星",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "四星",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "三星",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "二星",
                "score": 3.0
              }
            ],
            "sourceRow": 51,
            "reason": "未配置评分档位"
          }
        ]
      },
      {
        "name": "高阶性、创新性与挑战度",
        "description": "具备高阶性、创新性、挑战度的“金课”特征",
        "target": "advanced",
        "defaultScored": false,
        "points": [
          {
            "name": "高阶性：引导学⽣综合运用知识解决复杂问题的内容时长",
            "performance": "提及高阶性内容10次。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 52,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "创新性：体现前沿性和时代性的内容时长",
            "performance": "提及创新性内容7次。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 53,
            "reason": "该指标暂不纳入默认计分"
          },
          {
            "name": "挑战度：需要学生经过一定努力才能完成的问题或任务时长",
            "performance": "提及挑战度内容1次。",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>0 分钟",
                "score": 10.0
              },
              {
                "level": "D",
                "condition": "x≤0分钟",
                "score": 8.0
              }
            ],
            "sourceRow": 54,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      }
    ]
  },
  {
    "name": "教学效果",
    "sourceName": "课堂效果",
    "indicators": [
      {
        "name": "学习参与度",
        "description": "学习参与度",
        "target": "participation",
        "defaultScored": true,
        "points": [
          {
            "name": "整体参与度",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>60%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "30%<x≤60%",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤30%",
                "score": 5.0
              }
            ],
            "sourceRow": 55,
            "reason": null
          }
        ]
      },
      {
        "name": "学情监测",
        "description": "教师关注学生课堂参与度和专注度",
        "target": "monitoring",
        "defaultScored": true,
        "points": [
          {
            "name": "学生出勤率",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>85%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "75%<x≤85%",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "65%<x≤75%",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤65%",
                "score": 0.0
              }
            ],
            "sourceRow": 56,
            "reason": null
          },
          {
            "name": "学生迟到率",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤5%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "5%<x≤10%",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "10%<x≤20%",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>20%",
                "score": 0.0
              }
            ],
            "sourceRow": 57,
            "reason": null
          },
          {
            "name": "学生早退率",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤5%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "5%<x≤10%",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "10%<x≤20%",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>20%",
                "score": 0.0
              }
            ],
            "sourceRow": 58,
            "reason": null
          },
          {
            "name": "学生前排就坐率",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>60%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "30%<x≤60%",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤30%",
                "score": 5.0
              }
            ],
            "sourceRow": 59,
            "reason": null
          },
          {
            "name": "学生抬头率",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>60%",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "30%<x≤60%",
                "score": 8.0
              },
              {
                "level": "D",
                "condition": "x≤30%",
                "score": 5.0
              }
            ],
            "sourceRow": 60,
            "reason": null
          }
        ]
      },
      {
        "name": "学习金字塔",
        "description": "学习金字塔",
        "target": "pyramid",
        "defaultScored": false,
        "points": [
          {
            "name": "运用听讲、阅读、视听、演示、讨论、实验、教给他人的类型数",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x>2类",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "1<x≤2类",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "0<x≤1类",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x≤0 类",
                "score": 0.0
              }
            ],
            "sourceRow": 61,
            "reason": "该指标暂不纳入默认计分"
          }
        ]
      },
      {
        "name": "学生异常行为",
        "description": "学生异常行为",
        "target": "anomalies",
        "defaultScored": true,
        "points": [
          {
            "name": "看手机、睡觉、交头接耳、吃东西、随便走动、吸烟的次数",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": 10,
            "matchedGrade": null,
            "grades": [
              {
                "level": "A",
                "condition": "x≤0次",
                "score": 10.0
              },
              {
                "level": "B",
                "condition": "0<x≤10次",
                "score": 8.0
              },
              {
                "level": "C",
                "condition": "10<x≤20次",
                "score": 5.0
              },
              {
                "level": "D",
                "condition": "x>20 次",
                "score": 0.0
              }
            ],
            "sourceRow": 62,
            "reason": null
          }
        ]
      },
      {
        "name": "学生行为",
        "description": "学生行为",
        "target": "actions",
        "defaultScored": false,
        "points": [
          {
            "name": "学生举手、站立、回头、书写行为的次数",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 63,
            "reason": "未配置评分档位"
          }
        ]
      },
      {
        "name": "学生表情",
        "description": "学生表情",
        "target": "expressions",
        "defaultScored": false,
        "points": [
          {
            "name": "学生积极、消极、平淡表情",
            "performance": "—",
            "scored": false,
            "score": null,
            "max": null,
            "matchedGrade": null,
            "grades": [],
            "sourceRow": 64,
            "reason": "未配置评分档位"
          }
        ]
      }
    ]
  }
];
