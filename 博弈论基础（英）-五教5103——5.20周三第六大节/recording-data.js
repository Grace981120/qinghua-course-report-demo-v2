import {applyAsrCorrections} from '../verified-asr.js?v=optimized1';
import {optimizedAsr} from './asr-optimized.js';
// 博弈论基础（英）-五教5103——5.20周三第六大节 课程真实数据
export const recordingData = {
  "title": "博弈论基础（英）-五教5103——5.20周三第六大节",
  "teacher": "陈老师",
  "college": "清华大学经济管理学院",
  "classroom": "汇文楼128",
  "className": "2024级经济学1班",
  "date": "12-21（周一）14:29–15:53；16:07–17:17",
  "duration": 9249,
  "initialTime": 0,
  "segment": "合并课堂实录 154:09",
  "lessons": [
    {
      "label": "14:29–15:53",
      "range": "2026-12-21 14:29–15:53",
      "time": 0
    },
    {
      "label": "16:07–17:17",
      "range": "2026-12-21 16:07–17:17",
      "time": 5045
    }
  ],
  "attendance": {
    "present": "无法评估",
    "expected": "无法评估"
  },
  "slides": [
    {
      "time": 0,
      "type": "PPT",
      "thumbnail": "assets/course/snapshot-p1-class.jpg",
      "summary": "期中考试回顾与课程导入",
      "description": "回顾期中考试情况，引入动态博弈与逆向归纳主题。"
    },
    {
      "time": 694,
      "type": "PPT",
      "thumbnail": "assets/course/snapshot-p1-dress.jpg",
      "summary": "海盗分钻石案例",
      "description": "以五个海盗分钻石案例引入逆向归纳推理。"
    },
    {
      "time": 5045,
      "type": "PPT",
      "thumbnail": "assets/course/snapshot-p2-class.jpg",
      "summary": "子博弈精炼纳什均衡求解练习",
      "description": "独立求解含三个子博弈的博弈并书写策略组合。"
    },
    {
      "time": 6833,
      "type": "PPT",
      "thumbnail": "assets/course/snapshot-p2-dress.jpg",
      "summary": "空城计沙盘演练",
      "description": "分组扮演诸葛亮与司马懿，多约束兵力决策博弈。"
    }
  ],
  "ratings": [
    {
      "label": "非常满意",
      "value": "5"
    },
    {
      "label": "满意",
      "value": "4"
    },
    {
      "label": "一般",
      "value": "3"
    },
    {
      "label": "不满意",
      "value": "2"
    },
    {
      "label": "非常不满意",
      "value": "1"
    }
  ],
  "questions": [
    {
      "section": "教学目标",
      "text": "教师是否明确了逆向归纳与子博弈精炼纳什均衡的学习要求？"
    },
    {
      "section": "教学方法",
      "text": "海盗分钻石案例与空城计沙盘演练是否有助于理解高阶推理？"
    },
    {
      "section": "课堂互动",
      "text": "是否增加了学生完整陈述推理与小组协作决策的机会？"
    },
    {
      "section": "教学素养",
      "text": "课程是否引导学生审慎使用大模型并辨析推理边界？"
    }
  ],
  "transcript": [
    {
      "time": 350,
      "speaker": "教师",
      "text": "连。"
    },
    {
      "time": 361,
      "speaker": "教师",
      "text": "这个我们在没有进入这个课程的内容之前呢，我们把这个期中考试的情况，成绩情况给大家说一下。"
    },
    {
      "time": 372,
      "speaker": "教师",
      "text": "呃，首先呢，我们是这个。"
    },
    {
      "time": 376,
      "speaker": "教师",
      "text": "满分的同学有三。"
    },
    {
      "time": 380,
      "speaker": "教师",
      "text": "及格的同学，也是有。"
    },
    {
      "time": 383,
      "speaker": "教师",
      "text": "这个有一个是零分，没有考试。"
    },
    {
      "time": 387,
      "speaker": "教师",
      "text": "有一个是九分，就是这个，所以说呢，那个。"
    },
    {
      "time": 391,
      "speaker": "教师",
      "text": "没考试的同学，还有九分的同学呢，可能需要。"
    },
    {
      "time": 395,
      "speaker": "教师",
      "text": "特别努力了是吧？"
    },
    {
      "time": 396,
      "speaker": "教师",
      "text": "你要靠期末考试把他拉回来另外一位同学。"
    },
    {
      "time": 400,
      "speaker": "教师",
      "text": "表达，或者是怎么不太好？"
    },
    {
      "time": 402,
      "speaker": "教师",
      "text": "这。"
    },
    {
      "time": 404,
      "speaker": "教师",
      "text": "五十来分，大概。"
    },
    {
      "time": 406,
      "speaker": "教师",
      "text": "还行，再努努力，应该问题不太大。"
    },
    {
      "time": 409,
      "speaker": "教师",
      "text": "然后，咱们。"
    },
    {
      "time": 412,
      "speaker": "教师",
      "text": "九十五。"
    },
    {
      "time": 413,
      "speaker": "教师",
      "text": "九十五分到。"
    },
    {
      "time": 415,
      "speaker": "教师",
      "text": "九十九分的同学。"
    },
    {
      "time": 420,
      "speaker": "教师",
      "text": "这个，然后。"
    },
    {
      "time": 422,
      "speaker": "教师",
      "text": "这是分布情。"
    },
    {
      "time": 424,
      "speaker": "教师",
      "text": "然后，我这个就是。"
    },
    {
      "time": 428,
      "speaker": "教师",
      "text": "咱们总共是五十一位同学，实际有一位同学缺，参加考试的是五十位同。"
    },
    {
      "time": 434,
      "speaker": "教师",
      "text": "平均，最后的平均分呢？"
    },
    {
      "time": 437,
      "speaker": "教师",
      "text": "是。"
    },
    {
      "time": 438,
      "speaker": "教师",
      "text": "八十六分，就是八十五点九。"
    },
    {
      "time": 441,
      "speaker": "教师",
      "text": "还有，挺高的。"
    },
    {
      "time": 444,
      "speaker": "教师",
      "text": "然后这个。"
    },
    {
      "time": 447,
      "speaker": "教师",
      "text": "整体整体上来讲的话，大家考的还比较理想当。"
    },
    {
      "time": 451,
      "speaker": "教师",
      "text": "刚才讲了，我们这考试并不是。"
    },
    {
      "time": 455,
      "speaker": "教师",
      "text": "难为大家，也不是说非得要给大家分个。"
    },
    {
      "time": 458,
      "speaker": "教师",
      "text": "这个三六九。"
    },
    {
      "time": 461,
      "speaker": "教师",
      "text": "主要想法呢，还是把考试作为看，是一个学习的。"
    },
    {
      "time": 465,
      "speaker": "教师",
      "text": "促进大家学习的一个方。"
    },
    {
      "time": 467,
      "speaker": "教师",
      "text": "通过考试，看大家。"
    },
    {
      "time": 470,
      "speaker": "教师",
      "text": "前面的学习当哪些知识点没有掌握好是吧，及时把它这个弥补过。"
    },
    {
      "time": 476,
      "speaker": "教师",
      "text": "然后，这个后续呢，我们会。"
    },
    {
      "time": 483,
      "speaker": "教师",
      "text": "每三位一百分的同。"
    },
    {
      "time": 486,
      "speaker": "教师",
      "text": "哪三位？"
    },
    {
      "time": 487,
      "speaker": "教师",
      "text": "要不然，你看一。"
    },
    {
      "time": 488,
      "speaker": "教师",
      "text": "我们，我们请三位同学，这个。"
    },
    {
      "time": 491,
      "speaker": "教师",
      "text": "站起来，认识一下，我也认识一下。"
    },
    {
      "time": 494,
      "speaker": "教师",
      "text": "这个。"
    },
    {
      "time": 495,
      "speaker": "教师",
      "text": "然后。"
    },
    {
      "time": 497,
      "speaker": "教师",
      "text": "可惜，我这次没。"
    },
    {
      "time": 499,
      "speaker": "教师",
      "text": "没给大家带礼物，下节课可以给三位同学带个小礼。"
    },
    {
      "time": 518,
      "speaker": "教师",
      "text": "现在这个成绩统计，也是用大模型。"
    },
    {
      "time": 522,
      "speaker": "教师",
      "text": "四位还漏了一位，我们有一百有四位同。"
    },
    {
      "time": 527,
      "speaker": "教师",
      "text": "那大魔仙，给。"
    },
    {
      "time": 531,
      "speaker": "教师",
      "text": "第一位是。"
    },
    {
      "time": 533,
      "speaker": "教师",
      "text": "子同。"
    },
    {
      "time": 537,
      "speaker": "教师",
      "text": "了。"
    },
    {
      "time": 540,
      "speaker": "教师",
      "text": "祝贺，祝贺，非常。"
    },
    {
      "time": 542,
      "speaker": "教师",
      "text": "第二位，是陈静豪。"
    },
    {
      "time": 548,
      "speaker": "教师",
      "text": "是哪一？"
    },
    {
      "time": 552,
      "speaker": "教师",
      "text": "在这里。"
    },
    {
      "time": 556,
      "speaker": "教师",
      "text": "三位是。"
    },
    {
      "time": 565,
      "speaker": "教师",
      "text": "奇。"
    },
    {
      "time": 566,
      "speaker": "教师",
      "text": "菜，也读成黄。"
    },
    {
      "time": 569,
      "speaker": "教师",
      "text": "黄永瑶了，夏瑶，祝贺，祝贺。"
    },
    {
      "time": 573,
      "speaker": "教师",
      "text": "还以为是。"
    },
    {
      "time": 578,
      "speaker": "教师",
      "text": "马。"
    },
    {
      "time": 582,
      "speaker": "教师",
      "text": "祝贺祝贺四位同四位同学，这个获得了满分。"
    },
    {
      "time": 587,
      "speaker": "教师",
      "text": "这。"
    },
    {
      "time": 588,
      "speaker": "教师",
      "text": "确实是，我看 a四大他整理的也是非常。"
    },
    {
      "time": 591,
      "speaker": "教师",
      "text": "答题。"
    },
    {
      "time": 595,
      "speaker": "教师",
      "text": "个个打的非常非常出。"
    },
    {
      "time": 598,
      "speaker": "教师",
      "text": "祝贺这四位同学获得。"
    },
    {
      "time": 602,
      "speaker": "教师",
      "text": "其他同学呢？"
    },
    {
      "time": 604,
      "speaker": "教师",
      "text": "这个我们上前给大家留着作业了，就是卷子也会。"
    },
    {
      "time": 608,
      "speaker": "教师",
      "text": "给大家发。"
    },
    {
      "time": 609,
      "speaker": "教师",
      "text": "大家哪些地？"
    },
    {
      "time": 611,
      "speaker": "教师",
      "text": "这个这个答的不太理想的，再把它改过。"
    },
    {
      "time": 615,
      "speaker": "教师",
      "text": "然。"
    },
    {
      "time": 617,
      "speaker": "教师",
      "text": "当然，考满分的同学这次作业负担就轻了，是吧，只要做两道题就可以了。"
    },
    {
      "time": 623,
      "speaker": "教师",
      "text": "哦，那接下来我们回到我们的课堂内容上来，上面。"
    },
    {
      "time": 630,
      "speaker": "教师",
      "text": "没考好的同学也不要气馁呀，其实我们这个卷子还是挺容易考好的，大家可以看我们平均分都八十六。"
    },
    {
      "time": 638,
      "speaker": "教师",
      "text": "这个总共上九十，是二十八。"
    },
    {
      "time": 641,
      "speaker": "教师",
      "text": "九十五以上的，是十二。"
    },
    {
      "time": 648,
      "speaker": "教师",
      "text": "二。"
    },
    {
      "time": 651,
      "speaker": "教师",
      "text": "整体。"
    },
    {
      "time": 652,
      "speaker": "教师",
      "text": "我们五十个同学参加考试，有二十四位同学上九十。"
    },
    {
      "time": 660,
      "speaker": "教师",
      "text": "接下来，我们再回到我们的内容上面。"
    },
    {
      "time": 663,
      "speaker": "教师",
      "text": "上面上节课呢，给大家讲了什么？"
    },
    {
      "time": 666,
      "speaker": "教师",
      "text": "就讲了，就说我们这。"
    },
    {
      "time": 668,
      "speaker": "教师",
      "text": "需要通过逆向推。"
    },
    {
      "time": 671,
      "speaker": "教师",
      "text": "然后去把握住这个序贯理性，是吧？"
    },
    {
      "time": 676,
      "speaker": "教师",
      "text": "从后向前。"
    },
    {
      "time": 677,
      "speaker": "教师",
      "text": "通过这个方式呢来体现局众人做决士时候呢，怎样做到步不。"
    },
    {
      "time": 684,
      "speaker": "教师",
      "text": "但是你会发现，血贯理性其实是对人的理性认知，是一个更高的。"
    },
    {
      "time": 690,
      "speaker": "教师",
      "text": "所以，接下来呢，我们来看一。"
    },
    {
      "time": 694,
      "speaker": "教师",
      "text": "这个例子呢，叫海盗分。"
    },
    {
      "time": 697,
      "speaker": "教师",
      "text": "是说呢，有五个海盗是吧？"
    },
    {
      "time": 700,
      "speaker": "教师",
      "text": "他们得到了一百个钻石。"
    },
    {
      "time": 703,
      "speaker": "教师",
      "text": "也就说，一百个金币都一。"
    },
    {
      "time": 706,
      "speaker": "教师",
      "text": "经过。"
    },
    {
      "time": 709,
      "speaker": "教师",
      "text": "他们五个人呢，首先决定通过抓阄的方式产生一个。"
    },
    {
      "time": 715,
      "speaker": "教师",
      "text": "就是说如果你抓到是一号儿，是吧，就把一号儿。"
    },
    {
      "time": 718,
      "speaker": "教师",
      "text": "然后是。"
    },
    {
      "time": 724,
      "speaker": "教师",
      "text": "一号呢，先行。"
    },
    {
      "time": 726,
      "speaker": "教师",
      "text": "这个博弈是一个动态博弈，大家的行动先后。"
    },
    {
      "time": 730,
      "speaker": "教师",
      "text": "他要干什么呢？"
    },
    {
      "time": 731,
      "speaker": "教师",
      "text": "他要提一个分配方案。"
    },
    {
      "time": 733,
      "speaker": "教师",
      "text": "说我自己要几颗给二号几颗给三号几颗给四号几颗？"
    },
    {
      "time": 738,
      "speaker": "教师",
      "text": "五。"
    },
    {
      "time": 740,
      "speaker": "教师",
      "text": "他把这个方案提出来以后。"
    },
    {
      "time": 742,
      "speaker": "教师",
      "text": "剩下的四位。"
    },
    {
      "time": 744,
      "speaker": "教师",
      "text": "二，三，四，五，四个。"
    },
    {
      "time": 746,
      "speaker": "教师",
      "text": "过来，对一号的方案进行投票表决。"
    },
    {
      "time": 750,
      "speaker": "教师",
      "text": "私人过来投票的话呢，他要想获得支持的话，就得至少获得两张。"
    },
    {
      "time": 756,
      "speaker": "教师",
      "text": "得到。"
    },
    {
      "time": 757,
      "speaker": "教师",
      "text": "就按照他的方。"
    },
    {
      "time": 760,
      "speaker": "教师",
      "text": "得不到两张的话。"
    },
    {
      "time": 761,
      "speaker": "教师",
      "text": "就把他扔到大海里去喂鱼。"
    },
    {
      "time": 764,
      "speaker": "教师",
      "text": "那如果他扔下去，以后就轮到二号去。"
    },
    {
      "time": 767,
      "speaker": "教师",
      "text": "那同样，二号提完方案之后，什么。"
    },
    {
      "time": 770,
      "speaker": "教师",
      "text": "三个人过来。"
    },
    {
      "time": 772,
      "speaker": "教师",
      "text": "那二方过关，也得是需要两张才能。"
    },
    {
      "time": 776,
      "speaker": "教师",
      "text": "等不了两张的话，二号也。"
    },
    {
      "time": 779,
      "speaker": "教师",
      "text": "然后呢？"
    },
    {
      "time": 781,
      "speaker": "教师",
      "text": "就剩下四号，五号，两个人过来。"
    },
    {
      "time": 785,
      "speaker": "教师",
      "text": "两人过来投票，就需要一张赞成。"
    },
    {
      "time": 788,
      "speaker": "教师",
      "text": "如果说三号一张暂停吧，也没得到是。"
    },
    {
      "time": 791,
      "speaker": "教师",
      "text": "也会被。"
    },
    {
      "time": 792,
      "speaker": "教师",
      "text": "然后呢，轮到了四号，停。"
    },
    {
      "time": 795,
      "speaker": "教师",
      "text": "对，四号提完饭呢，五号过来投。"
    },
    {
      "time": 798,
      "speaker": "教师",
      "text": "他必须得获得五号的。"
    },
    {
      "time": 800,
      "speaker": "教师",
      "text": "只要五号，不同意四号。"
    },
    {
      "time": 805,
      "speaker": "教师",
      "text": "五号，一个人。"
    },
    {
      "time": 807,
      "speaker": "教师",
      "text": "他就可以读一百。"
    },
    {
      "time": 811,
      "speaker": "教师",
      "text": "大家绝对要你来当海盗的话，你当。"
    },
    {
      "time": 816,
      "speaker": "教师",
      "text": "再说，肯嘛，肯定是五号，是。"
    },
    {
      "time": 818,
      "speaker": "教师",
      "text": "又没有生命，危。"
    },
    {
      "time": 820,
      "speaker": "教师",
      "text": "还有可能拿到什么呀？"
    },
    {
      "time": 822,
      "speaker": "教师",
      "text": "一百个。"
    },
    {
      "time": 823,
      "speaker": "教师",
      "text": "我们很多人，都认为，五号是最的。"
    },
    {
      "time": 827,
      "speaker": "教师",
      "text": "那前面我给大家讲过，就是我们当参加一个动态博弈的时候。"
    },
    {
      "time": 831,
      "speaker": "教师",
      "text": "你想看？"
    },
    {
      "time": 833,
      "speaker": "教师",
      "text": "是先做的有优势，还是后。"
    },
    {
      "time": 835,
      "speaker": "教师",
      "text": "吧，你得看这个信息，是完全，还是不。"
    },
    {
      "time": 838,
      "speaker": "教师",
      "text": "一般。"
    },
    {
      "time": 840,
      "speaker": "教师",
      "text": "完全。"
    },
    {
      "time": 842,
      "speaker": "教师",
      "text": "下象棋，是吧？"
    },
    {
      "time": 844,
      "speaker": "教师",
      "text": "围。"
    },
    {
      "time": 845,
      "speaker": "教师",
      "text": "这是信息完全的博弈，先行的方往有。"
    },
    {
      "time": 850,
      "speaker": "教师",
      "text": "那信下军其信息不完全呢？"
    },
    {
      "time": 852,
      "speaker": "教师",
      "text": "由于不确定性，是不吧，先行地方肯定也没有用。"
    },
    {
      "time": 856,
      "speaker": "教师",
      "text": "那咱来看这个。"
    },
    {
      "time": 859,
      "speaker": "教师",
      "text": "是完全的角度来。"
    },
    {
      "time": 861,
      "speaker": "教师",
      "text": "刚才讲的这。"
    },
    {
      "time": 863,
      "speaker": "教师",
      "text": "分钻石的，过。"
    },
    {
      "time": 865,
      "speaker": "教师",
      "text": "信息是，完全是。"
    },
    {
      "time": 871,
      "speaker": "教师",
      "text": "是不？"
    },
    {
      "time": 872,
      "speaker": "教师",
      "text": "一号，提什么方案？"
    },
    {
      "time": 874,
      "speaker": "教师",
      "text": "公布？"
    },
    {
      "time": 875,
      "speaker": "教师",
      "text": "一。"
    },
    {
      "time": 875,
      "speaker": "教师",
      "text": "大家投票过来，投票结果公布于众，所以这个博页每走一步，其实信息是。"
    },
    {
      "time": 882,
      "speaker": "教师",
      "text": "有一点，类似于下。"
    },
    {
      "time": 885,
      "speaker": "教师",
      "text": "那如果信息完全的话，谁应该有。"
    },
    {
      "time": 890,
      "speaker": "教师",
      "text": "是不是一号？"
    },
    {
      "time": 891,
      "speaker": "教师",
      "text": "应该。"
    },
    {
      "time": 894,
      "speaker": "教师",
      "text": "可是，咱们大家都觉得他的什么。"
    },
    {
      "time": 897,
      "speaker": "教师",
      "text": "风险太大了，是。"
    },
    {
      "time": 901,
      "speaker": "教师",
      "text": "那你之所以觉得它的风险太大。"
    },
    {
      "time": 904,
      "speaker": "教师",
      "text": "就是因为你在考这个问题的时候呢，还是习惯。"
    },
    {
      "time": 909,
      "speaker": "教师",
      "text": "我们刚才给大家讲了，信息完全的动态博弈，最重要的推理方式应该。"
    },
    {
      "time": 916,
      "speaker": "教师",
      "text": "就是，你要。"
    },
    {
      "time": 917,
      "speaker": "教师",
      "text": "倒着想，就是从后向。"
    },
    {
      "time": 920,
      "speaker": "教师",
      "text": "那从相只剩下五号一个人，不用想对吧，就是一一百个机密都归他了。"
    },
    {
      "time": 926,
      "speaker": "教师",
      "text": "我们就下，两人开。"
    },
    {
      "time": 928,
      "speaker": "教师",
      "text": "但如果说你是四号，你怎么提？"
    },
    {
      "time": 934,
      "speaker": "教师",
      "text": "我把。"
    },
    {
      "time": 936,
      "speaker": "教师",
      "text": "把。"
    },
    {
      "time": 939,
      "speaker": "教师",
      "text": "就是如果你是四号，你想怎么替换。"
    },
    {
      "time": 944,
      "speaker": "教师",
      "text": "是不是全？"
    },
    {
      "time": 945,
      "speaker": "教师",
      "text": "对，我们家的海盗都是经济人呀，这是咱不一命的出发点。"
    },
    {
      "time": 950,
      "speaker": "教师",
      "text": "不讲哥们，一起是。"
    },
    {
      "time": 951,
      "speaker": "教师",
      "text": "所以说这一来的话，四环一下活命，他只能提一个方案，那就。"
    },
    {
      "time": 956,
      "speaker": "教师",
      "text": "自己一颗都不要。"
    },
    {
      "time": 958,
      "speaker": "教师",
      "text": "给一百个。"
    },
    {
      "time": 960,
      "speaker": "教师",
      "text": "一百个钻石。"
    },
    {
      "time": 962,
      "speaker": "教师",
      "text": "俺说，我，我只要保密。"
    },
    {
      "time": 965,
      "speaker": "教师",
      "text": "那在这种情况是。"
    },
    {
      "time": 967,
      "speaker": "教师",
      "text": "还得看，五号这个人，是不是。"
    },
    {
      "time": 970,
      "speaker": "教师",
      "text": "因为，他还。"
    },
    {
      "time": 973,
      "speaker": "教师",
      "text": "因为他认为把对方扔下去，留下一百个可能是最。"
    },
    {
      "time": 977,
      "speaker": "教师",
      "text": "这样一来的。"
    },
    {
      "time": 979,
      "speaker": "教师",
      "text": "换句话说，如果你是四号的。"
    },
    {
      "time": 981,
      "speaker": "教师",
      "text": "你可能就。"
    },
    {
      "time": 983,
      "speaker": "教师",
      "text": "即使你把这一百个钻石都给五号了，他也。"
    },
    {
      "time": 989,
      "speaker": "教师",
      "text": "因此，如果你是四号，你最好的办。"
    },
    {
      "time": 992,
      "speaker": "教师",
      "text": "自己跳下去。"
    },
    {
      "time": 997,
      "speaker": "教师",
      "text": "不要。"
    },
    {
      "time": 999,
      "speaker": "教师",
      "text": "而你不面对这个局面，最好的办法就是前面三号方。"
    },
    {
      "time": 1004,
      "speaker": "教师",
      "text": "他不管提什么方案，你都同意不。"
    },
    {
      "time": 1008,
      "speaker": "教师",
      "text": "那这样来的话，大家想想，如果说。"
    },
    {
      "time": 1011,
      "speaker": "教师",
      "text": "如果说，你是三号。"
    },
    {
      "time": 1014,
      "speaker": "教师",
      "text": "你做决策，你有前瞻性，是吧？"
    },
    {
      "time": 1016,
      "speaker": "教师",
      "text": "你看到了这一。"
    },
    {
      "time": 1020,
      "speaker": "教师",
      "text": "如果你不在的话，四号也完。"
    },
    {
      "time": 1023,
      "speaker": "教师",
      "text": "现在，你不管提什么方案，四号都会。"
    },
    {
      "time": 1026,
      "speaker": "教师",
      "text": "那如果你是三号，你会提什么？"
    },
    {
      "time": 1039,
      "speaker": "教师",
      "text": "一百个钱。"
    },
    {
      "time": 1040,
      "speaker": "教师",
      "text": "有一点点，是吧？"
    },
    {
      "time": 1042,
      "speaker": "教师",
      "text": "你可以什。"
    },
    {
      "time": 1044,
      "speaker": "教师",
      "text": "给四号留一颗，是吧？"
    },
    {
      "time": 1046,
      "speaker": "教师",
      "text": "你给他什么。"
    },
    {
      "time": 1047,
      "speaker": "教师",
      "text": "一，可自己拿多少。"
    },
    {
      "time": 1049,
      "speaker": "教师",
      "text": "九十九令，这个自己要九十四号一课五。"
    },
    {
      "time": 1054,
      "speaker": "教师",
      "text": "然后给。"
    },
    {
      "time": 1057,
      "speaker": "教师",
      "text": "对你来讲，有一颗，并没有。"
    },
    {
      "time": 1059,
      "speaker": "教师",
      "text": "但是，最关键，你是活着，比什么。"
    },
    {
      "time": 1063,
      "speaker": "教师",
      "text": "那这样的话，大，如果四号是理性的。"
    },
    {
      "time": 1066,
      "speaker": "教师",
      "text": "是经纪人。"
    },
    {
      "time": 1068,
      "speaker": "教师",
      "text": "那他一算账，是不是也好？"
    },
    {
      "time": 1072,
      "speaker": "教师",
      "text": "那如果说三号提这个九十九一零，这个方案能通过。"
    },
    {
      "time": 1077,
      "speaker": "教师",
      "text": "我号还有没有机会得？"
    },
    {
      "time": 1082,
      "speaker": "教师",
      "text": "那大家想想，那现在是什么呀？"
    },
    {
      "time": 1084,
      "speaker": "教师",
      "text": "我们再倒推一步，如果你是二号。"
    },
    {
      "time": 1092,
      "speaker": "教师",
      "text": "二号需要几张？"
    },
    {
      "time": 1095,
      "speaker": "教师",
      "text": "两张。"
    },
    {
      "time": 1098,
      "speaker": "教师",
      "text": "从三四五三十增，请两个人过来支持他，他应该找哪两个人。"
    },
    {
      "time": 1105,
      "speaker": "教师",
      "text": "是不是先找我？"
    },
    {
      "time": 1107,
      "speaker": "教师",
      "text": "说五号，别想你那一百个。"
    },
    {
      "time": 1110,
      "speaker": "教师",
      "text": "人家三号一题，九十九一零，这个方案就通过了。"
    },
    {
      "time": 1113,
      "speaker": "教师",
      "text": "在这个方案当中，你只能得到什么？"
    },
    {
      "time": 1117,
      "speaker": "教师",
      "text": "但你要支持我的话呢，我就给你什么。"
    },
    {
      "time": 1121,
      "speaker": "教师",
      "text": "然后，再。"
    },
    {
      "time": 1123,
      "speaker": "教师",
      "text": "拉拢四号，说，三号才给你，我给你。"
    },
    {
      "time": 1127,
      "speaker": "教师",
      "text": "用三颗钻石搞定了四号五号之后就不需要拉拢三号了。"
    },
    {
      "time": 1133,
      "speaker": "教师",
      "text": "自己可以拿多。"
    },
    {
      "time": 1138,
      "speaker": "教师",
      "text": "那，那，如果说二号。"
    },
    {
      "time": 1140,
      "speaker": "教师",
      "text": "的方案，能。"
    },
    {
      "time": 1142,
      "speaker": "教师",
      "text": "你，现在是。"
    },
    {
      "time": 1153,
      "speaker": "教师",
      "text": "是不是一号也是需要两票？"
    },
    {
      "time": 1155,
      "speaker": "教师",
      "text": "对。"
    },
    {
      "time": 1155,
      "speaker": "教师",
      "text": "他应该找哪俩？"
    },
    {
      "time": 1157,
      "speaker": "教师",
      "text": "首先找三号，然后是五号，先找三号，说三号别想你那九十。"
    },
    {
      "time": 1163,
      "speaker": "教师",
      "text": "人家二号一提九十七零二一就过了，你就是多少。"
    },
    {
      "time": 1167,
      "speaker": "教师",
      "text": "吧，你就是零了，你可以，你吃试，我给你。"
    },
    {
      "time": 1172,
      "speaker": "教师",
      "text": "五号。"
    },
    {
      "time": 1175,
      "speaker": "教师",
      "text": "号二，号四，号什么。"
    },
    {
      "time": 1177,
      "speaker": "教师",
      "text": "自己能拿。"
    },
    {
      "time": 1185,
      "speaker": "教师",
      "text": "大家都有手机，对。"
    },
    {
      "time": 1187,
      "speaker": "教师",
      "text": "掏出你的手机，把这道题问大模型看看，大模型给你答。"
    },
    {
      "time": 1192,
      "speaker": "教师",
      "text": "你可以问，豆包，你可以。"
    },
    {
      "time": 1194,
      "speaker": "教师",
      "text": "同一。"
    },
    {
      "time": 1196,
      "speaker": "教师",
      "text": "你也可以问， chat，gpt。"
    },
    {
      "time": 1199,
      "speaker": "教师",
      "text": "我想。"
    },
    {
      "time": 1203,
      "speaker": "教师",
      "text": "台机？"
    },
    {
      "time": 1204,
      "speaker": "教师",
      "text": "别，我不知道现在能。"
    },
    {
      "time": 1206,
      "speaker": "教师",
      "text": "这个，两年前， g还是。"
    },
    {
      "time": 1209,
      "speaker": "教师",
      "text": "四点零版本的时候它就不对，三点五更。"
    },
    {
      "time": 1214,
      "speaker": "教师",
      "text": "最新，我不知他。"
    },
    {
      "time": 1216,
      "speaker": "教师",
      "text": "然后， disic一上来，就。"
    },
    {
      "time": 1219,
      "speaker": "教师",
      "text": "百度的文心语。"
    },
    {
      "time": 1221,
      "speaker": "教师",
      "text": "一开始打不对，现在。"
    },
    {
      "time": 1224,
      "speaker": "教师",
      "text": "我们清华的质朴，青。"
    },
    {
      "time": 1226,
      "speaker": "教师",
      "text": "一开始打不对，现在也能。"
    },
    {
      "time": 1228,
      "speaker": "教师",
      "text": "豆豆。"
    },
    {
      "time": 1231,
      "speaker": "教师",
      "text": "差不多。"
    },
    {
      "time": 1232,
      "speaker": "教师",
      "text": "大家问一问，看看，大模型给你。"
    },
    {
      "time": 1259,
      "speaker": "教师",
      "text": "后来。"
    },
    {
      "time": 1260,
      "speaker": "教师",
      "text": "有有一些大模答案能给对他那个逻。"
    },
    {
      "time": 1279,
      "speaker": "教师",
      "text": "你问的是哪个？"
    },
    {
      "time": 1282,
      "speaker": "教师",
      "text": "打。"
    },
    {
      "time": 1286,
      "speaker": "教师",
      "text": "没太说，对。"
    },
    {
      "time": 1289,
      "speaker": "教师",
      "text": "有点。"
    },
    {
      "time": 1292,
      "speaker": "教师",
      "text": "最九零。"
    },
    {
      "time": 1298,
      "speaker": "教师",
      "text": "你也是问的？"
    },
    {
      "time": 1304,
      "speaker": "教师",
      "text": "给，给，给我，这个结论是一样。"
    },
    {
      "time": 1307,
      "speaker": "教师",
      "text": "你看，他推理，是不是一样。"
    },
    {
      "time": 1314,
      "speaker": "教师",
      "text": "大模。"
    },
    {
      "time": 1317,
      "speaker": "教师",
      "text": "他答案是，你为猜。"
    },
    {
      "time": 1323,
      "speaker": "教师",
      "text": "哦，现在这一版，这。"
    },
    {
      "time": 1325,
      "speaker": "教师",
      "text": "这一版。"
    },
    {
      "time": 1352,
      "speaker": "教师",
      "text": "他推理，是不是特绕，是吧。"
    },
    {
      "time": 1355,
      "speaker": "教师",
      "text": "它会消耗很长时间的推理，消耗很长时间的理。"
    },
    {
      "time": 1361,
      "speaker": "教师",
      "text": "所以我就发现，大模型做不一定得写。"
    },
    {
      "time": 1364,
      "speaker": "教师",
      "text": "像这种逆向推理题目就是它的一个。"
    },
    {
      "time": 1368,
      "speaker": "教师",
      "text": "多的时候，他打不打出。"
    },
    {
      "time": 1370,
      "speaker": "教师",
      "text": "你问的是？"
    },
    {
      "time": 1375,
      "speaker": "教师",
      "text": "包豆包的，这。"
    },
    {
      "time": 1378,
      "speaker": "教师",
      "text": "它是零，一，二零。"
    },
    {
      "time": 1432,
      "speaker": "教师",
      "text": "我们这个，这个。"
    },
    {
      "time": 1435,
      "speaker": "教师",
      "text": "接下来再大家再思考一个大模型会打不了。"
    },
    {
      "time": 1440,
      "speaker": "教师",
      "text": "你就想。"
    },
    {
      "time": 1442,
      "speaker": "教师",
      "text": "如。"
    },
    {
      "time": 1444,
      "speaker": "教师",
      "text": "你是一号海。"
    },
    {
      "time": 1446,
      "speaker": "教师",
      "text": "然后。"
    },
    {
      "time": 1447,
      "speaker": "教师",
      "text": "你面对这个问题的时候。"
    },
    {
      "time": 1449,
      "speaker": "教师",
      "text": "你学会了，那。"
    },
    {
      "time": 1452,
      "speaker": "教师",
      "text": "或者呢，你有大模型作为角色的辅助工具，大模型告诉你应该提这个什么呀。"
    },
    {
      "time": 1458,
      "speaker": "教师",
      "text": "九十七，零一，零二，这个方。"
    },
    {
      "time": 1461,
      "speaker": "教师",
      "text": "那如果你按照你的逆向推理的结果。"
    },
    {
      "time": 1465,
      "speaker": "教师",
      "text": "让大模型告诉你那个结果，一上来就把这个方案提出来。"
    },
    {
      "time": 1470,
      "speaker": "教师",
      "text": "大家觉得一号所提的这个方案，通过的可能性有多？"
    },
    {
      "time": 1480,
      "speaker": "教师",
      "text": "就是你，你是一号是吧，你聪明决顶，然后呢，你会逆向推理，越多行一上来就把这个方提出来了，或者你即使不聪明决定你有大模型做，为什么呀？"
    },
    {
      "time": 1490,
      "speaker": "教师",
      "text": "决策辅助是。"
    },
    {
      "time": 1492,
      "speaker": "教师",
      "text": "这个，他给你一个锦囊，妙。"
    },
    {
      "time": 1494,
      "speaker": "教师",
      "text": "然后。"
    },
    {
      "time": 1496,
      "speaker": "教师",
      "text": "相当你身边有个特别厉害的，这个什么呀，参谋一样，然后你把这。"
    },
    {
      "time": 1502,
      "speaker": "教师",
      "text": "哎呀，如果你一上来，提出来。"
    },
    {
      "time": 1505,
      "speaker": "教师",
      "text": "这个方案通过的可能。"
    },
    {
      "time": 1511,
      "speaker": "教师",
      "text": "你认为是？"
    },
    {
      "time": 1513,
      "speaker": "教师",
      "text": "为什？"
    },
    {
      "time": 1525,
      "speaker": "教师",
      "text": "所以这个就是什么呢？"
    },
    {
      "time": 1526,
      "speaker": "教师",
      "text": "这就是我们刚才给大家讲的，为什么讲蓄贯理。"
    },
    {
      "time": 1530,
      "speaker": "教师",
      "text": "是对人理性程度的一个更高。"
    },
    {
      "time": 1533,
      "speaker": "教师",
      "text": "但如果说你是一号的话，你有远见卓识是吧？"
    },
    {
      "time": 1537,
      "speaker": "教师",
      "text": "你通过逆向推理，想清二号会怎么办，想清三号怎么办，想清四怎么办。"
    },
    {
      "time": 1543,
      "speaker": "教师",
      "text": "你这个每一步是吧，每一步的立格据你看的很清楚。"
    },
    {
      "time": 1547,
      "speaker": "教师",
      "text": "那这个。"
    },
    {
      "time": 1548,
      "speaker": "教师",
      "text": "代表，在我们这里，代表你有血管理。"
    },
    {
      "time": 1552,
      "speaker": "教师",
      "text": "在现实生活中，代表。"
    },
    {
      "time": 1554,
      "speaker": "教师",
      "text": "在现实生活，就代表你很有。"
    },
    {
      "time": 1557,
      "speaker": "教师",
      "text": "就你能把未来的格局一步一步怎么。"
    },
    {
      "time": 1561,
      "speaker": "教师",
      "text": "那，这就，你非常有远。"
    },
    {
      "time": 1563,
      "speaker": "教师",
      "text": "但问题是，大家想在现实生活当。"
    },
    {
      "time": 1566,
      "speaker": "教师",
      "text": "有远见的人，往往是很。"
    },
    {
      "time": 1570,
      "speaker": "教师",
      "text": "我们每个人天天都是忙着自己眼前的事情是。"
    },
    {
      "time": 1574,
      "speaker": "教师",
      "text": "我们这。"
    },
    {
      "time": 1575,
      "speaker": "教师",
      "text": "经管学院的这个钱仪教授讲，说我们他就发现咱们清华的学。"
    },
    {
      "time": 1580,
      "speaker": "教师",
      "text": "三个字，这什么呀？"
    },
    {
      "time": 1584,
      "speaker": "教师",
      "text": "第一个忙，是。"
    },
    {
      "time": 1588,
      "speaker": "教师",
      "text": "第三个，茫茫然。"
    },
    {
      "time": 1592,
      "speaker": "教师",
      "text": "大大家天天被这个这这个老师的作业推着，是吧？"
    },
    {
      "time": 1596,
      "speaker": "教师",
      "text": "所以有时。"
    },
    {
      "time": 1598,
      "speaker": "教师",
      "text": "给大家布置作业多了吧，有点不忍心。"
    },
    {
      "time": 1600,
      "speaker": "教师",
      "text": "但是布置作业吧，就被其他老师给挤占了是吧？"
    },
    {
      "time": 1603,
      "speaker": "教师",
      "text": "大家不写博明作业，一定会写其他老师作业是。"
    },
    {
      "time": 1607,
      "speaker": "教师",
      "text": "所以这样一来的话呢，这个我希望大家课下按照自己的兴趣是吧，多一点自主的空间来。"
    },
    {
      "time": 1613,
      "speaker": "教师",
      "text": "这是我。"
    },
    {
      "time": 1614,
      "speaker": "教师",
      "text": "比较重要的一个理念是吧，要大学期间，你要去培养自己。"
    },
    {
      "time": 1620,
      "speaker": "教师",
      "text": "就是被老师们驱。"
    },
    {
      "time": 1624,
      "speaker": "教师",
      "text": "忙着完成眼前的作。"
    },
    {
      "time": 1627,
      "speaker": "教师",
      "text": "没有可能，没，没有多少时间静下心来。"
    },
    {
      "time": 1632,
      "speaker": "教师",
      "text": "哎，你像我们学生是这样社会上上班的人。"
    },
    {
      "time": 1636,
      "speaker": "教师",
      "text": "大家每天都背什么呀？"
    },
    {
      "time": 1637,
      "speaker": "教师",
      "text": "各。"
    },
    {
      "time": 1638,
      "speaker": "教师",
      "text": "眼前的事情，所。"
    },
    {
      "time": 1640,
      "speaker": "教师",
      "text": "所以说，大部分人来讲，是不会考虑。"
    },
    {
      "time": 1644,
      "speaker": "教师",
      "text": "而且，很多人也认为，我没有必要考虑。"
    },
    {
      "time": 1648,
      "speaker": "教师",
      "text": "前两年，在网上特别流行一个网络语。"
    },
    {
      "time": 1653,
      "speaker": "教师",
      "text": "叫什。"
    },
    {
      "time": 1654,
      "speaker": "教师",
      "text": "地。"
    },
    {
      "time": 1656,
      "speaker": "教师",
      "text": "不知道大家有没有听说？"
    },
    {
      "time": 1658,
      "speaker": "教师",
      "text": "什么叫地名？"
    },
    {
      "time": 1659,
      "speaker": "教师",
      "text": "海。"
    },
    {
      "time": 1660,
      "speaker": "教师",
      "text": "就是咱们大家都是吃地沟油的命，就不要操中南海的心了，是吧。"
    },
    {
      "time": 1665,
      "speaker": "教师",
      "text": "这个叫地名。"
    },
    {
      "time": 1667,
      "speaker": "教师",
      "text": "那，这个，虽然说是一个调侃的词。"
    },
    {
      "time": 1670,
      "speaker": "教师",
      "text": "或者一个讽刺的词，讽刺那些键盘侠，是吧。"
    },
    {
      "time": 1673,
      "speaker": "教师",
      "text": "天在那里讨论不干实际工作，天天讨论是国家大事，是吧。"
    },
    {
      "time": 1679,
      "speaker": "教师",
      "text": "这个。"
    },
    {
      "time": 1680,
      "speaker": "教师",
      "text": "这个词反映出来的，这。"
    },
    {
      "time": 1682,
      "speaker": "教师",
      "text": "我们年轻人的这个认知的心态，我觉得还是有点。"
    },
    {
      "time": 1687,
      "speaker": "教师",
      "text": "就是人无远虑，必有近忧，是吧？"
    },
    {
      "time": 1689,
      "speaker": "教师",
      "text": "所以有些时候我们还是需要。"
    },
    {
      "time": 1691,
      "speaker": "教师",
      "text": "脱。"
    },
    {
      "time": 1693,
      "speaker": "教师",
      "text": "虑一点，长。"
    },
    {
      "time": 1695,
      "speaker": "教师",
      "text": "那这样的话，你有一是让你有可能呢，让你从眼前碌是吧，摆脱出来，包括眼前那些焦虑，摆脱。"
    },
    {
      "time": 1705,
      "speaker": "教师",
      "text": "让你有一种方向感是吧？"
    },
    {
      "time": 1707,
      "speaker": "教师",
      "text": "让你可以这个对自己的工作生活更有主心是吧？"
    },
    {
      "time": 1712,
      "speaker": "教师",
      "text": "这是呃，一个原。"
    },
    {
      "time": 1713,
      "speaker": "教师",
      "text": "那另外一个呢？"
    },
    {
      "time": 1714,
      "speaker": "教师",
      "text": "就。"
    },
    {
      "time": 1716,
      "speaker": "教师",
      "text": "但就是我刚才给大家提到。"
    },
    {
      "time": 1718,
      "speaker": "教师",
      "text": "去。"
    },
    {
      "time": 1720,
      "speaker": "教师",
      "text": "去贯理性是对我们生活当中理性程度的一个更高的。"
    },
    {
      "time": 1726,
      "speaker": "教师",
      "text": "这个习惯，理性，并不是。"
    },
    {
      "time": 1729,
      "speaker": "教师",
      "text": "你天生就。"
    },
    {
      "time": 1731,
      "speaker": "教师",
      "text": "需要通过你在日常生活当中的思考。"
    },
    {
      "time": 1736,
      "speaker": "教师",
      "text": "这个思考是吧？"
    },
    {
      "time": 1738,
      "speaker": "教师",
      "text": "就是训练出。"
    },
    {
      "time": 1740,
      "speaker": "教师",
      "text": "说，你没有这个日常的训练的。"
    },
    {
      "time": 1742,
      "speaker": "教师",
      "text": "那你想你在校期间是吧？"
    },
    {
      "time": 1744,
      "speaker": "教师",
      "text": "你不去思考这些事情，到你参加工作，你更没有机会去思考。"
    },
    {
      "time": 1749,
      "speaker": "教师",
      "text": "而且，不见得。"
    },
    {
      "time": 1751,
      "speaker": "教师",
      "text": "所以。"
    },
    {
      "time": 1752,
      "speaker": "教师",
      "text": "去。"
    },
    {
      "time": 1753,
      "speaker": "教师",
      "text": "培养我们远见卓识的一个非常重。"
    },
    {
      "time": 1759,
      "speaker": "教师",
      "text": "尽管我们教科书上不会讲这个作用，但是这个我，我们理解这个概念呢，它。"
    },
    {
      "time": 1766,
      "speaker": "教师",
      "text": "形成的话，你自然而然会得出。"
    },
    {
      "time": 1771,
      "speaker": "教师",
      "text": "说这一来的话，大家想想那如果说血贯理性，在我们生活当中只有。"
    },
    {
      "time": 1777,
      "speaker": "教师",
      "text": "一些人在一些情况下才有，其他人没有的。"
    },
    {
      "time": 1780,
      "speaker": "教师",
      "text": "或只有你有远见，别人没有远见的。"
    },
    {
      "time": 1783,
      "speaker": "教师",
      "text": "那这个时候呢，在一个人群，当。"
    },
    {
      "time": 1786,
      "speaker": "教师",
      "text": "你可能就是扮一个孤独的智者，是吧。"
    },
    {
      "time": 1790,
      "speaker": "教师",
      "text": "众人皆。"
    },
    {
      "time": 1794,
      "speaker": "教师",
      "text": "那你毒醒的后果是啥？"
    },
    {
      "time": 1797,
      "speaker": "教师",
      "text": "出事未结，胜先死。"
    },
    {
      "time": 1801,
      "speaker": "教师",
      "text": "当你当你是一个孤独的智者，当你特别有远见的时。"
    },
    {
      "time": 1805,
      "speaker": "教师",
      "text": "你的主的理念，是吧？"
    },
    {
      "time": 1808,
      "speaker": "教师",
      "text": "你的提出的方。"
    },
    {
      "time": 1809,
      "speaker": "教师",
      "text": "是，得不到大家理。"
    },
    {
      "time": 1812,
      "speaker": "教师",
      "text": "你会。"
    },
    {
      "time": 1814,
      "speaker": "教师",
      "text": "那得不到大家支持的话，大家就像这个一号，他提这个方案，九十七零一零二是吧。"
    },
    {
      "time": 1819,
      "speaker": "教师",
      "text": "那五号认为我以后能拿一百克，你现在给我两。"
    },
    {
      "time": 1824,
      "speaker": "教师",
      "text": "九号儿认为说我以后可以拿九十九，你现给我一。"
    },
    {
      "time": 1829,
      "speaker": "教师",
      "text": "一号，得不到大家同意，就。"
    },
    {
      "time": 1832,
      "speaker": "教师",
      "text": "所以这面的话，大家想想，当我们有。"
    },
    {
      "time": 1835,
      "speaker": "教师",
      "text": "先之名，有了远见，着手之。"
    },
    {
      "time": 1838,
      "speaker": "教师",
      "text": "其实，不应该着急把它。"
    },
    {
      "time": 1842,
      "speaker": "教师",
      "text": "你们看过一部电影，叫什么？"
    },
    {
      "time": 1844,
      "speaker": "教师",
      "text": "让子弹飞是吧？"
    },
    {
      "time": 1846,
      "speaker": "教师",
      "text": "就你有了远件着持之后呢，其实不应一上来就把这个方案提出来，你可以什么呀？"
    },
    {
      "time": 1852,
      "speaker": "教师",
      "text": "等唱。"
    },
    {
      "time": 1853,
      "speaker": "教师",
      "text": "当然也不是消极的坐在那里等，而是要去干。"
    },
    {
      "time": 1856,
      "speaker": "教师",
      "text": "学会通过沟通的方式，把你个人的远见卓识呢，要变成大家的。"
    },
    {
      "time": 1864,
      "speaker": "教师",
      "text": "你得让三号看明。"
    },
    {
      "time": 1866,
      "speaker": "教师",
      "text": "不接受你这个方案，他只能是。"
    },
    {
      "time": 1868,
      "speaker": "教师",
      "text": "你这让五号看明白，他不接受你这方案，他从的两个钻石只能变成一个。"
    },
    {
      "time": 1874,
      "speaker": "教师",
      "text": "说这样的话，你只有让每一个人都看清楚自己在未来利益格局当所处的。"
    },
    {
      "time": 1881,
      "speaker": "教师",
      "text": "他们才有，可。"
    },
    {
      "time": 1884,
      "speaker": "教师",
      "text": "所以说大家知道，就是说我们生活当。"
    },
    {
      "time": 1887,
      "speaker": "教师",
      "text": "沟通的。"
    },
    {
      "time": 1890,
      "speaker": "教师",
      "text": "因我们不一假证，大家理性程。"
    },
    {
      "time": 1893,
      "speaker": "教师",
      "text": "但是在现实生活中，大家的理性程度不一样，特别是到了蓄。"
    },
    {
      "time": 1897,
      "speaker": "教师",
      "text": "就换联系，是对理性的一个更高的。"
    },
    {
      "time": 1899,
      "speaker": "教师",
      "text": "要求你每一步能想明白，你能做到不？"
    },
    {
      "time": 1902,
      "speaker": "教师",
      "text": "不。"
    },
    {
      "time": 1903,
      "speaker": "教师",
      "text": "这个是生活，当时比较困。"
    },
    {
      "time": 1905,
      "speaker": "教师",
      "text": "所以这样的话，我们有了软件，主要学会去做沟通。"
    },
    {
      "time": 1910,
      "speaker": "教师",
      "text": "但是大沟通的时候，你会遇到什么问题。"
    },
    {
      "time": 1915,
      "speaker": "教师",
      "text": "假如说，大家想想这个局面，你是三。"
    },
    {
      "time": 1922,
      "speaker": "教师",
      "text": "三，四，五，只剩下你们三个。"
    },
    {
      "time": 1924,
      "speaker": "教师",
      "text": "然后呢，你看清这个。"
    },
    {
      "time": 3634,
      "speaker": "教师",
      "text": "对，卷子上的最后一项成绩呢，是大家 a四大的成绩。"
    },
    {
      "time": 3676,
      "speaker": "教师",
      "text": "九十。"
    },
    {
      "time": 3677,
      "speaker": "教师",
      "text": "哪出问题，哪回头，回头过来。"
    },
    {
      "time": 3709,
      "speaker": "教师",
      "text": "好，我们就开始上课。"
    },
    {
      "time": 3713,
      "speaker": "教师",
      "text": "刚才呢？"
    },
    {
      "time": 3714,
      "speaker": "教师",
      "text": "呃，刚才的那个无公博义是二个人是吧？"
    },
    {
      "time": 3718,
      "speaker": "教师",
      "text": "之间多。"
    },
    {
      "time": 3720,
      "speaker": "教师",
      "text": "电的一个。"
    },
    {
      "time": 3721,
      "speaker": "教师",
      "text": "那现在我们来看这个讲的呢，也是无功博。"
    },
    {
      "time": 3724,
      "speaker": "教师",
      "text": "但是，它是两个人之间的。"
    },
    {
      "time": 3727,
      "speaker": "教师",
      "text": "只不过这两人之间的博弈呢，它的这个回合比较多一些。"
    },
    {
      "time": 3732,
      "speaker": "教师",
      "text": "那我们通过逆向归纳，就是从最后一个举证人的角色节点出发。"
    },
    {
      "time": 3737,
      "speaker": "教师",
      "text": "它在最后这一点行动的逆向推里面从后向减减。"
    },
    {
      "time": 3742,
      "speaker": "教师",
      "text": "他选的 a的数是五，选择 d的数应该是什么呀？"
    },
    {
      "time": 3746,
      "speaker": "教师",
      "text": "是六。"
    },
    {
      "time": 3747,
      "speaker": "教师",
      "text": "所以他应会选假如在这地代表不合作的。"
    },
    {
      "time": 3750,
      "speaker": "教师",
      "text": "他在最后一次的博弈之中呢，一定会选择不合作，选择。"
    },
    {
      "time": 3756,
      "speaker": "教师",
      "text": "决阵二在这个角色节点行动的时候呢，他向前展望。"
    },
    {
      "time": 3761,
      "speaker": "教师",
      "text": "到了一，在，下一步，会选择。"
    },
    {
      "time": 3764,
      "speaker": "教师",
      "text": "这样的话，他选择 a的收益就是三。"
    },
    {
      "time": 3767,
      "speaker": "教师",
      "text": "而他自己选择地的收益就是什么呀。"
    },
    {
      "time": 3772,
      "speaker": "教师",
      "text": "所以说呢，他在这一步，会选择 d。"
    },
    {
      "time": 3775,
      "speaker": "教师",
      "text": "那这样的话，再往前倒退一下，绝 e在这里选择 a的话。"
    },
    {
      "time": 3780,
      "speaker": "教师",
      "text": "接下来，决二会选择 d，它的受益是。"
    },
    {
      "time": 3783,
      "speaker": "教师",
      "text": "但他如果自己直接选择 d的话，收益是。"
    },
    {
      "time": 3786,
      "speaker": "教师",
      "text": "所以，这样的话，他不会选的，一定。"
    },
    {
      "time": 3789,
      "speaker": "教师",
      "text": "再倒推到下。"
    },
    {
      "time": 3792,
      "speaker": "教师",
      "text": "阵二选择 a的话，一选择 d，重二的数益是。"
    },
    {
      "time": 3796,
      "speaker": "教师",
      "text": "但他如果自己选择 d的收益呢？"
    },
    {
      "time": 3798,
      "speaker": "教师",
      "text": "是一。"
    },
    {
      "time": 3799,
      "speaker": "教师",
      "text": "所以他一定会上来就选择 d，是吧？"
    },
    {
      "time": 3802,
      "speaker": "教师",
      "text": "在这他会选。"
    },
    {
      "time": 3803,
      "speaker": "教师",
      "text": "那。"
    },
    {
      "time": 3804,
      "speaker": "教师",
      "text": "选择 a的话呢，二选择 d，让它的数据变成零了，但它如果自己一上来选择 d的话，它的数据是。"
    },
    {
      "time": 3812,
      "speaker": "教师",
      "text": "所以，通过逆向推理。"
    },
    {
      "time": 3814,
      "speaker": "教师",
      "text": "a一上来，应该选择什么。"
    },
    {
      "time": 3817,
      "speaker": "教师",
      "text": "就选。"
    },
    {
      "time": 3818,
      "speaker": "教师",
      "text": "这是符合他的。"
    },
    {
      "time": 3822,
      "speaker": "教师",
      "text": "大家知道这个人之两人之间，多回合的这个博弈类似于什么呀。"
    },
    {
      "time": 3829,
      "speaker": "教师",
      "text": "类似于两人之间要建立起一个长久的博弈关系。"
    },
    {
      "time": 3835,
      "speaker": "教师",
      "text": "大家想想，如果两人之间要建立一个长久的博弈关。"
    },
    {
      "time": 3841,
      "speaker": "教师",
      "text": "如果。"
    },
    {
      "time": 3842,
      "speaker": "教师",
      "text": "你通过逆向推理，发现，最后一。"
    },
    {
      "time": 3846,
      "speaker": "教师",
      "text": "对方，一定。"
    },
    {
      "time": 3848,
      "speaker": "教师",
      "text": "这个背叛，是吧？"
    },
    {
      "time": 3850,
      "speaker": "教师",
      "text": "选择不合作的。"
    },
    {
      "time": 3852,
      "speaker": "教师",
      "text": "那你可能还不如这个逆向循环里高，你还不如一上来就选。"
    },
    {
      "time": 3858,
      "speaker": "教师",
      "text": "但是，大家想。"
    },
    {
      "time": 3863,
      "speaker": "教师",
      "text": "如果你是举众人。"
    },
    {
      "time": 3866,
      "speaker": "教师",
      "text": "众人。"
    },
    {
      "time": 3870,
      "speaker": "教师",
      "text": "你，如果你是，举。"
    },
    {
      "time": 3872,
      "speaker": "教师",
      "text": "看到了，举众人一。"
    },
    {
      "time": 3874,
      "speaker": "教师",
      "text": "你认为如果他是理性的，他应该选择 d。"
    },
    {
      "time": 3878,
      "speaker": "教师",
      "text": "结果，你现在看到，他没选的。"
    },
    {
      "time": 3881,
      "speaker": "教师",
      "text": "你看，他选的。"
    },
    {
      "time": 3886,
      "speaker": "教师",
      "text": "就是，如果你是局。"
    },
    {
      "time": 3889,
      "speaker": "教师",
      "text": "你本来认为，一是应该会选择？"
    },
    {
      "time": 3892,
      "speaker": "教师",
      "text": "d。"
    },
    {
      "time": 3893,
      "speaker": "教师",
      "text": "结果呢？"
    },
    {
      "time": 3894,
      "speaker": "教师",
      "text": "他没选的，他选的 a。"
    },
    {
      "time": 3897,
      "speaker": "教师",
      "text": "你会怎？"
    },
    {
      "time": 3900,
      "speaker": "教师",
      "text": "真的会选择。"
    },
    {
      "time": 3908,
      "speaker": "教师",
      "text": "再想，就是。"
    },
    {
      "time": 3910,
      "speaker": "教师",
      "text": "如果说，就是在这里，如果说这个众。"
    },
    {
      "time": 3915,
      "speaker": "教师",
      "text": "二，没选择 d，他选的。"
    },
    {
      "time": 3918,
      "speaker": "教师",
      "text": "选 a的话，如果你是一的话，你是选择 d呢还是选择 a。"
    },
    {
      "time": 3925,
      "speaker": "教师",
      "text": "这最近最近大家说这大到底想，我想给大家传递什么信息吧。"
    },
    {
      "time": 3931,
      "speaker": "教师",
      "text": "这是想给大家讲我们生活当中呢，有些时候对吧，有些时候呢，你可能会发现什么。"
    },
    {
      "time": 3940,
      "speaker": "教师",
      "text": "吃亏，就是。"
    },
    {
      "time": 3942,
      "speaker": "教师",
      "text": "什么叫吃过？"
    },
    {
      "time": 3942,
      "speaker": "教师",
      "text": "就是。"
    },
    {
      "time": 3943,
      "speaker": "教师",
      "text": "但想，如果说一上来，选择。"
    },
    {
      "time": 3947,
      "speaker": "教师",
      "text": "他的数据是一，对方的数据是零，这个我也结束了，没有下文。"
    },
    {
      "time": 3951,
      "speaker": "教师",
      "text": "两人也不会有任何联系了，对吧？"
    },
    {
      "time": 3954,
      "speaker": "教师",
      "text": "相当于两人之间没有建立一起重复博弈嘛，这个正是两人之间在多回合的。"
    },
    {
      "time": 3961,
      "speaker": "教师",
      "text": "就好像，两人没有什么关系了。"
    },
    {
      "time": 3963,
      "speaker": "教师",
      "text": "但是，在这种情况，如果说一。"
    },
    {
      "time": 3966,
      "speaker": "教师",
      "text": "放弃了选。"
    },
    {
      "time": 3968,
      "speaker": "教师",
      "text": "他选的 a。"
    },
    {
      "time": 3969,
      "speaker": "教师",
      "text": "他选择 a的话，相当于什么？"
    },
    {
      "time": 3974,
      "speaker": "教师",
      "text": "如果二选择 d的话，它的收益就会变成什么呀。"
    },
    {
      "time": 3979,
      "speaker": "教师",
      "text": "相当于给二提供了一个被次。"
    },
    {
      "time": 3984,
      "speaker": "教师",
      "text": "就我，选择。"
    },
    {
      "time": 3986,
      "speaker": "教师",
      "text": "那我选择信你一把，那这时候矩阵二会不会辜负他的情。"
    },
    {
      "time": 3995,
      "speaker": "教师",
      "text": "但如果大家说，哎，他是大家都是一系中人。"
    },
    {
      "time": 3998,
      "speaker": "教师",
      "text": "大家都是什么？"
    },
    {
      "time": 4000,
      "speaker": "教师",
      "text": "你信任我了，我也不能辜负你的信任，是吧？"
    },
    {
      "time": 4003,
      "speaker": "教师",
      "text": "但是这这个是讲的是一个什么？"
    },
    {
      "time": 4005,
      "speaker": "教师",
      "text": "讲义气的故事，我们现在讲大都还是经济人。"
    },
    {
      "time": 4008,
      "speaker": "教师",
      "text": "不考虑讲意，那如果说不考虑讲意义的话，大家如果不考虑讲意义的话，如果你是二的话，会不会选择。"
    },
    {
      "time": 4017,
      "speaker": "教师",
      "text": "也不见得会，为什么。"
    },
    {
      "time": 4020,
      "speaker": "教师",
      "text": "还会选 a，你选 a的想法是什？"
    },
    {
      "time": 4024,
      "speaker": "教师",
      "text": "你想放长线，掉。"
    },
    {
      "time": 4027,
      "speaker": "教师",
      "text": "就是说这家伙诶，这是不是他脑袋不太清楚？"
    },
    {
      "time": 4030,
      "speaker": "教师",
      "text": "如果他脑袋不太清楚的话，他 d在前面，他选择 a了，如果我再选择 a下，他有可能再选择，等到他再选择 a的时候，我那时候选择 d，我的数据可就大。"
    },
    {
      "time": 4043,
      "speaker": "教师",
      "text": "说，我们生活当中有，可。"
    },
    {
      "time": 4045,
      "speaker": "教师",
      "text": "对方或者是你也好，对方也有可能是半猪。"
    },
    {
      "time": 4051,
      "speaker": "教师",
      "text": "假装自己少了，吧唧的，是。"
    },
    {
      "time": 4053,
      "speaker": "教师",
      "text": "假装自己什么都不懂。"
    },
    {
      "time": 4056,
      "speaker": "教师",
      "text": "然后。"
    },
    {
      "time": 4058,
      "speaker": "教师",
      "text": "对方以为。"
    },
    {
      "time": 4060,
      "speaker": "教师",
      "text": "让对方以为他以后是。"
    },
    {
      "time": 4065,
      "speaker": "教师",
      "text": "再长一点，选择不合。"
    },
    {
      "time": 4067,
      "speaker": "教师",
      "text": "可以获益更大的话，那这样的话，你可能会诱使他继续选择。"
    },
    {
      "time": 4072,
      "speaker": "教师",
      "text": "大致我们生活当中。"
    },
    {
      "time": 4074,
      "speaker": "教师",
      "text": "说为什么有这么一句话，是吧，叫难得什么。"
    },
    {
      "time": 4080,
      "speaker": "教师",
      "text": "就是很多时候。"
    },
    {
      "time": 4082,
      "speaker": "教师",
      "text": "特别是，以后，大家走向领导岗位。"
    },
    {
      "time": 4084,
      "speaker": "教师",
      "text": "说，那你两只眼睛瞪的大大。"
    },
    {
      "time": 4087,
      "speaker": "教师",
      "text": "对手下干什么事情，你都明察秋。"
    },
    {
      "time": 4091,
      "speaker": "教师",
      "text": "眼睛里不揉。"
    },
    {
      "time": 4093,
      "speaker": "教师",
      "text": "那这样一来的话，你会发现我们就有另外一句话，那叫什么。"
    },
    {
      "time": 4099,
      "speaker": "教师",
      "text": "水至清，则无。"
    },
    {
      "time": 4101,
      "speaker": "教师",
      "text": "人至，察，则无。"
    },
    {
      "time": 4104,
      "speaker": "教师",
      "text": "但这个逻辑。"
    },
    {
      "time": 4116,
      "speaker": "教师",
      "text": "大家知道，他的本意，不是徒。"
    },
    {
      "time": 4119,
      "speaker": "教师",
      "text": "这是双人。"
    },
    {
      "time": 4121,
      "speaker": "教师",
      "text": "加一个走字是什么意？"
    },
    {
      "time": 4124,
      "speaker": "教师",
      "text": "你在前面走，后面有很多人跟着你。"
    },
    {
      "time": 4126,
      "speaker": "教师",
      "text": "这图，它的本应是追。"
    },
    {
      "time": 4129,
      "speaker": "教师",
      "text": "那么什么意思呢？"
    },
    {
      "time": 4130,
      "speaker": "教师",
      "text": "就是说，如果你对你手下察的过于严格。"
    },
    {
      "time": 4134,
      "speaker": "教师",
      "text": "就没有。"
    },
    {
      "time": 4138,
      "speaker": "教师",
      "text": "西方呢，也有这么一个。"
    },
    {
      "time": 4142,
      "speaker": "教师",
      "text": "是领导的。"
    },
    {
      "time": 4146,
      "speaker": "教师",
      "text": "无知是领导的最好武器，不是说你领导是一个无知人。"
    },
    {
      "time": 4151,
      "speaker": "教师",
      "text": "而是，让你自己。"
    },
    {
      "time": 4153,
      "speaker": "教师",
      "text": "选择让自己保持在一个无知的状。"
    },
    {
      "time": 4157,
      "speaker": "教师",
      "text": "那为什么？"
    },
    {
      "time": 4158,
      "speaker": "教师",
      "text": "保持一个无知的状态下说我有些事情明明我可以查的一清二楚的，我故意选的不去查清楚，增一点，闭一点。"
    },
    {
      "time": 4167,
      "speaker": "教师",
      "text": "目的是为。"
    },
    {
      "time": 4169,
      "speaker": "教师",
      "text": "的。"
    },
    {
      "time": 4171,
      "speaker": "教师",
      "text": "你让对方在下一次进一步选择。"
    },
    {
      "time": 4178,
      "speaker": "教师",
      "text": "所我们大家看到在现实生活当中，而且呢，这个当然从纪律的角度来讲，从纪律角度来。"
    },
    {
      "time": 4184,
      "speaker": "教师",
      "text": "如果说，你考察的过于严格的话。"
    },
    {
      "time": 4187,
      "speaker": "教师",
      "text": "一般。"
    },
    {
      "time": 4188,
      "speaker": "教师",
      "text": "我们给别人这个，这是我们后面。"
    },
    {
      "time": 4191,
      "speaker": "教师",
      "text": "基地是，我们不。"
    },
    {
      "time": 4193,
      "speaker": "教师",
      "text": "这个要研究的，一个很重要的。"
    },
    {
      "time": 4196,
      "speaker": "教师",
      "text": "就是我们如何让人不撒谎，如何。"
    },
    {
      "time": 4201,
      "speaker": "教师",
      "text": "如何让人说实话，如何让人。"
    },
    {
      "time": 4205,
      "speaker": "教师",
      "text": "这个不用扬鞭自。"
    },
    {
      "time": 4208,
      "speaker": "教师",
      "text": "这是要进行。"
    },
    {
      "time": 4210,
      "speaker": "教师",
      "text": "所以激励机制的设计呢，是经济学当中一个非常重要的。"
    },
    {
      "time": 4216,
      "speaker": "教师",
      "text": "我们设计什么样的激励机？"
    },
    {
      "time": 4218,
      "speaker": "教师",
      "text": "让别人愿意主动地传递，真实的。"
    },
    {
      "time": 4220,
      "speaker": "教师",
      "text": "让你在看不见对方的行行为情况下，也不用面出问题。"
    },
    {
      "time": 4226,
      "speaker": "教师",
      "text": "就像我们老师希望看不见我们同学的情况下，课后也能认真的学习博弈论，是吧。"
    },
    {
      "time": 4232,
      "speaker": "教师",
      "text": "我还没给大上这个机制没给用，这个机制是激励大家吧。"
    },
    {
      "time": 4236,
      "speaker": "教师",
      "text": "但有些作业可可以起到一点纪励作。"
    },
    {
      "time": 4239,
      "speaker": "教师",
      "text": "什么意思呢？"
    },
    {
      "time": 4240,
      "speaker": "教师",
      "text": "就是说当我们去设计激励激励机制的时候呢，你会发现。"
    },
    {
      "time": 4245,
      "speaker": "教师",
      "text": "我们对别人，基地呢，有两。"
    },
    {
      "time": 4248,
      "speaker": "教师",
      "text": "哪两类？"
    },
    {
      "time": 4249,
      "speaker": "教师",
      "text": "伊利呢？"
    },
    {
      "time": 4250,
      "speaker": "教师",
      "text": "我们把它叫什。"
    },
    {
      "time": 4252,
      "speaker": "教师",
      "text": "一定是叫性。"
    },
    {
      "time": 4256,
      "speaker": "教师",
      "text": "另外一类呢，是叫隐。"
    },
    {
      "time": 4262,
      "speaker": "教师",
      "text": "什么是显性激励？"
    },
    {
      "time": 4263,
      "speaker": "教师",
      "text": "就是你认真工作。"
    },
    {
      "time": 4267,
      "speaker": "教师",
      "text": "取得业绩了是吧？"
    },
    {
      "time": 4268,
      "speaker": "教师",
      "text": "我到年里给你发年终奖。"
    },
    {
      "time": 4270,
      "speaker": "教师",
      "text": "这个呢，就叫。"
    },
    {
      "time": 4272,
      "speaker": "教师",
      "text": "每个月工资是多少？"
    },
    {
      "time": 4274,
      "speaker": "教师",
      "text": "加班给多少？"
    },
    {
      "time": 4276,
      "speaker": "教师",
      "text": "这个加班费是吧？"
    },
    {
      "time": 4277,
      "speaker": "教师",
      "text": "业绩好了给多少提成费，这些是写在劳动合同里边儿的，白纸黑字，看得见的，这个叫显。"
    },
    {
      "time": 4286,
      "speaker": "教师",
      "text": "显性激。"
    },
    {
      "time": 4287,
      "speaker": "教师",
      "text": "设计的好，当然能够激励大家好好。"
    },
    {
      "time": 4290,
      "speaker": "教师",
      "text": "但显性基地呢，也有一个缺。"
    },
    {
      "time": 4292,
      "speaker": "教师",
      "text": "什么？"
    },
    {
      "time": 4295,
      "speaker": "教师",
      "text": "就在员工看来，你只是。"
    },
    {
      "time": 4298,
      "speaker": "教师",
      "text": "把我应得的，给我。"
    },
    {
      "time": 4301,
      "speaker": "教师",
      "text": "那，我不觉得。"
    },
    {
      "time": 4304,
      "speaker": "教师",
      "text": "有机会跳槽，别人给我的更多，我可能就会跳槽了。"
    },
    {
      "time": 4309,
      "speaker": "教师",
      "text": "有机会闪人，我可能就闪。"
    },
    {
      "time": 4311,
      "speaker": "教师",
      "text": "我不会。"
    },
    {
      "time": 4314,
      "speaker": "教师",
      "text": "因为，我不觉。"
    },
    {
      "time": 4316,
      "speaker": "教师",
      "text": "我。"
    },
    {
      "time": 4319,
      "speaker": "教师",
      "text": "那是什？"
    },
    {
      "time": 4321,
      "speaker": "教师",
      "text": "性激励，就是。"
    },
    {
      "time": 4323,
      "speaker": "教师",
      "text": "这个东西是可以不？"
    },
    {
      "time": 4325,
      "speaker": "教师",
      "text": "但我现在。"
    },
    {
      "time": 4329,
      "speaker": "教师",
      "text": "那这样的话，你给他一个隐性激。"
    },
    {
      "time": 4331,
      "speaker": "教师",
      "text": "那么大，这带来的这个效果是。"
    },
    {
      "time": 4335,
      "speaker": "教师",
      "text": "带来的效果就是，那一旦是对方，他觉得他在那里得到了不仅他应得的，而且还得到了什么。"
    },
    {
      "time": 4345,
      "speaker": "教师",
      "text": "他好像不应该得到。"
    },
    {
      "time": 4347,
      "speaker": "教师",
      "text": "就是不是劳动合同中规定。"
    },
    {
      "time": 4350,
      "speaker": "教师",
      "text": "那自然而然就觉得，这是。"
    },
    {
      "time": 4354,
      "speaker": "教师",
      "text": "那比如说。"
    },
    {
      "time": 4356,
      "speaker": "教师",
      "text": "信任，大家知道，信任其实就是一种。"
    },
    {
      "time": 4361,
      "speaker": "教师",
      "text": "众。"
    },
    {
      "time": 4362,
      "speaker": "教师",
      "text": "本来是可以选。"
    },
    {
      "time": 4365,
      "speaker": "教师",
      "text": "我不用把权利，把什么东西转让给，比如说这个一是老板，二是职业经理人，是吧？"
    },
    {
      "time": 4372,
      "speaker": "教师",
      "text": "我可以把我权利收缩上来。"
    },
    {
      "time": 4374,
      "speaker": "教师",
      "text": "我不用给你。"
    },
    {
      "time": 4376,
      "speaker": "教师",
      "text": "但是我现在信任你，我给你非常大的。"
    },
    {
      "time": 4380,
      "speaker": "教师",
      "text": "超过。"
    },
    {
      "time": 4382,
      "speaker": "教师",
      "text": "或者，给你带来一些额外的。"
    },
    {
      "time": 4384,
      "speaker": "教师",
      "text": "那，这样的。"
    },
    {
      "time": 4385,
      "speaker": "教师",
      "text": "证。"
    },
    {
      "time": 4387,
      "speaker": "教师",
      "text": "如果，他选择辜负了对方的任。"
    },
    {
      "time": 4389,
      "speaker": "教师",
      "text": "是能背视对方，是能够获得收益，但是后面。"
    },
    {
      "time": 4394,
      "speaker": "教师",
      "text": "但他如果说，继续怎么尊重这个人。"
    },
    {
      "time": 4397,
      "speaker": "教师",
      "text": "那决众容意继续选择信任双方呢？"
    },
    {
      "time": 4400,
      "speaker": "教师",
      "text": "即使到这一步的话，也比一开始。"
    },
    {
      "time": 4404,
      "speaker": "教师",
      "text": "从这个角度来讲的话，大家知道就是隐性激励。"
    },
    {
      "time": 4407,
      "speaker": "教师",
      "text": "我们生活当中的隐性机。"
    },
    {
      "time": 4412,
      "speaker": "教师",
      "text": "比较长的关系当中的一种。"
    },
    {
      "time": 4417,
      "speaker": "教师",
      "text": "比如说，我们职业生。"
    },
    {
      "time": 4418,
      "speaker": "教师",
      "text": "你在一个企业里，我们大家在一个大学里面，是吧。"
    },
    {
      "time": 4422,
      "speaker": "教师",
      "text": "那么，如果他能得到隐性。"
    },
    {
      "time": 4425,
      "speaker": "教师",
      "text": "你会发现，其实显性机里，有时。"
    },
    {
      "time": 4428,
      "speaker": "教师",
      "text": "给我们当老师的。"
    },
    {
      "time": 4429,
      "speaker": "教师",
      "text": "就如果说你能够通过教学也好，科研也好，获得同学们，老师们，同事们对你的喜爱，即使可能收入不高，你可能也愿意什么。"
    },
    {
      "time": 4440,
      "speaker": "教师",
      "text": "这是隐性激励的。"
    },
    {
      "time": 4443,
      "speaker": "教师",
      "text": "那所以说在这个上来讲的话呢，在一个长期的有重复性质的博弈当中呢。"
    },
    {
      "time": 4448,
      "speaker": "教师",
      "text": "性激励带来对这个合作关系带来的这个影。"
    },
    {
      "time": 4454,
      "speaker": "教师",
      "text": "所以说，这里面就需要大家学会什么。"
    },
    {
      "time": 4458,
      "speaker": "教师",
      "text": "这个包括，比如说我们是师生关系是吧？"
    },
    {
      "time": 4461,
      "speaker": "教师",
      "text": "同学关。"
    },
    {
      "time": 4463,
      "speaker": "教师",
      "text": "这个以后大家工作当中是吧，这个工作关系，工作当中和同事和领导是吧。"
    },
    {
      "time": 4469,
      "speaker": "教师",
      "text": "或者，我们结婚之后，夫妻关。"
    },
    {
      "time": 4472,
      "speaker": "教师",
      "text": "都是一个比较长时段。"
    },
    {
      "time": 4476,
      "speaker": "教师",
      "text": "那么在这种长时段的博弈关系当中呢，我们是要。"
    },
    {
      "time": 4480,
      "speaker": "教师",
      "text": "对方，学会。"
    },
    {
      "time": 4484,
      "speaker": "教师",
      "text": "包括我们的子女。"
    },
    {
      "time": 4486,
      "speaker": "教师",
      "text": "其实，也是需要有一。"
    },
    {
      "time": 4490,
      "speaker": "教师",
      "text": "哎，就像我们现在这。"
    },
    {
      "time": 4492,
      "speaker": "教师",
      "text": "小孩有时上小学，我就觉得他们这力有点问题，他的激力都是显。"
    },
    {
      "time": 4498,
      "speaker": "教师",
      "text": "那表现多。"
    },
    {
      "time": 4500,
      "speaker": "教师",
      "text": "积攒一个小红花，接里给我多少个小红花，能换一个什么东西。"
    },
    {
      "time": 4504,
      "speaker": "教师",
      "text": "这个完全是这，这样的话就培养不出这个内。"
    },
    {
      "time": 4508,
      "speaker": "教师",
      "text": "隐性积的时间长，是对孩子成长。"
    },
    {
      "time": 4511,
      "speaker": "教师",
      "text": "是能够让他产生内。"
    },
    {
      "time": 4514,
      "speaker": "教师",
      "text": "产生追爱好是吧，因为他那个回馈是来。"
    },
    {
      "time": 4518,
      "speaker": "教师",
      "text": "所以从这个角度来讲的话呢，就是说我们大家要知道从这个例子。"
    },
    {
      "time": 4523,
      "speaker": "教师",
      "text": "提醒大家，就是我们要。"
    },
    {
      "time": 4525,
      "speaker": "教师",
      "text": "那但是你会发现呢，血管理性是不考虑。"
    },
    {
      "time": 4529,
      "speaker": "教师",
      "text": "器，管理性。"
    },
    {
      "time": 4531,
      "speaker": "教师",
      "text": "所以，这。"
    },
    {
      "time": 4532,
      "speaker": "教师",
      "text": "为什么阶段越多，逆向归纳越难以依赖？"
    },
    {
      "time": 4536,
      "speaker": "教师",
      "text": "因为逆向归纳它体现是序理。"
    },
    {
      "time": 4538,
      "speaker": "教师",
      "text": "但是呢，生活当中很多时候，特别是在刚才提到。"
    },
    {
      "time": 4543,
      "speaker": "教师",
      "text": "阶段越多，从博弈阶段越多，代表一个长期关系的时候呢？"
    },
    {
      "time": 4548,
      "speaker": "教师",
      "text": "在这个关系当中，我们往往除了显性，往往还靠性激。"
    },
    {
      "time": 4552,
      "speaker": "教师",
      "text": "来维持一。"
    },
    {
      "time": 4557,
      "speaker": "教师",
      "text": "举证人一选 a，相当于是给二。"
    },
    {
      "time": 4561,
      "speaker": "教师",
      "text": "这样的话，如果是尊重，这。"
    },
    {
      "time": 4564,
      "speaker": "教师",
      "text": "双的，合。"
    },
    {
      "time": 4567,
      "speaker": "教师",
      "text": "好，那这是我们把这个博弈，这个逆向归纳呢，它的局限给大家做一点。"
    },
    {
      "time": 4574,
      "speaker": "教师",
      "text": "结合我们生活，当。"
    },
    {
      "time": 4575,
      "speaker": "教师",
      "text": "场。"
    },
    {
      "time": 4577,
      "speaker": "教师",
      "text": "那针对这种这个局限，怎怎么去解决它。"
    },
    {
      "time": 4581,
      "speaker": "教师",
      "text": "我们这里就给大家要介绍呢，一九九四年是另外一位获得诺尔尔经济学奖的德国的数学家。"
    },
    {
      "time": 4589,
      "speaker": "教师",
      "text": "泽尔滕教授提出来的，一个，叫博。"
    },
    {
      "time": 4592,
      "speaker": "教师",
      "text": "今年，那。"
    },
    {
      "time": 4595,
      "speaker": "教师",
      "text": "因为我们可以看到逆向归纳呢，它适合在。"
    },
    {
      "time": 4601,
      "speaker": "教师",
      "text": "有限博一。"
    },
    {
      "time": 4603,
      "speaker": "教师",
      "text": "那如果说一个。"
    },
    {
      "time": 4605,
      "speaker": "教师",
      "text": "它不是完美。"
    },
    {
      "time": 4608,
      "speaker": "教师",
      "text": "所以说，大家来看一下这个。"
    },
    {
      "time": 4610,
      "speaker": "教师",
      "text": "稍微跳一。"
    },
    {
      "time": 4612,
      "speaker": "教师",
      "text": "大家来。"
    },
    {
      "time": 4613,
      "speaker": "教师",
      "text": "这个博弈呢，我们可以看到它最大的特点是什。"
    },
    {
      "time": 4617,
      "speaker": "教师",
      "text": "最大的特点，是，到最后的时候。"
    },
    {
      "time": 4620,
      "speaker": "教师",
      "text": "我，进入第三阶段的。"
    },
    {
      "time": 4622,
      "speaker": "教师",
      "text": "举重，一和二同。"
    },
    {
      "time": 4626,
      "speaker": "教师",
      "text": "那么，它们同时行。"
    },
    {
      "time": 4628,
      "speaker": "教师",
      "text": "这个。"
    },
    {
      "time": 4630,
      "speaker": "教师",
      "text": "你这个序贯理性用逆向归纳，你怎么，你怎么到底是从这个节点开始推，还是从这个节点开始推吧。"
    },
    {
      "time": 4637,
      "speaker": "教师",
      "text": "那这个就不太不太用刚才所讲的这个。"
    },
    {
      "time": 4641,
      "speaker": "教师",
      "text": "因为这个博弈同时行，就是代表一个部。"
    },
    {
      "time": 4644,
      "speaker": "教师",
      "text": "我就觉得，不知道，对方干。"
    },
    {
      "time": 4647,
      "speaker": "教师",
      "text": "咱就没办法用逆向归。"
    },
    {
      "time": 4650,
      "speaker": "教师",
      "text": "那怎么？"
    },
    {
      "time": 4651,
      "speaker": "教师",
      "text": "周成教授提出来呢，他说呢，习贯理性。"
    },
    {
      "time": 4656,
      "speaker": "教师",
      "text": "其实，体现的是。"
    },
    {
      "time": 4659,
      "speaker": "教师",
      "text": "体现的是，一个人在做决策的时候。"
    },
    {
      "time": 4662,
      "speaker": "教师",
      "text": "不管事前制定的行动计划，如。"
    },
    {
      "time": 4666,
      "speaker": "教师",
      "text": "他在博弈过程当中呢，都会根据眼前的情。"
    },
    {
      "time": 4670,
      "speaker": "教师",
      "text": "做出。"
    },
    {
      "time": 4673,
      "speaker": "教师",
      "text": "就是如果用我们中国一，过去古人讲的一句话来讲是。"
    },
    {
      "time": 4678,
      "speaker": "教师",
      "text": "就是降在。"
    },
    {
      "time": 4683,
      "speaker": "教师",
      "text": "就是说呢，是事先制定好的行动。"
    },
    {
      "time": 4686,
      "speaker": "教师",
      "text": "但你在外遇到真实的情形，需要做灵活变通的时候呢？"
    },
    {
      "time": 4691,
      "speaker": "教师",
      "text": "你应该是讲。"
    },
    {
      "time": 4694,
      "speaker": "教师",
      "text": "不能是没守成规是吧，还按照原来计划。"
    },
    {
      "time": 4698,
      "speaker": "教师",
      "text": "也就众人他是要根据演博弈当中实际发生的情。"
    },
    {
      "time": 4704,
      "speaker": "教师",
      "text": "来寻求一个最。"
    },
    {
      "time": 4707,
      "speaker": "教师",
      "text": "那这样的话呢，这里边我们就要考虑是群众在国当中他怎么去刻画他面。"
    },
    {
      "time": 4714,
      "speaker": "教师",
      "text": "其实你会发现刻画面临情形的途径办法是什么。"
    },
    {
      "time": 4719,
      "speaker": "教师",
      "text": "我们就认为，在是一个新的情形下，是一个特定情形下进行的。"
    },
    {
      "time": 4726,
      "speaker": "教师",
      "text": "这个只不过这个博是原来博弈里面的一个。"
    },
    {
      "time": 4731,
      "speaker": "教师",
      "text": "所以这样的话，它就强调呢，可以使用博这个概。"
    },
    {
      "time": 4737,
      "speaker": "教师",
      "text": "众人在博弈当中，所面临。"
    },
    {
      "time": 4740,
      "speaker": "教师",
      "text": "那什么是子博弈呢？"
    },
    {
      "time": 4742,
      "speaker": "教师",
      "text": "它是要求大家来看一下，是单节点的信。"
    },
    {
      "time": 4746,
      "speaker": "教师",
      "text": "保留原有博弈结构的一。"
    },
    {
      "time": 4751,
      "speaker": "教师",
      "text": "首先，它是原有博弈的一个。"
    },
    {
      "time": 4754,
      "speaker": "教师",
      "text": "但是呢，这个部分。"
    },
    {
      "time": 4756,
      "speaker": "教师",
      "text": "它是从单。"
    },
    {
      "time": 4759,
      "speaker": "教师",
      "text": "我们大家来看一下，比如说这个。"
    },
    {
      "time": 4763,
      "speaker": "教师",
      "text": "这边靠左边那个博弈呢，就是一个。"
    },
    {
      "time": 4767,
      "speaker": "教师",
      "text": "整个原有的。"
    },
    {
      "time": 4769,
      "speaker": "教师",
      "text": "他总共有几个紫博耶？"
    },
    {
      "time": 4771,
      "speaker": "教师",
      "text": "按照此博弈的定义，是从单节点的信息出发，保留原有的博弈结构，是吧。"
    },
    {
      "time": 4778,
      "speaker": "教师",
      "text": "那从这个节点出发，这是一个单节点。"
    },
    {
      "time": 4781,
      "speaker": "教师",
      "text": "然后保原有的信息结构，对应的形成最博也在。"
    },
    {
      "time": 4787,
      "speaker": "教师",
      "text": "第二个博弈呢，就是从举重二的决策节点出发。"
    },
    {
      "time": 4791,
      "speaker": "教师",
      "text": "保留原有的博弈结。"
    },
    {
      "time": 4793,
      "speaker": "教师",
      "text": "保留保，也就是下面也要保留进来上面这个。"
    },
    {
      "time": 4797,
      "speaker": "教师",
      "text": "第二。"
    },
    {
      "time": 4798,
      "speaker": "教师",
      "text": "但是，他自。"
    },
    {
      "time": 4800,
      "speaker": "教师",
      "text": "节点，出发，也是。"
    },
    {
      "time": 4801,
      "speaker": "教师",
      "text": "但是，这个是它。"
    },
    {
      "time": 4803,
      "speaker": "教师",
      "text": "那甄子博也有。"
    },
    {
      "time": 4806,
      "speaker": "教师",
      "text": "所以这样的话，我们说呢，就可以找出这个博。"
    },
    {
      "time": 4810,
      "speaker": "教师",
      "text": "我一。"
    },
    {
      "time": 4812,
      "speaker": "教师",
      "text": "那在这个里边，就是这个两个。"
    },
    {
      "time": 4816,
      "speaker": "教师",
      "text": "就。"
    },
    {
      "time": 4817,
      "speaker": "教师",
      "text": "两个，都是他原有博。"
    },
    {
      "time": 4820,
      "speaker": "教师",
      "text": "那有了这样一个死博弈。"
    },
    {
      "time": 4823,
      "speaker": "教师",
      "text": "概念之后的话呢，我们就可以什。"
    },
    {
      "time": 4826,
      "speaker": "教师",
      "text": "引入一个新的概。"
    },
    {
      "time": 4828,
      "speaker": "教师",
      "text": "叫做此博弈，精炼纳时均。"
    },
    {
      "time": 4831,
      "speaker": "教师",
      "text": "去，来，刻画。"
    },
    {
      "time": 4834,
      "speaker": "教师",
      "text": "举证人在博上的行动。"
    },
    {
      "time": 4840,
      "speaker": "教师",
      "text": "那具体来讲，什么是子博弈？"
    },
    {
      "time": 4842,
      "speaker": "教师",
      "text": "今天那是均衡的，大家来看它的定义。"
    },
    {
      "time": 4846,
      "speaker": "教师",
      "text": "他是说呢，如果某一个策略组合。"
    },
    {
      "time": 4850,
      "speaker": "教师",
      "text": "一个动态博弈当中，或者在一个困难式博弈当。"
    },
    {
      "time": 4854,
      "speaker": "教师",
      "text": "这个策略组合呢，它在每一个。"
    },
    {
      "time": 4860,
      "speaker": "教师",
      "text": "这上面对应的策略组。"
    },
    {
      "time": 4863,
      "speaker": "教师",
      "text": "构成一。"
    },
    {
      "time": 4866,
      "speaker": "教师",
      "text": "那，大家来看。"
    },
    {
      "time": 4868,
      "speaker": "教师",
      "text": "如果回到刚才这个图的话。"
    },
    {
      "time": 4870,
      "speaker": "教师",
      "text": "如果一个博的这个博弈如果这个博弈呢。"
    },
    {
      "time": 4875,
      "speaker": "教师",
      "text": "那是均衡某一个组合。"
    },
    {
      "time": 4878,
      "speaker": "教师",
      "text": "在每一个子博上，他有两个。"
    },
    {
      "time": 4882,
      "speaker": "教师",
      "text": "它的每一个对应。"
    },
    {
      "time": 4885,
      "speaker": "教师",
      "text": "对应的策略组合，都构成。"
    },
    {
      "time": 4888,
      "speaker": "教师",
      "text": "相应此博弈的。"
    },
    {
      "time": 4891,
      "speaker": "教师",
      "text": "那我就说，那原有的这个，那是均。"
    },
    {
      "time": 4893,
      "speaker": "教师",
      "text": "就称为，是叫博面。"
    },
    {
      "time": 4898,
      "speaker": "教师",
      "text": "换句话。"
    },
    {
      "time": 4900,
      "speaker": "教师",
      "text": "博侵那时进行，首先是有博的一个。"
    },
    {
      "time": 4904,
      "speaker": "教师",
      "text": "但是这个纳时均合呢，它里边对应的策略。"
    },
    {
      "time": 4908,
      "speaker": "教师",
      "text": "相应的，每一个博。"
    },
    {
      "time": 4912,
      "speaker": "教师",
      "text": "都可以形成对应的纳税。"
    },
    {
      "time": 4915,
      "speaker": "教师",
      "text": "对应怎么？"
    },
    {
      "time": 4917,
      "speaker": "教师",
      "text": "那这个呢，大家知道，这。"
    },
    {
      "time": 4920,
      "speaker": "教师",
      "text": "听上去有点绕，我们还是通过举个例子来给大家说。"
    },
    {
      "time": 4924,
      "speaker": "教师",
      "text": "你比说，这是前面上节给大家讲的这个。"
    },
    {
      "time": 4928,
      "speaker": "教师",
      "text": "博。"
    },
    {
      "time": 4930,
      "speaker": "教师",
      "text": "挑战，博弈呢，他有两个大师军。"
    },
    {
      "time": 4933,
      "speaker": "教师",
      "text": "一个是进来容纳，这是一个纳税。"
    },
    {
      "time": 4936,
      "speaker": "教师",
      "text": "另外一个是不进来选择抗中是一个大。"
    },
    {
      "time": 4940,
      "speaker": "教师",
      "text": "那当然了，这个博弈呢，它有只有一个子博弈，是吧？"
    },
    {
      "time": 4943,
      "speaker": "教师",
      "text": "子博弈是从这个在位者出发，是选择容纳还子，选择抗。"
    },
    {
      "time": 4948,
      "speaker": "教师",
      "text": "但是，这个。"
    },
    {
      "time": 4950,
      "speaker": "教师",
      "text": "一个举。"
    },
    {
      "time": 4953,
      "speaker": "教师",
      "text": "大家看那个紫博弈的定义，它是有从原有博弈出发。"
    },
    {
      "time": 4958,
      "speaker": "教师",
      "text": "从单从在它是原有的这个部分，但是它是从什么呀？"
    },
    {
      "time": 4961,
      "speaker": "教师",
      "text": "单节类型出。"
    },
    {
      "time": 4962,
      "speaker": "教师",
      "text": "这个。"
    },
    {
      "time": 4964,
      "speaker": "教师",
      "text": "所大家知道这个单人的决策，因为它是原有博的一个部分，所以我们也可以把它称为是一个。"
    },
    {
      "time": 4972,
      "speaker": "教师",
      "text": "好了，在这个子博意上。"
    },
    {
      "time": 4974,
      "speaker": "教师",
      "text": "徐州人的最优选择，应该是选择什么？"
    },
    {
      "time": 4980,
      "speaker": "教师",
      "text": "奥特，他那个奥特。"
    },
    {
      "time": 4982,
      "speaker": "教师",
      "text": "发由在这个紫博上没有构成一个最佳。"
    },
    {
      "time": 4986,
      "speaker": "教师",
      "text": "所以说呢，这个纳税均衡，它是整个的纳税均。"
    },
    {
      "time": 4990,
      "speaker": "教师",
      "text": "但在相博弈上，没有。"
    },
    {
      "time": 4995,
      "speaker": "教师",
      "text": "所以，它就不是一个博弈经。"
    },
    {
      "time": 5000,
      "speaker": "教师",
      "text": "进入容纳就构成了，是吧？"
    },
    {
      "time": 5003,
      "speaker": "教师",
      "text": "为什么呢？"
    },
    {
      "time": 5004,
      "speaker": "教师",
      "text": "因为进入纳不是，不仅是原来整个保量大是均衡，它在这个子博弈上。"
    },
    {
      "time": 5009,
      "speaker": "教师",
      "text": "规定的最优策略是容纳，他确实会。"
    },
    {
      "time": 5045,
      "speaker": "教师",
      "text": "情。"
    },
    {
      "time": 5046,
      "speaker": "教师",
      "text": "自博弈经纳是均衡和逆向归纳求解，是完全一。"
    },
    {
      "time": 5051,
      "speaker": "教师",
      "text": "不一样的是，在什么情况。"
    },
    {
      "time": 5053,
      "speaker": "教师",
      "text": "不一样。"
    },
    {
      "time": 5054,
      "speaker": "教师",
      "text": "当最后一个子。"
    },
    {
      "time": 5056,
      "speaker": "教师",
      "text": "他不是一个什么。"
    },
    {
      "time": 5059,
      "speaker": "教师",
      "text": "最后一个博，它不是一个完美信息。"
    },
    {
      "time": 5063,
      "speaker": "教师",
      "text": "比。"
    },
    {
      "time": 5064,
      "speaker": "教师",
      "text": "这个大家看这个从这个节单单节的出发，那这两个节点属于同一个。"
    },
    {
      "time": 5070,
      "speaker": "教师",
      "text": "从这个地方出发不了，只能从。"
    },
    {
      "time": 5073,
      "speaker": "教师",
      "text": "所以你会发现这个博弈总共是有几个。"
    },
    {
      "time": 5078,
      "speaker": "教师",
      "text": "君子博弈就是两个，一个从这个节点出发，保留原有博弈结果下面。"
    },
    {
      "time": 5084,
      "speaker": "教师",
      "text": "然。"
    },
    {
      "time": 5086,
      "speaker": "教师",
      "text": "这个是从这个节点出发，这个。"
    },
    {
      "time": 5089,
      "speaker": "教师",
      "text": "博弈的。"
    },
    {
      "time": 5090,
      "speaker": "教师",
      "text": "那我们求什么？"
    },
    {
      "time": 5092,
      "speaker": "教师",
      "text": "我们求这个博弈的博弈纳时均衡怎么求。"
    },
    {
      "time": 5097,
      "speaker": "教师",
      "text": "那就是刚才讲，按照这个步骤来是。"
    },
    {
      "time": 5099,
      "speaker": "教师",
      "text": "那我就先求什么？"
    },
    {
      "time": 5101,
      "speaker": "教师",
      "text": "先求最后一个紫脖位上的。"
    },
    {
      "time": 5118,
      "speaker": "教师",
      "text": "哦，我们也这注意，它底层的逻辑还是一个逆向归纳逻辑，只不过呢，就是它还是倒叙思。"
    },
    {
      "time": 5125,
      "speaker": "教师",
      "text": "倒学思，我们就先求这个，我们把这个什么。"
    },
    {
      "time": 5129,
      "speaker": "教师",
      "text": "我们把这个，把这个叫子博弈三，把这个子博弈二，这个叫子博弈一，或者从那个开始出，就是呃，原有的这个博弈。"
    },
    {
      "time": 5141,
      "speaker": "教师",
      "text": "我们这个第一步，倒去考。"
    },
    {
      "time": 5144,
      "speaker": "教师",
      "text": "在这个。"
    },
    {
      "time": 5151,
      "speaker": "教师",
      "text": "在此，博一二，当。"
    },
    {
      "time": 5154,
      "speaker": "教师",
      "text": "就是这个博弈，从这个单节点信息出。"
    },
    {
      "time": 5157,
      "speaker": "教师",
      "text": "下面这个叫紫博一。"
    },
    {
      "time": 5159,
      "speaker": "教师",
      "text": "大家知道，他是一个什么？"
    },
    {
      "time": 5162,
      "speaker": "教师",
      "text": "它是一个双方同时行动的。"
    },
    {
      "time": 5165,
      "speaker": "教师",
      "text": "而且又是一个严格的什么严格竞争的零合。"
    },
    {
      "time": 5170,
      "speaker": "教师",
      "text": "所以说呢，您用眼睛一看。"
    },
    {
      "time": 5172,
      "speaker": "教师",
      "text": "所以这个在这个上面的，在这上面的这个纳税金。"
    },
    {
      "time": 5177,
      "speaker": "教师",
      "text": "就淄博一上，那吃，他一定。"
    },
    {
      "time": 5181,
      "speaker": "教师",
      "text": "混合策略。"
    },
    {
      "time": 5183,
      "speaker": "教师",
      "text": "混合策哪是均衡？"
    },
    {
      "time": 5184,
      "speaker": "教师",
      "text": "就第一个局中人，第一个局人选择的混合策略是。"
    },
    {
      "time": 5188,
      "speaker": "教师",
      "text": "二分之一，二分之一。"
    },
    {
      "time": 5190,
      "speaker": "教师",
      "text": "一人，也是二分之一。"
    },
    {
      "time": 5195,
      "speaker": "教师",
      "text": "好，那这样的话，我们先把这个紫博弈的那是均衡找出来了吧。"
    },
    {
      "time": 5201,
      "speaker": "教师",
      "text": "然后，我们倒。"
    },
    {
      "time": 5204,
      "speaker": "教师",
      "text": "接下来，是什？"
    },
    {
      "time": 5211,
      "speaker": "教师",
      "text": "注意一的是什么？"
    },
    {
      "time": 5213,
      "speaker": "教师",
      "text": "是从这个节。"
    },
    {
      "time": 5215,
      "speaker": "教师",
      "text": "从这这个节点。"
    },
    {
      "time": 5217,
      "speaker": "教师",
      "text": "保留下面整个。"
    },
    {
      "time": 5221,
      "speaker": "教师",
      "text": "那，这，这里边呢，重二。"
    },
    {
      "time": 5225,
      "speaker": "教师",
      "text": "它如果选择 l的话，它的数据是一是吧，如果选择 r，就进入下面这个。"
    },
    {
      "time": 5230,
      "speaker": "教师",
      "text": "下面这个博一大大家会使用混合策的混合色的预期数率是少。"
    },
    {
      "time": 5235,
      "speaker": "教师",
      "text": "是零。"
    },
    {
      "time": 5237,
      "speaker": "教师",
      "text": "他应该选。"
    },
    {
      "time": 5239,
      "speaker": "教师",
      "text": "就选 l。"
    },
    {
      "time": 5241,
      "speaker": "教师",
      "text": "所以说呢，这个在群众这个时候呢，这个子博是。"
    },
    {
      "time": 5248,
      "speaker": "教师",
      "text": "他的那是均衡是什么。"
    },
    {
      "time": 5250,
      "speaker": "教师",
      "text": "在这里，在这个子博弈里，举众人一。"
    },
    {
      "time": 5253,
      "speaker": "教师",
      "text": "在这里，还是选择混合策略。"
    },
    {
      "time": 5256,
      "speaker": "教师",
      "text": "一，还是选择混。"
    },
    {
      "time": 5258,
      "speaker": "教师",
      "text": "二分之一。"
    },
    {
      "time": 5260,
      "speaker": "教师",
      "text": "对，这时候，决对二很重要。"
    },
    {
      "time": 5264,
      "speaker": "教师",
      "text": "他的策略大家知道，他现在又是不是有两个。"
    },
    {
      "time": 5267,
      "speaker": "教师",
      "text": "第一个单阶段信息集，这是第二个信息集，这个信息包含两个角色。"
    },
    {
      "time": 5272,
      "speaker": "教师",
      "text": "他在第一个信息里选的是 l，对吧。"
    },
    {
      "time": 5275,
      "speaker": "教师",
      "text": "在电信息，这选的是。"
    },
    {
      "time": 5277,
      "speaker": "教师",
      "text": "二分之一，二分之一。"
    },
    {
      "time": 5279,
      "speaker": "教师",
      "text": "所以说第二个人的策略呢，我们应该把我这写成。"
    },
    {
      "time": 5284,
      "speaker": "教师",
      "text": "第，略。"
    },
    {
      "time": 5285,
      "speaker": "教师",
      "text": "应该写成举重是二的策略，在第一个信息节上选择。"
    },
    {
      "time": 5289,
      "speaker": "教师",
      "text": "在第二信息节上，选择的策略。"
    },
    {
      "time": 5296,
      "speaker": "教师",
      "text": "对，这是矩阵二的。"
    },
    {
      "time": 5299,
      "speaker": "教师",
      "text": "他在两个星期。"
    },
    {
      "time": 5301,
      "speaker": "教师",
      "text": "这是军一的策略，他。"
    },
    {
      "time": 5303,
      "speaker": "教师",
      "text": "一个信。"
    },
    {
      "time": 5305,
      "speaker": "教师",
      "text": "一个信，对一个。"
    },
    {
      "time": 5308,
      "speaker": "教师",
      "text": "写。"
    },
    {
      "time": 5310,
      "speaker": "教师",
      "text": "那这样的话，那我们就倒推到原有的。"
    },
    {
      "time": 5314,
      "speaker": "教师",
      "text": "整个的这个概。"
    },
    {
      "time": 5317,
      "speaker": "教师",
      "text": "原有的博弈，是。"
    },
    {
      "time": 5319,
      "speaker": "教师",
      "text": "盖。"
    },
    {
      "time": 5322,
      "speaker": "教师",
      "text": "然后，这个，那是军。"
    },
    {
      "time": 5325,
      "speaker": "教师",
      "text": "就是原有，活着，那是。"
    },
    {
      "time": 5327,
      "speaker": "教师",
      "text": "那再进一步倒推。"
    },
    {
      "time": 5329,
      "speaker": "教师",
      "text": "大，他上来到这儿的时候呢，人。"
    },
    {
      "time": 5332,
      "speaker": "教师",
      "text": "在这个决策节点上，他选什么。"
    },
    {
      "time": 5335,
      "speaker": "教师",
      "text": "他那。"
    },
    {
      "time": 5337,
      "speaker": "教师",
      "text": "矩阵二，那选的 l，它的受益是。"
    },
    {
      "time": 5339,
      "speaker": "教师",
      "text": "如果他一开始选 l的话呢，它的数据是二三米二号，它应该。"
    },
    {
      "time": 5346,
      "speaker": "教师",
      "text": "所以这个那时就写出来，应该写成什么。"
    },
    {
      "time": 5351,
      "speaker": "教师",
      "text": "举众一又现在到这个最上面这个决策节点的话，举中已有两个信息集了，第一个节点下面是什么呀？"
    },
    {
      "time": 5357,
      "speaker": "教师",
      "text": "第二个。"
    },
    {
      "time": 5359,
      "speaker": "教师",
      "text": "这是它的一个信息集。"
    },
    {
      "time": 5362,
      "speaker": "教师",
      "text": "这是他的。"
    },
    {
      "time": 5364,
      "speaker": "教师",
      "text": "那他在第二个信息里选的是混合策略，他在第一个信。"
    },
    {
      "time": 5367,
      "speaker": "教师",
      "text": "纯测的 r。"
    },
    {
      "time": 5369,
      "speaker": "教师",
      "text": "总没给他写成。"
    },
    {
      "time": 5371,
      "speaker": "教师",
      "text": "写成。"
    },
    {
      "time": 5372,
      "speaker": "教师",
      "text": "他的第一个信息集，选择的行动是。"
    },
    {
      "time": 5375,
      "speaker": "教师",
      "text": "在第二信息，选择混合策略二分之一。"
    },
    {
      "time": 5379,
      "speaker": "教师",
      "text": "所以，这个构成。"
    },
    {
      "time": 5381,
      "speaker": "教师",
      "text": "这个构成。"
    },
    {
      "time": 5383,
      "speaker": "教师",
      "text": "整个这个博位上的一个。"
    },
    {
      "time": 5386,
      "speaker": "教师",
      "text": "那对手的策。"
    },
    {
      "time": 5388,
      "speaker": "教师",
      "text": "刚才已经写出。"
    },
    {
      "time": 5389,
      "speaker": "教师",
      "text": "对，在第一个信息上，选择的是 l。"
    },
    {
      "time": 5392,
      "speaker": "教师",
      "text": "第条信息上，选的是混合策略，二分一。"
    },
    {
      "time": 5399,
      "speaker": "教师",
      "text": "那你现在求出来这个原有博弈的纳税金。"
    },
    {
      "time": 5403,
      "speaker": "教师",
      "text": "他既是原有。"
    },
    {
      "time": 5405,
      "speaker": "教师",
      "text": "同时，也是，也是这个。"
    },
    {
      "time": 5408,
      "speaker": "教师",
      "text": "博经。"
    },
    {
      "time": 5417,
      "speaker": "教师",
      "text": "所以这个呢，就是我们这。"
    },
    {
      "time": 5420,
      "speaker": "教师",
      "text": "我们把这。"
    },
    {
      "time": 5421,
      "speaker": "教师",
      "text": "呃，那实际上背后也是一个逆向观察逻辑，只不过呢，我们把这个逆向观察是从子模上。"
    },
    {
      "time": 5428,
      "speaker": "教师",
      "text": "先看这个。"
    },
    {
      "time": 5430,
      "speaker": "教师",
      "text": "再看这个字，我再看，最上。"
    },
    {
      "time": 5434,
      "speaker": "教师",
      "text": "那这个呢，是注意。"
    },
    {
      "time": 5436,
      "speaker": "教师",
      "text": "对于咱们本科同学来讲的。"
    },
    {
      "time": 5441,
      "speaker": "教师",
      "text": "求解此博弈，尽量纳时均和。"
    },
    {
      "time": 5443,
      "speaker": "教师",
      "text": "也是就像我们上天给大家所讲的求，混合三大是均衡是一样。"
    },
    {
      "time": 5448,
      "speaker": "教师",
      "text": "也是，咱们本科同学。"
    },
    {
      "time": 5450,
      "speaker": "教师",
      "text": "要，必备的。"
    },
    {
      "time": 5454,
      "speaker": "教师",
      "text": "就说你上完一学期课了，是吧？"
    },
    {
      "time": 5455,
      "speaker": "教师",
      "text": "让你求一个本科生，让你求一个自博一进，那时均衡，你不会求。"
    },
    {
      "time": 5460,
      "speaker": "教师",
      "text": "这个。"
    },
    {
      "time": 5463,
      "speaker": "教师",
      "text": "当然了，我们这个。"
    },
    {
      "time": 5465,
      "speaker": "教师",
      "text": "纳税均衡呢？"
    },
    {
      "time": 5466,
      "speaker": "教师",
      "text": "除了这个纳税均衡，是吧子博进纳税。"
    },
    {
      "time": 5469,
      "speaker": "教师",
      "text": "我们还有一个，叫贝斯纳。"
    },
    {
      "time": 5472,
      "speaker": "教师",
      "text": "还有个叫紫博也进来，那是进口，我记得我在。"
    },
    {
      "time": 5475,
      "speaker": "教师",
      "text": "前面一开始就给他。"
    },
    {
      "time": 5478,
      "speaker": "教师",
      "text": "我们本科生同学的话呢，最好，当然你四个大师均都。"
    },
    {
      "time": 5483,
      "speaker": "教师",
      "text": "对大家，低。"
    },
    {
      "time": 5487,
      "speaker": "教师",
      "text": "那是。"
    },
    {
      "time": 5489,
      "speaker": "教师",
      "text": "死博一，现在那是均衡，还有一个就。"
    },
    {
      "time": 5494,
      "speaker": "教师",
      "text": "大家都。"
    },
    {
      "time": 5496,
      "speaker": "教师",
      "text": "所以说呢，等到我们期末考试的时候。"
    },
    {
      "time": 5499,
      "speaker": "教师",
      "text": "这个求纳税均衡混合策略纳税均衡，纳税就包含混合策。"
    },
    {
      "time": 5504,
      "speaker": "教师",
      "text": "以那球，紫辈军。"
    },
    {
      "time": 5507,
      "speaker": "教师",
      "text": "球不也是，那是均衡呢？"
    },
    {
      "time": 5508,
      "speaker": "教师",
      "text": "是。"
    },
    {
      "time": 5511,
      "speaker": "教师",
      "text": "那这是所以大希望大家呢要把这个学会。"
    },
    {
      "time": 5516,
      "speaker": "教师",
      "text": "那接下来呢，我们这个。"
    },
    {
      "time": 5520,
      "speaker": "教师",
      "text": "我看，再给大家做一道题。"
    },
    {
      "time": 5525,
      "speaker": "教师",
      "text": "剔。"
    },
    {
      "time": 5528,
      "speaker": "教师",
      "text": "这个，我。"
    },
    {
      "time": 5540,
      "speaker": "教师",
      "text": "课上，还得让让大家。"
    },
    {
      "time": 5543,
      "speaker": "教师",
      "text": "我把这个题目稍改一下。"
    },
    {
      "time": 5546,
      "speaker": "教师",
      "text": "怎么？"
    },
    {
      "time": 5548,
      "speaker": "教师",
      "text": "就是大家这个已经看到这个课件了，对。"
    },
    {
      "time": 5552,
      "speaker": "教师",
      "text": "大家呢，把这两个节？"
    },
    {
      "time": 5554,
      "speaker": "教师",
      "text": "对，把这两个节点。"
    },
    {
      "time": 5556,
      "speaker": "教师",
      "text": "把这两个节点。"
    },
    {
      "time": 5560,
      "speaker": "教师",
      "text": "算了，我不让大家连。"
    },
    {
      "time": 5563,
      "speaker": "教师",
      "text": "大家用这个还是用逆向归纳，逆向归纳和紫博这个是一样的。"
    },
    {
      "time": 5567,
      "speaker": "教师",
      "text": "就是求，求出这个博弈的博弈经年那时。"
    },
    {
      "time": 5573,
      "speaker": "教师",
      "text": "不用反复提出下策来求。"
    },
    {
      "time": 5578,
      "speaker": "教师",
      "text": "就是让大家求这个博弈的博弈经年那时。"
    },
    {
      "time": 5582,
      "speaker": "教师",
      "text": "大家自己先在纸上先。"
    },
    {
      "time": 5585,
      "speaker": "教师",
      "text": "上，先做。"
    },
    {
      "time": 5586,
      "speaker": "教师",
      "text": "如果你做了半天做不出来的话，你。"
    },
    {
      "time": 5590,
      "speaker": "教师",
      "text": "你把这个拍个照片给大模型，让他帮你。"
    },
    {
      "time": 5593,
      "speaker": "教师",
      "text": "博。"
    },
    {
      "time": 5607,
      "speaker": "教师",
      "text": "求这个博的博弈经年时。"
    },
    {
      "time": 5621,
      "speaker": "教师",
      "text": "首先，这个博弈呢，要有三个亲子博。"
    },
    {
      "time": 5628,
      "speaker": "教师",
      "text": "每一个子博上，这是一个子博一。"
    },
    {
      "time": 5632,
      "speaker": "教师",
      "text": "这个节点。"
    },
    {
      "time": 5634,
      "speaker": "教师",
      "text": "有三个。"
    },
    {
      "time": 5794,
      "speaker": "教师",
      "text": "大家有的同学可能在这个扩展式上面用划线法。"
    },
    {
      "time": 5798,
      "speaker": "教师",
      "text": "把那个线画出来了，是吧？"
    },
    {
      "time": 5801,
      "speaker": "教师",
      "text": "那线，那就代表那个路径。"
    },
    {
      "time": 5803,
      "speaker": "教师",
      "text": "但是最后呢，让你求这个。"
    },
    {
      "time": 5806,
      "speaker": "教师",
      "text": "求这个博弈的 spp，求这个子位静纳值均衡，你要写成一个策略组合。"
    },
    {
      "time": 5811,
      "speaker": "教师",
      "text": "因为，那时是一个策略组合。"
    },
    {
      "time": 5814,
      "speaker": "教师",
      "text": "博也是一个，那也是一个策略组。"
    },
    {
      "time": 5817,
      "speaker": "教师",
      "text": "所以你要写成一个策略组合的样子，不要写成收益。"
    },
    {
      "time": 5822,
      "speaker": "教师",
      "text": "有的同学写成是一。"
    },
    {
      "time": 5826,
      "speaker": "教师",
      "text": "但实际上大家知道这个一二，这个博弈的结果不是这。"
    },
    {
      "time": 5830,
      "speaker": "教师",
      "text": "博。"
    },
    {
      "time": 5831,
      "speaker": "教师",
      "text": "博弈今年。"
    },
    {
      "time": 5839,
      "speaker": "教师",
      "text": "就大家呢，很会逆向推理，从比如说从上面这个节。"
    },
    {
      "time": 5843,
      "speaker": "教师",
      "text": "因为这上面这个键，从这个出发就是一个单节。"
    },
    {
      "time": 5847,
      "speaker": "教师",
      "text": "单节点。"
    },
    {
      "time": 5848,
      "speaker": "教师",
      "text": "从这个出发，这。"
    },
    {
      "time": 5852,
      "speaker": "教师",
      "text": "那群众，这是群众一呀，这个可万。"
    },
    {
      "time": 5856,
      "speaker": "教师",
      "text": "对群众一来讲的话呢，他。"
    },
    {
      "time": 5859,
      "speaker": "教师",
      "text": "在这个节点上，选。"
    },
    {
      "time": 5862,
      "speaker": "教师",
      "text": "注意是负二，选择 a是负三，所以这这。"
    },
    {
      "time": 5868,
      "speaker": "教师",
      "text": "第一个紫博上的，是，有。"
    },
    {
      "time": 5872,
      "speaker": "教师",
      "text": "他下面这个，下面这个，紫博一。"
    },
    {
      "time": 5876,
      "speaker": "教师",
      "text": "选择 t是零，选择 a是一定。"
    },
    {
      "time": 5882,
      "speaker": "教师",
      "text": "这是给定他后面这两个字博页的最用。"
    },
    {
      "time": 5885,
      "speaker": "教师",
      "text": "那轮到二做做决策了，从这个从这个节点出发，后面是整个第二个。"
    },
    {
      "time": 5892,
      "speaker": "教师",
      "text": "从这个出发的话呢，二选的。"
    },
    {
      "time": 5894,
      "speaker": "教师",
      "text": "举众议会难替，他的收益是。"
    },
    {
      "time": 5897,
      "speaker": "教师",
      "text": "那如果他选 a的话，接下来群众一会选 a，他的受益是。"
    },
    {
      "time": 5901,
      "speaker": "教师",
      "text": "他一定会选择 a。"
    },
    {
      "time": 5903,
      "speaker": "教师",
      "text": "呢，举重二呢，在这个，这个。"
    },
    {
      "time": 5906,
      "speaker": "教师",
      "text": "在这个子博页上，例二的最佳选择应该是。"
    },
    {
      "time": 5910,
      "speaker": "教师",
      "text": "那么这个前面的上面群中一就是 t，或者是下面的 a。"
    },
    {
      "time": 5915,
      "speaker": "教师",
      "text": "这个呢？"
    },
    {
      "time": 5917,
      "speaker": "教师",
      "text": "这代二。"
    },
    {
      "time": 5923,
      "speaker": "教师",
      "text": "整个博弈，是吧？"
    },
    {
      "time": 5924,
      "speaker": "教师",
      "text": "整个博弈从这个地方。"
    },
    {
      "time": 5926,
      "speaker": "教师",
      "text": "那一呢，选 e的话，二选择 a一，接下来还选 a，它是。"
    },
    {
      "time": 5931,
      "speaker": "教师",
      "text": "如果他选择欧的话呢，数益就变成零了，他应该会选择。"
    },
    {
      "time": 5935,
      "speaker": "教师",
      "text": "这样的话呢，举众人一大来看他的一个策略。"
    },
    {
      "time": 5938,
      "speaker": "教师",
      "text": "是。"
    },
    {
      "time": 5941,
      "speaker": "教师",
      "text": "这个策略呢，这个，这个策略呢，是为。"
    },
    {
      "time": 5945,
      "speaker": "教师",
      "text": "在这个整个博弈当中，一是有。"
    },
    {
      "time": 5948,
      "speaker": "教师",
      "text": "这是一。"
    },
    {
      "time": 5949,
      "speaker": "教师",
      "text": "第二星，第。"
    },
    {
      "time": 5951,
      "speaker": "教师",
      "text": "那这个策略位，它每个信息集都定。"
    },
    {
      "time": 5955,
      "speaker": "教师",
      "text": "在第一个星选。"
    },
    {
      "time": 5957,
      "speaker": "教师",
      "text": "第二信息就选择 t，第三个信息选择 a，是吧？"
    },
    {
      "time": 5960,
      "speaker": "教师",
      "text": "所以你要写成 et。"
    },
    {
      "time": 5963,
      "speaker": "教师",
      "text": "然后呢，这个二呢，就一个。"
    },
    {
      "time": 5965,
      "speaker": "教师",
      "text": "它是一个。"
    },
    {
      "time": 5968,
      "speaker": "教师",
      "text": "这个。"
    },
    {
      "time": 5969,
      "speaker": "教师",
      "text": "就。"
    },
    {
      "time": 5970,
      "speaker": "教师",
      "text": "这个博的博弈，进。"
    },
    {
      "time": 5977,
      "speaker": "教师",
      "text": "哎，有没有同学把这个题目问大模型？"
    },
    {
      "time": 5979,
      "speaker": "教师",
      "text": "他告诉你。"
    },
    {
      "time": 5982,
      "speaker": "教师",
      "text": "他可能记的符号，给我记的符号。"
    },
    {
      "time": 5986,
      "speaker": "教师",
      "text": "大模，有。"
    },
    {
      "time": 5998,
      "speaker": "教师",
      "text": "还是？"
    },
    {
      "time": 6000,
      "speaker": "教师",
      "text": "那个，他这个概念，还没有完全。"
    },
    {
      "time": 6007,
      "speaker": "教师",
      "text": "对， e和 a，那个策略组合。"
    },
    {
      "time": 6029,
      "speaker": "教师",
      "text": "策略是写的，有。"
    },
    {
      "time": 6048,
      "speaker": "教师",
      "text": "这个紫博今那是均衡呢。"
    },
    {
      "time": 6050,
      "speaker": "教师",
      "text": "是理解起来稍微有一点点躯那个我们我们这个这次呢，要交一次作业了。"
    },
    {
      "time": 6057,
      "speaker": "教师",
      "text": "我们下周的话，还要再给大家。"
    },
    {
      "time": 6062,
      "speaker": "教师",
      "text": "因为这。"
    },
    {
      "time": 6063,
      "speaker": "教师",
      "text": "这个，因为。"
    },
    {
      "time": 6065,
      "speaker": "教师",
      "text": "布置作业，只让大家去练大家球。"
    },
    {
      "time": 6069,
      "speaker": "教师",
      "text": "下一周的作业呢，就是让大家。"
    },
    {
      "time": 6072,
      "speaker": "教师",
      "text": "求解，自博，今天，那时。"
    },
    {
      "time": 6074,
      "speaker": "教师",
      "text": "回头我还会和助教商量下一周作业的这个。"
    },
    {
      "time": 6080,
      "speaker": "教师",
      "text": "大家哎，一会儿先休一下，回来之后。"
    },
    {
      "time": 6083,
      "speaker": "教师",
      "text": "我们要做一次这个。"
    },
    {
      "time": 6088,
      "speaker": "教师",
      "text": "沙盘的演练，是吧？"
    },
    {
      "time": 6089,
      "speaker": "教师",
      "text": "博弈的，这个。"
    },
    {
      "time": 6091,
      "speaker": "教师",
      "text": "我们演，演的内容呢是空城信界，我这个道底准备好了。"
    },
    {
      "time": 6095,
      "speaker": "教师",
      "text": "这一会儿呢，就给大家。"
    },
    {
      "time": 6097,
      "speaker": "教师",
      "text": "回来之后呢，是按照咱们第一次的那个。"
    },
    {
      "time": 6100,
      "speaker": "教师",
      "text": "还能找到你的队友吧？"
    },
    {
      "time": 6103,
      "speaker": "教师",
      "text": "然后这个，这个。"
    },
    {
      "time": 6105,
      "speaker": "教师",
      "text": "但是，这个教室，不太好面对面。"
    },
    {
      "time": 6111,
      "speaker": "教师",
      "text": "这。"
    },
    {
      "time": 6112,
      "speaker": "教师",
      "text": "一会儿我们，一会儿，一会我们调整吧，一会我们调整这个。"
    },
    {
      "time": 6116,
      "speaker": "教师",
      "text": "坐，坐着，博一方。"
    },
    {
      "time": 6139,
      "speaker": "教师",
      "text": "为想考？"
    },
    {
      "time": 6151,
      "speaker": "教师",
      "text": "那二来讲。"
    },
    {
      "time": 6226,
      "speaker": "教师",
      "text": "周。"
    },
    {
      "time": 6228,
      "speaker": "教师",
      "text": "当第一周，周，我忘，我忘了。"
    },
    {
      "time": 6232,
      "speaker": "教师",
      "text": "我们来。"
    },
    {
      "time": 6239,
      "speaker": "教师",
      "text": "我那个演演。"
    },
    {
      "time": 6246,
      "speaker": "教师",
      "text": "我，现在，我不知。"
    },
    {
      "time": 6248,
      "speaker": "教师",
      "text": "可以成一组，一看哪一组人一。"
    },
    {
      "time": 6387,
      "speaker": "教师",
      "text": "大家先把这个座位找好。"
    },
    {
      "time": 6391,
      "speaker": "教师",
      "text": "我们可以前后，前后坐。"
    },
    {
      "time": 6394,
      "speaker": "教师",
      "text": "这一组同学。"
    },
    {
      "time": 6396,
      "speaker": "教师",
      "text": "就是 a小组的比如说坐前面， b小组的坐后面，这样大家一转身就可以博弈了好不好。"
    },
    {
      "time": 6404,
      "speaker": "教师",
      "text": "我们这。"
    },
    {
      "time": 6407,
      "speaker": "教师",
      "text": "还能找到自己的队友。"
    },
    {
      "time": 6409,
      "speaker": "教师",
      "text": "这个我们助教有，再把那个分组的那个方案发到群里面。"
    },
    {
      "time": 6425,
      "speaker": "教师",
      "text": "关。"
    },
    {
      "time": 6434,
      "speaker": "教师",
      "text": "没关系。"
    },
    {
      "time": 6446,
      "speaker": "教师",
      "text": "好，现现在先找到队友了吗？"
    },
    {
      "time": 6449,
      "speaker": "教师",
      "text": "都找到了吗？"
    },
    {
      "time": 6451,
      "speaker": "教师",
      "text": "接下来，给大家讲规则。"
    },
    {
      "time": 6466,
      "speaker": "教师",
      "text": "有上次没参加的同学，我们可以再加入到新的组里边去，特别是哪一组人少。"
    },
    {
      "time": 6473,
      "speaker": "教师",
      "text": "你们几位是上次都没有没有加入的。"
    },
    {
      "time": 6478,
      "speaker": "教师",
      "text": "你们四个人，是。"
    },
    {
      "time": 6480,
      "speaker": "教师",
      "text": "四个人也可以二对二，两个两人一组，两人一组对。"
    },
    {
      "time": 6485,
      "speaker": "教师",
      "text": "可以分成。"
    },
    {
      "time": 6487,
      "speaker": "教师",
      "text": "也可以的，可。"
    },
    {
      "time": 6493,
      "speaker": "教师",
      "text": "道具只，我们只准备了五组的道具。"
    },
    {
      "time": 6499,
      "speaker": "教师",
      "text": "对，你们，你们，你们这八个人是固定了，是吧，你们呢。"
    },
    {
      "time": 6509,
      "speaker": "教师",
      "text": "找不到人了，你们要不然过来到这边，他们现在是五个，你们，你们三个家里就是八个了。"
    },
    {
      "time": 6514,
      "speaker": "教师",
      "text": "八个人，再重新分一下，四对。"
    },
    {
      "time": 6518,
      "speaker": "教师",
      "text": "好不好？"
    },
    {
      "time": 6521,
      "speaker": "教师",
      "text": "差不多，对对，他没加入你。"
    },
    {
      "time": 6526,
      "speaker": "教师",
      "text": "那个你们，你们在，你们这样。"
    },
    {
      "time": 6529,
      "speaker": "教师",
      "text": "有一位同学在过来，然后这四位坐在一起是一组，这四位是一组，四对四一。"
    },
    {
      "time": 6537,
      "speaker": "教师",
      "text": "好不好？"
    },
    {
      "time": 6537,
      "speaker": "教师",
      "text": "对。"
    },
    {
      "time": 6538,
      "speaker": "教师",
      "text": "八个人嘛，你。"
    },
    {
      "time": 6541,
      "speaker": "教师",
      "text": "没事，就坐在这，你们四个人，坐在这边，你们四个人。"
    },
    {
      "time": 6545,
      "speaker": "教师",
      "text": "先，隔着，也可以进行博弈。"
    },
    {
      "time": 6548,
      "speaker": "教师",
      "text": "因为主要是你们，最重要是你们四个人之间需要相互商量一下。"
    },
    {
      "time": 6555,
      "speaker": "教师",
      "text": "你们再过来，再过来一位，对他，加入他们就可以了。"
    },
    {
      "time": 6558,
      "speaker": "教师",
      "text": "对对你们是你们八个正好了，是吧？"
    },
    {
      "time": 6565,
      "speaker": "教师",
      "text": "你们现在是差三位。"
    },
    {
      "time": 6567,
      "speaker": "教师",
      "text": "我们再给。"
    },
    {
      "time": 6570,
      "speaker": "教师",
      "text": "你们现在是几位？"
    },
    {
      "time": 6573,
      "speaker": "教师",
      "text": "七位，再再加一位，你们，你们加入他一位，凑成八位。"
    },
    {
      "time": 6581,
      "speaker": "教师",
      "text": "你和他们熟悉吗？"
    },
    {
      "time": 6582,
      "speaker": "教师",
      "text": "你坐在这就可以了。"
    },
    {
      "time": 6584,
      "speaker": "教师",
      "text": "你们是几？"
    },
    {
      "time": 6587,
      "speaker": "教师",
      "text": "他是来听课的，一二三四，那这样，你们，你们四位当中有三位加入他们，和他们一起。"
    },
    {
      "time": 6597,
      "speaker": "教师",
      "text": "这样，你们不是五位。"
    },
    {
      "time": 6602,
      "speaker": "教师",
      "text": "你们到底是五位，还是六位？"
    },
    {
      "time": 6605,
      "speaker": "教师",
      "text": "这样，就是他们那个面是差一位。"
    },
    {
      "time": 6610,
      "speaker": "教师",
      "text": "你们有谁和他们比较熟？"
    },
    {
      "time": 6612,
      "speaker": "教师",
      "text": "加入他们。"
    },
    {
      "time": 6618,
      "speaker": "教师",
      "text": "可以的吧，你去加入他们，离他们坐的近一点，你加入他们可以吗？"
    },
    {
      "time": 6624,
      "speaker": "教师",
      "text": "对，对。"
    },
    {
      "time": 6629,
      "speaker": "教师",
      "text": "你，你们，你们现在是五位是吧？"
    },
    {
      "time": 6633,
      "speaker": "教师",
      "text": "来一位，坐到这边来，来一位。"
    },
    {
      "time": 6636,
      "speaker": "教师",
      "text": "没有他加入他们了对你这样哈，你们四，你们四个人一组小组然后。"
    },
    {
      "time": 6644,
      "speaker": "教师",
      "text": "你们，你们，这个，你们，你们四个。"
    },
    {
      "time": 6648,
      "speaker": "教师",
      "text": "我，我把他我把调到那边去，那边你看那边，你们那边是几位？"
    },
    {
      "time": 6655,
      "speaker": "教师",
      "text": "五位，差一位，要不然那个你们四位。"
    },
    {
      "time": 6660,
      "speaker": "教师",
      "text": "我知道他们那差一位再或去一位就可以。"
    },
    {
      "time": 6665,
      "speaker": "教师",
      "text": "要不然你们谁过去，你们和他们几位女生谁手差一位，就可以去一个。"
    },
    {
      "time": 6672,
      "speaker": "教师",
      "text": "去一个，就可以。"
    },
    {
      "time": 6678,
      "speaker": "教师",
      "text": "你要不然你，你过来行不行？"
    },
    {
      "time": 6681,
      "speaker": "教师",
      "text": "和他们，和他们一起，你们，你们，你们四个坐坐在这，和他们，和他们构成一组，四对四，四对四。"
    },
    {
      "time": 6691,
      "speaker": "教师",
      "text": "你们坐在这里就可以了，坐在这和他们进行博弈。"
    },
    {
      "time": 6696,
      "speaker": "教师",
      "text": "没，没，你对你，你过来，你过来，你到这边来。"
    },
    {
      "time": 6706,
      "speaker": "教师",
      "text": "你们是，现在是六位了，是吧。"
    },
    {
      "time": 6711,
      "speaker": "教师",
      "text": "对，你坐到里边去，三对三，你们这一组就三对三就可以了，好吧。"
    },
    {
      "time": 6718,
      "speaker": "教师",
      "text": "我看看，总共是几组。"
    },
    {
      "time": 6720,
      "speaker": "教师",
      "text": "前面是一一组，第二组。"
    },
    {
      "time": 6726,
      "speaker": "教师",
      "text": "第三。"
    },
    {
      "time": 6738,
      "speaker": "教师",
      "text": "你们七个人。"
    },
    {
      "time": 6747,
      "speaker": "教师",
      "text": "加上二十七个人，是吧？"
    },
    {
      "time": 6753,
      "speaker": "教师",
      "text": "是不是？"
    },
    {
      "time": 6757,
      "speaker": "教师",
      "text": "还是。"
    },
    {
      "time": 6768,
      "speaker": "教师",
      "text": "给你们弄一个大组吧，你们是六个人是不是。"
    },
    {
      "time": 6774,
      "speaker": "教师",
      "text": "这样你们坐到这儿来，你们，你们六个，对，他们六个，你们一大组分不过来了。"
    },
    {
      "time": 6785,
      "speaker": "教师",
      "text": "不要太多了，是吧？"
    },
    {
      "time": 6787,
      "speaker": "教师",
      "text": "那个，因为我们的筹码有点不。"
    },
    {
      "time": 6791,
      "speaker": "教师",
      "text": "对对对，对你们，你们六个，这样就好。"
    },
    {
      "time": 6795,
      "speaker": "教师",
      "text": "你们，你们现在六个人是一组，你们的对手是他们，你们的对手是他们，他们也是六个，六个男生，你们互相博弈，好好。"
    },
    {
      "time": 6819,
      "speaker": "教师",
      "text": "或者就做，这就好，做这就要不然还得收拾东西做，这就可以和他们，和他们博弈。"
    },
    {
      "time": 6829,
      "speaker": "教师",
      "text": "没有，没，就坐，就到这儿就可。"
    },
    {
      "time": 6833,
      "speaker": "教师",
      "text": "好，我们现在这个分好组了，我们明确一下。"
    },
    {
      "time": 6838,
      "speaker": "教师",
      "text": "我们今天的博弈呢，是诸葛亮和司马懿的博。"
    },
    {
      "time": 6844,
      "speaker": "教师",
      "text": "然后。"
    },
    {
      "time": 6845,
      "speaker": "教师",
      "text": "先明确一下。"
    },
    {
      "time": 6847,
      "speaker": "教师",
      "text": "那个。"
    },
    {
      "time": 6849,
      "speaker": "教师",
      "text": "你要跟我过来，把那个道具拿过。"
    },
    {
      "time": 6853,
      "speaker": "教师",
      "text": "好，我们先明确一下。"
    },
    {
      "time": 6854,
      "speaker": "教师",
      "text": "这是，这是第一组的同学。"
    },
    {
      "time": 6857,
      "speaker": "教师",
      "text": "第一组的同学呢，这四位你们要记住，你们四位代表诸葛。"
    },
    {
      "time": 6864,
      "speaker": "教师",
      "text": "分组的时候，凡是在我左边的组都代表诸葛亮，右边的组代表司马懿，你们四个人有司。"
    },
    {
      "time": 6871,
      "speaker": "教师",
      "text": "搞清楚了吗？"
    },
    {
      "time": 6873,
      "speaker": "教师",
      "text": "你们前面，诸葛。"
    },
    {
      "time": 6876,
      "speaker": "教师",
      "text": "后排司。"
    },
    {
      "time": 6878,
      "speaker": "教师",
      "text": "你，你们是这样，是这样四对四的分还是这样。"
    },
    {
      "time": 6882,
      "speaker": "教师",
      "text": "横子排好，那你们是诸葛亮，后面是司马懿，清楚了。"
    },
    {
      "time": 6889,
      "speaker": "教师",
      "text": "你们是诸？"
    },
    {
      "time": 6891,
      "speaker": "教师",
      "text": "你们六位女诸对他们六位男男生司马懿，你们是司马懿，清楚了吧。"
    },
    {
      "time": 6905,
      "speaker": "教师",
      "text": "这边是马。"
    },
    {
      "time": 6908,
      "speaker": "教师",
      "text": "你们四位诸葛亮，你们四位是司马懿，清楚吧？"
    },
    {
      "time": 6918,
      "speaker": "教师",
      "text": "四位四，那个女孩。"
    },
    {
      "time": 6926,
      "speaker": "教师",
      "text": "你们四个，横着，横着，你们四个。"
    },
    {
      "time": 6932,
      "speaker": "教师",
      "text": "对，是诸葛亮。"
    },
    {
      "time": 6935,
      "speaker": "教师",
      "text": "还没还对。"
    },
    {
      "time": 6939,
      "speaker": "教师",
      "text": "你们四个，你们四个是诸葛亮，诸葛亮，你们四个是司马懿，清楚了吧。"
    },
    {
      "time": 6955,
      "speaker": "教师",
      "text": "强况可以多试用我，我就要加兵力，对对。"
    },
    {
      "time": 6965,
      "speaker": "教师",
      "text": "这边是司马懿，他们是诸葛亮。"
    },
    {
      "time": 6968,
      "speaker": "教师",
      "text": "对，对，只能，或观望。"
    },
    {
      "time": 6983,
      "speaker": "教师",
      "text": "接下来，我给大家介绍一下。"
    },
    {
      "time": 6987,
      "speaker": "教师",
      "text": "大家先安静。"
    },
    {
      "time": 6989,
      "speaker": "教师",
      "text": "我给大家介绍一下，我们这个博弈的首先要演练大家的什么样的能力呢？"
    },
    {
      "time": 6996,
      "speaker": "教师",
      "text": "就是我们前面给大家所讲的那个知识揭示里面的高阶推理的能力。"
    },
    {
      "time": 7001,
      "speaker": "教师",
      "text": "就是你要预判对方的预。"
    },
    {
      "time": 7005,
      "speaker": "教师",
      "text": "这是我们在博弈当中非常重要的一个能力，那我们这个博弈是怎么设计的。"
    },
    {
      "time": 7012,
      "speaker": "教师",
      "text": "我们设计呢，就是借助大家都很熟悉的，这个三国演义当中空城记的故事，来给大家做的一个设计。"
    },
    {
      "time": 7020,
      "speaker": "教师",
      "text": "那在这个设计当中呢，我们是博弈着双。"
    },
    {
      "time": 7025,
      "speaker": "教师",
      "text": "一方是诸葛亮，一方是司马。"
    },
    {
      "time": 7028,
      "speaker": "教师",
      "text": "那大家可以看到诸葛亮的那个给大家的，这个道具里面呢。"
    },
    {
      "time": 7033,
      "speaker": "教师",
      "text": "诸葛亮拥有四十枚。"
    },
    {
      "time": 7035,
      "speaker": "教师",
      "text": "筹码这个筹码它是用来虚张声势的，兵缘实际上就是它的兵力。"
    },
    {
      "time": 7042,
      "speaker": "教师",
      "text": "它主要是用来进行虚张声。"
    },
    {
      "time": 7044,
      "speaker": "教师",
      "text": "司马懿呢，拥有五十个兵力。"
    },
    {
      "time": 7047,
      "speaker": "教师",
      "text": "那这个对应的是小说当中司马义的这个兵力比诸葛亮多。"
    },
    {
      "time": 7053,
      "speaker": "教师",
      "text": "那这个，但是司马诸葛亮呢？"
    },
    {
      "time": 7056,
      "speaker": "教师",
      "text": "有城墙。"
    },
    {
      "time": 7057,
      "speaker": "教师",
      "text": "所以说诸葛亮的盒子里边还有四枚筹码呢，颜色不同和那个和这四十枚不一样的另外四个，呃，颜色不同代表这个城墙。"
    },
    {
      "time": 7069,
      "speaker": "教师",
      "text": "司马懿呢，有五点威望。"
    },
    {
      "time": 7072,
      "speaker": "教师",
      "text": "吴万指呢，就是想刻画的是什么呢？"
    },
    {
      "time": 7074,
      "speaker": "教师",
      "text": "司马懿曹瑞那里，就他服务的皇帝曹瑞那里。"
    },
    {
      "time": 7079,
      "speaker": "教师",
      "text": "有这个五点威。"
    },
    {
      "time": 7081,
      "speaker": "教师",
      "text": "但是，曹瑞担心。"
    },
    {
      "time": 7083,
      "speaker": "教师",
      "text": "养自。"
    },
    {
      "time": 7085,
      "speaker": "教师",
      "text": "就是老，是什。"
    },
    {
      "time": 7086,
      "speaker": "教师",
      "text": "不，不能把诸葛亮给灭了是吧？"
    },
    {
      "time": 7089,
      "speaker": "教师",
      "text": "就如果每多进攻一回，司马懿的兵威望就。"
    },
    {
      "time": 7094,
      "speaker": "教师",
      "text": "这个损耗。"
    },
    {
      "time": 7096,
      "speaker": "教师",
      "text": "如果失败的话呢，再损。"
    },
    {
      "time": 7098,
      "speaker": "教师",
      "text": "所以这样的话呢，如果说司马懿的五点的威望降到零。"
    },
    {
      "time": 7104,
      "speaker": "教师",
      "text": "司马就。"
    },
    {
      "time": 7106,
      "speaker": "教师",
      "text": "那么同样这个诸葛亮的城墙指司马懿，当司马懿选择强攻并且投入的兵力。"
    },
    {
      "time": 7114,
      "speaker": "教师",
      "text": "大过诸葛亮兵力的话。"
    },
    {
      "time": 7118,
      "speaker": "教师",
      "text": "这个司马就这这一轮赢了，赢了就是司马懿的诸葛亮的城墙纸掉。"
    },
    {
      "time": 7125,
      "speaker": "教师",
      "text": "当诸葛亮的城墙值从四点降到零的时候呢，诸葛，那个诸葛亮就是什么。"
    },
    {
      "time": 7130,
      "speaker": "教师",
      "text": "就输了。"
    },
    {
      "time": 7133,
      "speaker": "教师",
      "text": "然后。"
    },
    {
      "time": 7136,
      "speaker": "教师",
      "text": "诸葛亮的城墙，是不能恢复。"
    },
    {
      "time": 7139,
      "speaker": "教师",
      "text": "比如说你诸葛亮守城，你派了十个兵，司马懿过来进攻呢，投入了八个兵，诸葛亮。"
    },
    {
      "time": 7145,
      "speaker": "教师",
      "text": "对吧？"
    },
    {
      "time": 7145,
      "speaker": "教师",
      "text": "那才赢你诸葛亮，赢了你的城，强制也不恢。"
    },
    {
      "time": 7149,
      "speaker": "教师",
      "text": "但是，司马懿的威望值是。"
    },
    {
      "time": 7153,
      "speaker": "教师",
      "text": "就是司马一开始的时候，你们是司马懿，对不。"
    },
    {
      "time": 7157,
      "speaker": "教师",
      "text": "我给大家演示一下，那个道具呢。"
    },
    {
      "time": 7159,
      "speaker": "教师",
      "text": "司马懿的威望值一开始是有五个威望值是吧。"
    },
    {
      "time": 7164,
      "speaker": "教师",
      "text": "但是注意博一开始的时候，博一开始的时。"
    },
    {
      "time": 7168,
      "speaker": "教师",
      "text": "每一轮一开始，都司马懿的望就先掉。"
    },
    {
      "time": 7172,
      "speaker": "教师",
      "text": "那如果他这一轮，如果这一轮要是赢了的话呢，他也可以把这个忘值什么呀。"
    },
    {
      "time": 7178,
      "speaker": "教师",
      "text": "拿回来，恢。"
    },
    {
      "time": 7179,
      "speaker": "教师",
      "text": "但如果他要是通过进攻赢的话，威望值恢复了，如果他要是通过观望赢了的话呢，他不仅恢复还能什么呀。"
    },
    {
      "time": 7188,
      "speaker": "教师",
      "text": "多一个，是吧，还能够再额外得一。"
    },
    {
      "time": 7192,
      "speaker": "教师",
      "text": "现在呢，就是。"
    },
    {
      "time": 7195,
      "speaker": "教师",
      "text": "如果要是如果要是司马要输的话，输一次他的问望值就是什。"
    },
    {
      "time": 7200,
      "speaker": "教师",
      "text": "实上就掉两个，因为一开始掉一个，输了又掉一个，所以一次就。"
    },
    {
      "time": 7205,
      "speaker": "教师",
      "text": "所以司马懿呢，是有保持他的威望的压力比较大的就是他被，刻画的就是还有另外一个局，众人曹瑞对他给他带来的压力。"
    },
    {
      "time": 7214,
      "speaker": "教师",
      "text": "那我们这个博弈，怎么分出输赢？"
    },
    {
      "time": 7217,
      "speaker": "教师",
      "text": "就。"
    },
    {
      "time": 7219,
      "speaker": "教师",
      "text": "双方。"
    },
    {
      "time": 7220,
      "speaker": "教师",
      "text": "有一方的这个威望值或者是城墙降到零了，另一方就赢。"
    },
    {
      "time": 7226,
      "speaker": "教师",
      "text": "那如果说这个博弈到第八轮结束的。"
    },
    {
      "time": 7230,
      "speaker": "教师",
      "text": "到第八轮结束的。"
    },
    {
      "time": 7232,
      "speaker": "教师",
      "text": "如果，诸葛亮的城墙，值还没降到。"
    },
    {
      "time": 7236,
      "speaker": "教师",
      "text": "诸葛。"
    },
    {
      "time": 7238,
      "speaker": "教师",
      "text": "大家明白吗？"
    },
    {
      "time": 7240,
      "speaker": "教师",
      "text": "就是说呢，久不下对诸葛亮是有利的，是吧？"
    },
    {
      "time": 7243,
      "speaker": "教师",
      "text": "说这如果诸葛亮坚持到第八个回合是吧，只要你的城墙还是还有一个是吧？"
    },
    {
      "time": 7250,
      "speaker": "教师",
      "text": "或者说即使到第八轮是吧，就是呃，还有一个的话，你就赢了。"
    },
    {
      "time": 7256,
      "speaker": "教师",
      "text": "还有一点需要大家注意的是什么呢？"
    },
    {
      "time": 7258,
      "speaker": "教师",
      "text": "这个力损耗。"
    },
    {
      "time": 7261,
      "speaker": "教师",
      "text": "不能补充就是你有诸葛亮有四十个兵力一。"
    },
    {
      "time": 7265,
      "speaker": "教师",
      "text": "用了十个，剩下几个还有什么呀？"
    },
    {
      "time": 7267,
      "speaker": "教师",
      "text": "三十个就用一次。"
    },
    {
      "time": 7269,
      "speaker": "教师",
      "text": "这个兵力不能复用，大家清楚。"
    },
    {
      "time": 7272,
      "speaker": "教师",
      "text": "然后，一会儿，怎么博弈。"
    },
    {
      "time": 7274,
      "speaker": "教师",
      "text": "一会，就是大家。"
    },
    {
      "time": 7276,
      "speaker": "教师",
      "text": "以小组为为单位，我们比如这四个同学扮演司马义，你们要商量，其中要安排一到两位同学咨询大模型，你们应该怎么做决策。"
    },
    {
      "time": 7290,
      "speaker": "教师",
      "text": "这个四个同学你安排一个就可以，是吧？"
    },
    {
      "time": 7293,
      "speaker": "教师",
      "text": "像我们那边有有，有什么呀？"
    },
    {
      "time": 7295,
      "speaker": "教师",
      "text": "有有。"
    },
    {
      "time": 7296,
      "speaker": "教师",
      "text": "这个有六六位同学一组的，六个同学，六个诸葛亮，你要安排一到两个诸葛亮去问大模型是吧？"
    },
    {
      "time": 7304,
      "speaker": "教师",
      "text": "或者。"
    },
    {
      "time": 7304,
      "speaker": "教师",
      "text": "一个同学问一个大模型，另外一个同学问另外一个大模型是。"
    },
    {
      "time": 7308,
      "speaker": "教师",
      "text": "然后。"
    },
    {
      "time": 7309,
      "speaker": "教师",
      "text": "根据大模型的建议，你们再商量，应该。"
    },
    {
      "time": 7313,
      "speaker": "教师",
      "text": "注意这个，这不是有个盒子吗？"
    },
    {
      "time": 7315,
      "speaker": "教师",
      "text": "你们商量好之后，要决定往这个盒子里边放多少个兵。"
    },
    {
      "time": 7322,
      "speaker": "教师",
      "text": "如果说，你决定好了，但是不要咱。"
    },
    {
      "time": 7325,
      "speaker": "教师",
      "text": "你手上的兵力，也不让让对方看到。"
    },
    {
      "time": 7327,
      "speaker": "教师",
      "text": "然后呢，你把你的病例放到盒子里。"
    },
    {
      "time": 7330,
      "speaker": "教师",
      "text": "诸葛亮把他的兵力放在河内，双方都放好了，同时是什么呀。"
    },
    {
      "time": 7335,
      "speaker": "教师",
      "text": "开合。"
    },
    {
      "time": 7337,
      "speaker": "教师",
      "text": "同时开合，如果说。"
    },
    {
      "time": 7340,
      "speaker": "教师",
      "text": "司马懿选择的强攻投入了兵力，他同时开合，如果是司马懿的兵力大于诸葛亮的勋章点的话，诸葛亮就司马懿又赢了是吧。"
    },
    {
      "time": 7350,
      "speaker": "教师",
      "text": "然后耐久值掉个，威望值又加回来一。"
    },
    {
      "time": 7353,
      "speaker": "教师",
      "text": "如果他的兵力小于等于，就是如果说司马懿投入的兵力和诸葛亮兵力是相等的，就是诸葛亮赢，大家知道吗？"
    },
    {
      "time": 7361,
      "speaker": "教师",
      "text": "小于，小于，更是中国。"
    },
    {
      "time": 7364,
      "speaker": "教师",
      "text": "那另外呢，司马也可以选择官。"
    },
    {
      "time": 7367,
      "speaker": "教师",
      "text": "选择观望的时候呢，就是他核对不放，只放观望卡。"
    },
    {
      "time": 7372,
      "speaker": "教师",
      "text": "只不放屏，只放官行卡的话呢？"
    },
    {
      "time": 7374,
      "speaker": "教师",
      "text": "如果说这个时候。"
    },
    {
      "time": 7376,
      "speaker": "教师",
      "text": "诸葛亮往盒子里面放的筹。"
    },
    {
      "time": 7379,
      "speaker": "教师",
      "text": "超过两。"
    },
    {
      "time": 7381,
      "speaker": "教师",
      "text": "不包括两个，超过两个的话呢，就代表什么呀？"
    },
    {
      "time": 7384,
      "speaker": "教师",
      "text": "司马。"
    },
    {
      "time": 7385,
      "speaker": "教师",
      "text": "往往，成功，又预判了主管。"
    },
    {
      "time": 7387,
      "speaker": "教师",
      "text": "但如果说司马懿选择观望的时候呢？"
    },
    {
      "time": 7389,
      "speaker": "教师",
      "text": "诸葛亮往盒子里边投入的兵。"
    },
    {
      "time": 7392,
      "speaker": "教师",
      "text": "零个，一个或两个就代表诸葛亮在唱什么。"
    },
    {
      "time": 7397,
      "speaker": "教师",
      "text": "而且唱成功了，司马懿什么呀？"
    },
    {
      "time": 7399,
      "speaker": "教师",
      "text": "误判了，司马懿又输。"
    },
    {
      "time": 7402,
      "speaker": "教师",
      "text": "大家清楚。"
    },
    {
      "time": 7405,
      "speaker": "教师",
      "text": "那下。"
    },
    {
      "time": 7407,
      "speaker": "教师",
      "text": "我们。"
    },
    {
      "time": 7408,
      "speaker": "教师",
      "text": "先消化一下这个规则，大家也讨论一下。"
    },
    {
      "time": 7412,
      "speaker": "教师",
      "text": "我们给大家什么呀？"
    },
    {
      "time": 7413,
      "speaker": "教师",
      "text": "六分钟的时间好不好？"
    },
    {
      "time": 7415,
      "speaker": "教师",
      "text": "六分钟时间先讨论过来，分钟我们就开始博一。"
    },
    {
      "time": 7424,
      "speaker": "教师",
      "text": "先扣一个对。"
    },
    {
      "time": 7427,
      "speaker": "教师",
      "text": "不能不能等到结束，你的威望值到这一轮结束的时候为零才掉线。"
    },
    {
      "time": 7437,
      "speaker": "教师",
      "text": "可以超过五，就是他，如他的这个，如果要是观望成功的话，他微网就恢复，有可能到六个到七个也都。"
    },
    {
      "time": 7454,
      "speaker": "教师",
      "text": "对这个我们我们助教会到大家身边，如果不清楚的话可以也问一下助教咨询。"
    },
    {
      "time": 7782,
      "speaker": "教师",
      "text": "大家就开。"
    },
    {
      "time": 7792,
      "speaker": "教师",
      "text": "我们这样，我们为了为了这个提高这个效率。"
    },
    {
      "time": 7797,
      "speaker": "教师",
      "text": "我为了提高效率呢，就是有一方准备好。"
    },
    {
      "time": 7803,
      "speaker": "教师",
      "text": "等待对方的时。"
    },
    {
      "time": 7805,
      "speaker": "教师",
      "text": "就对，等待对方的时间。"
    },
    {
      "time": 7807,
      "speaker": "教师",
      "text": "你不能让，让对方等超过三分钟，三分钟你在书里要丢，丢一个值好不好。"
    },
    {
      "time": 7813,
      "speaker": "教师",
      "text": "就是只要对方准备好了，你必须在三分钟之内做出决策出来。"
    },
    {
      "time": 7819,
      "speaker": "教师",
      "text": "互相计时，互相计。"
    },
    {
      "time": 7826,
      "speaker": "教师",
      "text": "有一方准备好告诉对方，另外一方必须在三分钟之内做出响应。"
    }
  ]
};

applyAsrCorrections(recordingData.transcript, optimizedAsr);

export function recordingScore(a){return Math.round(a.reduce((s,v)=>s+(Number.isFinite(v)?v:0),0)/recordingData.questions.length*10)/10;}
export function transcriptIndex(t){return Math.max(0,recordingData.transcript.findLastIndex(r=>r.time<=t));}
export function recordingTime(s){return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;}
