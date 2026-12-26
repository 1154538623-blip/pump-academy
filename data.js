window.PUMP_DATA = {
 "generated_at": "2026-12-27 00:28",
 "meta": {
  "goal_title": "一个月认泵 + 懂市场：看到泵能认出类型、说出区别与需求（自贡工业泵 · 采购）",
  "curriculum": "custom",
  "curriculum_title": "一个月认泵 + 懂市场：认出轴流泵 / 离心泵 / 渣浆泵，说清区别与需求",
  "curriculum_subtitle": "自贡工业泵 · 采购视角：基础 → 认出泵型与自家产品 → 市场与需求 → 综合验收",
  "cycle_days": 30,
  "daily_minutes": 30.0,
  "reminder_time": "20:00",
  "start_date": "2026-12-20",
  "day_no": 8
 },
 "stats": {
  "counts": {
   "mastered": 1,
   "review": 2,
   "learning": 0,
   "new": 11
  },
  "total_concepts": 14,
  "total_minutes": 77,
  "streak": 0,
  "due": [
   {
    "id": "pump_families",
    "title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
    "overdue_days": 4.04,
    "r": 0.602
   },
   {
    "id": "axial_id",
    "title": "认出轴流泵：长什么样、干什么用",
    "overdue_days": 4.03,
    "r": 0.789
   },
   {
    "id": "pump_what",
    "title": "泵是干什么的：一句话 + 采购常听到的几个词",
    "overdue_days": 0.03,
    "r": 0.904
   }
  ],
  "acc_7d": 0.778,
  "hint_7d": 0.0,
  "brier_7d": 0.545,
  "minutes_7d": [
   {
    "date": "2026-12-21",
    "minutes": 39.0
   },
   {
    "date": "2026-12-22",
    "minutes": 0.0
   },
   {
    "date": "2026-12-23",
    "minutes": 0.0
   },
   {
    "date": "2026-12-24",
    "minutes": 0.0
   },
   {
    "date": "2026-12-25",
    "minutes": 0.0
   },
   {
    "date": "2026-12-26",
    "minutes": 0.0
   },
   {
    "date": "2026-12-27",
    "minutes": 0.0
   }
  ]
 },
 "today": {
  "date": "2026-12-27",
  "state": null,
  "actual_minutes": 0.0,
  "summary": "",
  "plan": [
   {
    "kind": "retrieval",
    "concept_id": "pump_families",
    "minutes": 2.0,
    "reason": "FSRS 到期（逾期 4.0 天，当前检索概率 0.60）；先无提示回忆",
    "title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系"
   },
   {
    "kind": "retrieval",
    "concept_id": "axial_id",
    "minutes": 2.0,
    "reason": "FSRS 到期（逾期 4.0 天，当前检索概率 0.79）；先无提示回忆",
    "title": "认出轴流泵：长什么样、干什么用"
   },
   {
    "kind": "retrieval",
    "concept_id": "pump_what",
    "minutes": 2.0,
    "reason": "FSRS 到期（逾期 0.0 天，当前检索概率 0.90）；先无提示回忆",
    "title": "泵是干什么的：一句话 + 采购常听到的几个词"
   },
   {
    "kind": "teach",
    "concept_id": "centrifugal_id",
    "minutes": 12.0,
    "reason": "已解锁（前置：pump_families=0.90）；目标权重 1.30。流程：讲解 → 样例 → 自我解释 → 当堂检测",
    "title": "认出离心泵：长什么样、干什么用"
   },
   {
    "kind": "practice",
    "concept_id": "centrifugal_id",
    "minutes": 5.0,
    "reason": "当堂检索练习：零提示，评分标准先定好再作答",
    "title": "认出离心泵：长什么样、干什么用"
   }
  ],
  "notes": [
   "还剩 7 分钟缓冲：没有更合适的概念了（不硬凑时长）。"
  ]
 },
 "concepts": [
  {
   "id": "pump_what",
   "title": "泵是干什么的：一句话 + 采购常听到的几个词",
   "objective": "能用一句话说清泵的作用；听懂询价单上的 Q（流量）、H（扬程）、功率、介质、材质这几个词分别在说什么（不需要会算）",
   "layer": 1,
   "layer_label": "基础认知",
   "prereqs": [],
   "prereq_titles": [],
   "p": 0.971,
   "r": 0.904,
   "label": "mastered",
   "transfer": true,
   "attempts": 3,
   "failures_streak": 0,
   "unlocked": true,
   "due": "2026-12-26",
   "due_flag": true
  },
  {
   "id": "pump_families",
   "title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "objective": "能说出「渣浆泵本质是离心泵的耐磨版」；能按液体流出方向（径向 / 轴向 / 斜向）初步区分离心泵、轴流泵、混流泵",
   "layer": 1,
   "layer_label": "基础认知",
   "prereqs": [
    "pump_what"
   ],
   "prereq_titles": [
    "泵是干什么的：一句话 + 采购常听到的几个词"
   ],
   "p": 0.904,
   "r": 0.602,
   "label": "review",
   "transfer": false,
   "attempts": 7,
   "failures_streak": 0,
   "unlocked": true,
   "due": "2026-12-22",
   "due_flag": true
  },
  {
   "id": "centrifugal_id",
   "title": "认出离心泵：长什么样、干什么用",
   "objective": "看实物 / 照片能认出离心泵并说出 2 条依据（蜗壳 / 涡室、轴向进径向出、电机-轴承箱-泵体）；能说出主要作用与 2 个典型场景（化工流程输送、供水 / 循环 / 多级 / 双吸）",
   "layer": 2,
   "layer_label": "认出泵型与自家产品",
   "prereqs": [
    "pump_families"
   ],
   "prereq_titles": [
    "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系"
   ],
   "p": 0.18,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": true,
   "due": null,
   "due_flag": false
  },
  {
   "id": "axial_id",
   "title": "认出轴流泵：长什么样、干什么用",
   "objective": "看实物 / 照片能认出轴流泵并说出 2 条依据（立式长轴 / 筒体、螺旋桨叶轮、轴向进轴向出、大管径）；能说出主要作用（低扬程、大流量）与场景（蒸发结晶 / 盐化工 / 循环水）；知道自贡 ZW / ZLH / ZWA / HZL",
   "layer": 2,
   "layer_label": "认出泵型与自家产品",
   "prereqs": [
    "pump_families"
   ],
   "prereq_titles": [
    "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系"
   ],
   "p": 0.968,
   "r": 0.789,
   "label": "review",
   "transfer": false,
   "attempts": 3,
   "failures_streak": 0,
   "unlocked": true,
   "due": "2026-12-22",
   "due_flag": true
  },
  {
   "id": "slurry_id",
   "title": "认出渣浆泵：长什么样、干什么用",
   "objective": "看实物 / 照片能认出渣浆泵并说出 2 条依据（厚重泵壳 / 内衬、大法兰口、粗轴承箱、皮带 / 减速机传动、立式液下）；能说出主要作用（输送含固体颗粒的浆体）与场景（矿山 / 电力脱硫 / 冶金 / 环保）；知道自贡 ZJY / ZZ / ZD / ZDQ / ZTD / ZLJ / ZLX / ZDSC",
   "layer": 2,
   "layer_label": "认出泵型与自家产品",
   "prereqs": [
    "pump_families"
   ],
   "prereq_titles": [
    "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系"
   ],
   "p": 0.18,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": true,
   "due": null,
   "due_flag": false
  },
  {
   "id": "mixed_id",
   "title": "混流泵（斜流泵）：离心和轴流的中间型",
   "objective": "能说出混流泵介于离心泵与轴流泵之间（斜向出流、中扬程中流量）；给出 1 个典型场景（大流量循环 / 调水 / 灌溉）；知道自贡有 ZHH 混流泵",
   "layer": 2,
   "layer_label": "认出泵型与自家产品",
   "prereqs": [
    "centrifugal_id",
    "axial_id"
   ],
   "prereq_titles": [
    "认出离心泵：长什么样、干什么用",
    "认出轴流泵：长什么样、干什么用"
   ],
   "p": 0.18,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": false,
   "due": null,
   "due_flag": false
  },
  {
   "id": "company_map",
   "title": "自家产品地图：自贡工业泵五条产品线 + 关键事实",
   "objective": "能说出五条产品线（化工轴流泵 / 化工离心泵 / 渣浆泵 / 多相输送泵 / 其他）和每条 2–3 个代表型号；能说出 3 个关键事实（1967 建厂、2005 改制、年产约 8000 台套、41 系列 600 余品种、1.6m 化工轴流泵首台套等）",
   "layer": 2,
   "layer_label": "认出泵型与自家产品",
   "prereqs": [
    "pump_families"
   ],
   "prereq_titles": [
    "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系"
   ],
   "p": 0.18,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": true,
   "due": null,
   "due_flag": false
  },
  {
   "id": "fields_id",
   "title": "现场 30 秒认泵：三步法 + 常见易混点",
   "objective": "能用三步（看流向 / 接口 → 看泵壳与叶轮 → 看安装 / 传动）在 30 秒内判断泵型；能区分液下渣浆泵 vs 液下化工泵、多级离心泵 vs 轴流筒体、脱硫泵 vs 一般渣浆泵",
   "layer": 2,
   "layer_label": "认出泵型与自家产品",
   "prereqs": [
    "centrifugal_id",
    "axial_id",
    "slurry_id",
    "mixed_id"
   ],
   "prereq_titles": [
    "认出离心泵：长什么样、干什么用",
    "认出轴流泵：长什么样、干什么用",
    "认出渣浆泵：长什么样、干什么用",
    "混流泵（斜流泵）：离心和轴流的中间型"
   ],
   "p": 0.18,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": false,
   "due": null,
   "due_flag": false
  },
  {
   "id": "market_demand",
   "title": "需求从哪来：下游行业在买什么泵、为什么买",
   "objective": "能说出 5 个主要下游（化工、盐化工 / 蒸发结晶、矿山、电力 / 脱硫、冶金 / 环保）各自买什么泵、为什么买（新建项目 vs 检修更换 / 备件）；能把自家产品对到具体需求场景",
   "layer": 3,
   "layer_label": "市场与需求",
   "prereqs": [
    "centrifugal_id",
    "axial_id",
    "slurry_id"
   ],
   "prereq_titles": [
    "认出离心泵：长什么样、干什么用",
    "认出轴流泵：长什么样、干什么用",
    "认出渣浆泵：长什么样、干什么用"
   ],
   "p": 0.1,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": false,
   "due": null,
   "due_flag": false
  },
  {
   "id": "market_landscape",
   "title": "行业格局：国产 / 外资主要玩家与自贡的生态位",
   "objective": "能说出至少 5 家代表泵企（如凯泉、南方泵业、连成、长沙水泵、石家庄工业泵、自贡工业泵、格兰富、荏原、KSB、Warman/Weir、美卓）及各自强项；能说出自贡工业泵的定位（西部主要基地、杂质泵 / 化工轴流泵 / 蒸发循环泵、专精特新）",
   "layer": 3,
   "layer_label": "市场与需求",
   "prereqs": [
    "company_map"
   ],
   "prereq_titles": [
    "自家产品地图：自贡工业泵五条产品线 + 关键事实"
   ],
   "p": 0.1,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": false,
   "due": null,
   "due_flag": false
  },
  {
   "id": "market_price",
   "title": "采购视角：价格由什么决定、交期与全生命周期成本",
   "objective": "能说出影响泵价的 5 个因素（过流材质 / 密封 / 电机 / 传动 / 口径与数量）；能说出交期、备件、招投标与全生命周期成本（效率 / 电费 / 易损件寿命）如何影响采购决策",
   "layer": 3,
   "layer_label": "市场与需求",
   "prereqs": [
    "company_map",
    "market_landscape"
   ],
   "prereq_titles": [
    "自家产品地图：自贡工业泵五条产品线 + 关键事实",
    "行业格局：国产 / 外资主要玩家与自贡的生态位"
   ],
   "p": 0.1,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": false,
   "due": null,
   "due_flag": false
  },
  {
   "id": "market_trends",
   "title": "需求趋势：环保、新能源、国产替代、能效",
   "objective": "能说出 3 个正在改变泵需求的方向（环保 / 脱硫 / 污水、新能源材料 / 盐湖 / 磷酸铁锂等新工况、大型化与国产替代、能效 / 智能化），并各说一个对采购泵型的影响",
   "layer": 3,
   "layer_label": "市场与需求",
   "prereqs": [
    "market_demand",
    "market_landscape"
   ],
   "prereq_titles": [
    "需求从哪来：下游行业在买什么泵、为什么买",
    "行业格局：国产 / 外资主要玩家与自贡的生态位"
   ],
   "p": 0.1,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": false,
   "due": null,
   "due_flag": false
  },
  {
   "id": "market_research",
   "title": "怎么自己查市场：信息源与方法",
   "objective": "能列出 4 个可靠信息源（上市公司年报 / 招股书、泵业协会 / 通用机械工业协会、招标采购网 / 海关数据、展会 / 同行询价）并说明怎么用它们判断一个泵型的需求热度",
   "layer": 3,
   "layer_label": "市场与需求",
   "prereqs": [
    "market_demand",
    "market_landscape"
   ],
   "prereq_titles": [
    "需求从哪来：下游行业在买什么泵、为什么买",
    "行业格局：国产 / 外资主要玩家与自贡的生态位"
   ],
   "p": 0.1,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": false,
   "due": null,
   "due_flag": false
  },
  {
   "id": "recognition_drill",
   "title": "综合验收：10 张图认出泵型 + 说用途 / 场景 / 玩家",
   "objective": "10 张实物 / 照片 / 铭牌，能全部认对类型、说出 1 个用途、1 个需求场景、1 个代表厂家或品牌；错题进入回顾",
   "layer": 4,
   "layer_label": "综合验收",
   "prereqs": [
    "fields_id",
    "market_demand",
    "market_landscape",
    "market_price"
   ],
   "prereq_titles": [
    "现场 30 秒认泵：三步法 + 常见易混点",
    "需求从哪来：下游行业在买什么泵、为什么买",
    "行业格局：国产 / 外资主要玩家与自贡的生态位",
    "采购视角：价格由什么决定、交期与全生命周期成本"
   ],
   "p": 0.1,
   "r": null,
   "label": "new",
   "transfer": false,
   "attempts": 0,
   "failures_streak": 0,
   "unlocked": false,
   "due": null,
   "due_flag": false
  }
 ],
 "evidence": [
  {
   "ts": "2026-12-21 23:44",
   "concept": "pump_what",
   "concept_title": "泵是干什么的：一句话 + 采购常听到的几个词",
   "activity": "transfer",
   "score": 0.6,
   "hints": 0,
   "confidence": 0.7,
   "minutes": 5.0,
   "answer": "Q=800流量 H=25扬程；介质像渣浆；316L不够，想用2205/2507双相钢；低扬程大流量像轴流泵但介质更像渣浆泵"
  },
  {
   "ts": "2026-12-21 23:41",
   "concept": "axial_id",
   "concept_title": "认出轴流泵：长什么样、干什么用",
   "activity": "practice",
   "score": 0.8,
   "hints": 0,
   "confidence": null,
   "minutes": 3.0,
   "answer": "蒸发结晶选ZW轴流式蒸发循环泵；盐析冷析选ZLH立式化工轴流泵；下游不清楚"
  },
  {
   "ts": "2026-12-21 23:35",
   "concept": "axial_id",
   "concept_title": "认出轴流泵：长什么样、干什么用",
   "activity": "practice",
   "score": 0.6,
   "hints": 0,
   "confidence": null,
   "minutes": 5.0,
   "answer": "①轴流泵（对）②自贡轴流泵产品线/工艺完全不知道"
  },
  {
   "ts": "2026-12-21 23:25",
   "concept": "axial_id",
   "concept_title": "认出轴流泵：长什么样、干什么用",
   "activity": "teach",
   "score": 1.0,
   "hints": 0,
   "confidence": null,
   "minutes": 12.0,
   "answer": ""
  },
  {
   "ts": "2026-12-21 23:25",
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "activity": "practice",
   "score": 0.75,
   "hints": 0,
   "confidence": null,
   "minutes": 3.0,
   "answer": "离心径出；轴流轴出；混流斜出；蜗牛壳+顶出口最像轴流泵(错，应为离心泵)"
  },
  {
   "ts": "2026-12-21 23:21",
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "activity": "reteach",
   "score": 1.0,
   "hints": 0,
   "confidence": null,
   "minutes": 8.0,
   "answer": ""
  },
  {
   "ts": "2026-12-21 23:21",
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "activity": "retrieval",
   "score": 0.4,
   "hints": 0,
   "confidence": 1.0,
   "minutes": 3.0,
   "answer": "离心轴进轴出；轴流与混流轴进径出；渣浆=耐磨离心泵；循环泵脱硫泵是用途名；100%确定"
  },
  {
   "ts": "2026-12-20 19:55",
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "activity": "practice",
   "score": 0.9,
   "hints": 0,
   "confidence": null,
   "minutes": 2.0,
   "answer": "离心：轴进径出；轴流：轴进轴出；混流：轴进斜出（订正后立即复测）"
  },
  {
   "ts": "2026-12-20 19:53",
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "activity": "retrieval",
   "score": 0.4,
   "hints": 0,
   "confidence": null,
   "minutes": 2.0,
   "answer": "总结：Q流量H扬程；高流量低扬程=轴流或混流；离心泵轴进轴出、轴流泵轴进径出、混流在中间；渣浆=更耐磨的离心泵"
  },
  {
   "ts": "2026-12-20 19:34",
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "activity": "practice",
   "score": 0.7,
   "hints": 0,
   "confidence": null,
   "minutes": 5.0,
   "answer": "A离心泵；B循环泵；C混流泵；渣浆泵原理是离心泵"
  },
  {
   "ts": "2026-12-20 19:28",
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "activity": "teach",
   "score": 1.0,
   "hints": 0,
   "confidence": null,
   "minutes": 12.0,
   "answer": ""
  },
  {
   "ts": "2026-12-20 02:45",
   "concept": "pump_what",
   "concept_title": "泵是干什么的：一句话 + 采购常听到的几个词",
   "activity": "practice",
   "score": 0.8,
   "hints": 0,
   "confidence": null,
   "minutes": 5.0,
   "answer": "流量200立方米每小时；扬程32米；介质盐水；过流材质选316L防腐"
  },
  {
   "ts": "2026-12-20 02:42",
   "concept": "pump_what",
   "concept_title": "泵是干什么的：一句话 + 采购常听到的几个词",
   "activity": "teach",
   "score": 1.0,
   "hints": 0,
   "confidence": null,
   "minutes": 12.0,
   "answer": ""
  }
 ],
 "misconceptions": [
  {
   "concept": "pump_what",
   "concept_title": "泵是干什么的：一句话 + 采购常听到的几个词",
   "description": "把双相钢(2205/2507)当耐磨材料：双相钢解决耐腐蚀，浆体磨蚀要选高铬/橡胶/碳化硅或ZDQ耐磨耐蚀；且选泵先看介质再定泵型",
   "remediation": "",
   "seen_count": 1,
   "status": "open"
  },
  {
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "description": "看到蜗牛壳/蜗顶出口却判成轴流泵：蜗壳(蜗牛壳)是离心泵的独有标志；轴流泵是直筒+螺旋桨+长轴",
   "remediation": "",
   "seen_count": 1,
   "status": "open"
  },
  {
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "description": "再次把流向记反：离心=轴进轴出、轴流=轴进径出；纠正锚点：三泵的进都是轴进，只需记出——离心径出、轴流轴出、混流斜出",
   "remediation": "",
   "seen_count": 1,
   "status": "open"
  },
  {
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "description": "把离心泵与轴流泵的流向记反：正确为 离心=轴向进/径向出；轴流=轴向进/轴向出",
   "remediation": "",
   "seen_count": 1,
   "status": "open"
  },
  {
   "concept": "pump_families",
   "concept_title": "先分清两大类：叶片式 vs 容积式；离心 / 轴流 / 混流 / 渣浆的关系",
   "description": "把用途名（循环泵）当成泵型；应按结构方向识别轴流泵",
   "remediation": "",
   "seen_count": 1,
   "status": "open"
  }
 ]
};
