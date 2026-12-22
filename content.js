/* 静态教学内容 —— 化工泵识泵 · 第一阶段（自贡工业泵 · 采购视角） */
window.PUMP_CONTENT = (function () {
  const IMG = {
    p68: "assets/img/products/68.webp", p74: "assets/img/products/74.webp", p75: "assets/img/products/75.webp",
    p72: "assets/img/products/72.webp", p71: "assets/img/products/71.webp", p56: "assets/img/products/56.webp",
    p63: "assets/img/products/63.webp", p51: "assets/img/products/51.webp", p10: "assets/img/products/10.webp",
    p65: "assets/img/products/65.jpg",  p28: "assets/img/products/28.jpg",  p40: "assets/img/products/40.jpg",
    p43: "assets/img/products/43.jpg",  p58: "assets/img/products/58.jpg",  p59: "assets/img/products/59.jpg",
    p44: "assets/img/products/44.jpg",  p46: "assets/img/products/46.jpg",  p45: "assets/img/products/45.jpg",
    p62: "assets/img/products/62.webp", p19: "assets/img/products/19.webp", p66: "assets/img/products/66.webp",
    p41: "assets/img/products/41.webp", p37: "assets/img/products/37.webp", p36: "assets/img/products/36.webp",
    p34: "assets/img/products/34.webp", p32: "assets/img/products/32.webp", p33: "assets/img/products/33.webp",
    p31: "assets/img/products/31.webp", p30: "assets/img/products/30.webp"
  };

  const company = {
    name: "四川省自贡工业泵有限责任公司",
    short: "自贡工业泵",
    facts: [
      ["1967", "建厂（自贡市工业泵厂）"],
      ["2005", "改制成立现公司"],
      ["400+ 亩", "自贡高新区 · 厂房 13 万㎡"],
      ["8000 台套", "年产工业泵"],
      ["41 系列 · 600+", "品种规格"],
      ["1.6 m", "化工轴流泵首台套（2020）"]
    ],
    intro: "前身是 1967 年建厂的「自贡市工业泵厂」，原机械工业部定点生产杂质泵和耐腐泵的重点企业；现为中国泵业协会重点骨干企业和理事单位、国家高新技术企业、专精特新「小巨人」。中国西部规模较大、品种规格较全的工业泵制造基地。",
    lines: [
      { name: "化工轴流泵", icon: "↗", scene: "盐化工 · 蒸发结晶 · 循环", models: "ZW · ZLH · ZWA · HZL · DJ", color: "teal" },
      { name: "化工离心泵", icon: "◉", scene: "化工流程 · 液下 · 管道 · 多级/双吸", models: "ZE · HZ · ZLF · IHG · SG · IS · D · ZVR", color: "blue" },
      { name: "渣浆泵", icon: "◈", scene: "矿山 · 脱硫 · 冶金 · 环保", models: "ZJY · ZZ · ZD · ZDQ · ZTD · ZLJ/ZLX · ZDSC", color: "amber" },
      { name: "多相输送泵", icon: "〰", scene: "油气 / 多相混输", models: "LY（API610）", color: "violet" },
      { name: "其他", icon: "＋", scene: "能量回收 · 高温 · 特殊工况", models: "液力透平 · ZHT · ZVR 高温熔盐泵 · 底置推进器", color: "slate" }
    ],
    photos: [
      { src: "assets/img/scenes/factory-1.webp", cap: "公司大门 · 自贡高新区金川路 66 号" },
      { src: "assets/img/scenes/factory-2.webp", cap: "厂区航拍（官网）" },
      { src: "assets/img/scenes/factory-3.webp", cap: "厂区环境（官网）" }
    ]
  };

  const types = [
    {
      id: "centrifugal", name: "离心泵", en: "Centrifugal Pump", color: "blue",
      tagline: "甩出去 · 轴进径出", flow: "轴向进 → 径向出", key: "蜗牛壳 + 轴进径出",
      memory: "离心「甩」——径向出",
      photos: [
        { src: IMG.p10, cap: "ZE 卧式化工流程泵（API610 / OH2）— 泵体像蜗牛壳，出口从壳顶出来" },
        { src: IMG.p63, cap: "HZ/HZJ/HZK 化工流程泵（OH1）" },
        { src: IMG.p32, cap: "SG 双吸泵 — 进口在两侧对进" },
        { src: IMG.p28, cap: "D 型卧式多级离心泵 — 长筒串多个叶轮" }
      ],
      identify: [
        "泵壳像蜗牛（蜗壳，越绕越大）—— 最强标志",
        "进口在叶轮中心（轴向），出口从壳边或壳顶出来（径向）",
        "卧式常见：电机 → 联轴器 → 轴承箱 → 泵体",
        "变体长相：多级=长筒串叶轮；双吸=两侧对进；液下=立式长轴插在槽池里；管道=立式、进出口同轴"
      ],
      principle: "叶轮高速旋转，液体从叶轮中心（轴向）进入，被叶片甩向外缘（径向），速度升、压力升，沿蜗壳收集后从出口排出。",
      params: ["中高扬程", "中等流量", "多级可做到很高扬程", "关阀启动（零流量功率最小）"],
      uses: ["化工流程输送（酸碱盐溶液、溶剂）", "供水 / 循环水 / 冷却水", "多级：锅炉给水、高扬程输送", "双吸：大流量泵站、水厂"],
      zigong: [
        { m: "ZE", n: "卧式化工流程泵（API610 / OH2）" }, { m: "HZ/HZJ/HZK", n: "化工流程泵（OH1）" },
        { m: "ZXF", n: "小流量化工离心泵（OH1）" }, { m: "ZLF", n: "立式液下化工泵" },
        { m: "IHG", n: "立式管道化工泵" }, { m: "SG", n: "双吸泵" }, { m: "IS", n: "单级单吸离心泵" },
        { m: "D / 自平衡", n: "卧式多级离心泵" }, { m: "ZVR", n: "高温熔盐泵" }
      ],
      confuse: "别被「出口朝上」带偏：轴流泵也是竖管朝上，但没有蜗壳。先找蜗牛壳 → 有就是离心。",
      variants: [
        { name: "单级单吸", models: "IS", img: IMG.p33, note: "最基础形态：一个叶轮、一侧进口" },
        { name: "双吸", models: "SG", img: IMG.p32, note: "大流量：两侧同时进液，轴向力自平衡" },
        { name: "多级", models: "D / 自平衡多级", img: IMG.p28, note: "多个叶轮串联 → 高扬程" },
        { name: "管道泵", models: "IHG", img: IMG.p34, note: "立式、进出口同轴，直接装在管路上" },
        { name: "液下泵", models: "ZLF", img: IMG.p65, note: "立式长轴伸入槽/池，泵头浸在液体里" },
        { name: "流程泵", models: "ZE / HZ", img: IMG.p10, note: "化工装置主力；API610 OH2 / OH1" }
      ]
    },
    {
      id: "axial", name: "轴流泵", en: "Axial Flow Pump", color: "teal",
      tagline: "推过去 · 轴进轴出", flow: "轴向进 → 轴向出", key: "立式粗管 + 螺旋桨",
      memory: "轴流「穿」——轴向出",
      photos: [
        { src: IMG.p68, cap: "ZW 型轴流式蒸发循环泵 — 大壳体/大法兰、低扬程大流量" },
        { src: IMG.p74, cap: "ZLH 型立式化工轴流泵（冷析）— 立式、细长" },
        { src: IMG.p75, cap: "ZLH 型立式化工轴流泵（盐析）" },
        { src: IMG.p56, cap: "ZWA 型环管化工轴流泵" },
        { src: IMG.p71, cap: "HZL 型立式轴流泵" }
      ],
      identify: [
        "立式长轴：电机在顶上，长轴垂直伸进泵坑/池里",
        "直筒形泵体 + 喇叭口 + 导叶体 —— 没有蜗壳",
        "叶轮像螺旋桨（大桨叶，通常 2–7 片）",
        "大管径、流量大、扬程低；进出口在一条竖线上（像立着的粗管子）"
      ],
      principle: "叶轮像螺旋桨一样旋转，把液体顺着轴向（沿轴）推着走；经过导叶整流、扩压后沿排出管流出（立式泵在顶部经弯管引出）。",
      params: ["低扬程 · 大流量", "比转速高", "开阀启动（关阀时功率大，不能关阀启动）", "常见几米~十几米扬程"],
      uses: ["盐化工 / 制盐：蒸发结晶强制循环", "制盐：盐析 / 冷析", "循环水 / 泵站 / 调水", "大流量循环输送"],
      zigong: [
        { m: "ZW", n: "轴流式蒸发循环泵 → 蒸发结晶强制循环" },
        { m: "ZLH", n: "立式化工轴流泵 → 盐析 / 冷析" },
        { m: "ZWA", n: "环管化工轴流泵 → 环管蒸发/结晶" },
        { m: "HZL", n: "立式轴流泵 → 大流量循环输送" },
        { m: "DJ", n: "轴流式搅拌器（同线）" }
      ],
      confuse: "轴流泵 = 直筒 + 螺旋桨叶轮 + 长轴；没有蜗壳。看到蜗壳就绝不是轴流泵；大流量低扬程的「循环泵」很多是轴流/混流。",
      story: "2020 年，自贡工业泵研制出口径 1.6 m 的化工轴流泵（蒸发结晶领域），获评四川省首台套，打破国外垄断。",
      variants: [
        { name: "蒸发循环", models: "ZW", img: IMG.p68, note: "蒸发结晶强制循环：大流量、低扬程" },
        { name: "立式 盐析/冷析", models: "ZLH", img: IMG.p74, note: "制盐盐析 / 冷析工序" },
        { name: "环管", models: "ZWA", img: IMG.p56, note: "环管式蒸发结晶流程" },
        { name: "立式轴流", models: "HZL", img: IMG.p71, note: "大流量循环输送" }
      ]
    },
    {
      id: "mixed", name: "混流泵", en: "Mixed Flow Pump", color: "violet",
      tagline: "斜着出 · 轴进斜出", flow: "轴向进 → 斜向出", key: "离心与轴流的中间型",
      memory: "混流「斜」——斜向出",
      photos: [],
      identify: [
        "外形介于离心与轴流之间：蜗壳式或导叶式",
        "出口斜向（与泵轴约成 30–60° 夹角）—— 既不垂直也不在一条直线上",
        "叶轮是混流式（斜流）叶片，扬程/流量居中",
        "常见立式或卧式，大流量循环/调水场景"
      ],
      principle: "叶轮同时利用离心力和推力：液体轴向进入，斜向流出。",
      params: ["中扬程 · 中大流量", "介于离心（高扬程小流量）与轴流（低扬程大流量）之间"],
      uses: ["大流量循环", "区域调水 / 排灌", "电厂循环水"],
      zigong: [{ m: "ZHH / 混流泵", n: "自贡传统产品线（官网现列阵以最新样本为准）" }],
      confuse: "认混流泵靠「斜」：看出口方向，与轴成斜角。它既不是蜗壳径向，也不是直管轴向。",
      variants: [
        { name: "混流泵（斜流泵）", models: "ZHH 系列（以最新样本为准）", img: null, note: "官网当前产品中心列的是轴流/离心/渣浆；混流泵为历史产品线，供参考" }
      ]
    },
    {
      id: "slurry", name: "渣浆泵", en: "Slurry Pump", color: "amber",
      tagline: "离心泵 + 耐磨铠甲", flow: "同离心：轴向进 → 径向出", key: "厚泵壳 + 可换内衬",
      memory: "带砂带渣 = 离心泵穿铠甲",
      photos: [
        { src: IMG.p43, cap: "ZJY 系列卧式渣浆泵（双泵壳）— 厚重泵壳 + 大法兰" },
        { src: IMG.p19, cap: "ZZ 型双泵壳渣浆泵" },
        { src: IMG.p58, cap: "ZD 系列渣浆泵（单泵壳）" },
        { src: IMG.p44, cap: "ZTD 型烟气脱硫泵" },
        { src: IMG.p46, cap: "ZLJ 系列立式液下渣浆泵（泵头浸在浆池里）" },
        { src: IMG.p62, cap: "ZDSC 碳化硅渣浆泵" }
      ],
      identify: [
        "泵壳厚重；常见双泵壳 + 可换内衬（高铬合金 / 橡胶 / 碳化硅）",
        "大法兰口、宽流道、叶轮叶片少而宽（让固体颗粒通过）",
        "轴承箱粗壮；副叶轮密封或填料密封；出口可旋转角度安装",
        "传动常见皮带轮 / 减速机（转速可调）；也有立式液下（泵头浸入浆池）"
      ],
      principle: "本质是离心泵：叶轮甩出浆体；用耐磨材料与宽流道让固体颗粒顺利通过，用副叶轮/填料挡住浆液外漏。",
      params: ["中低扬程 · 中~大流量", "看固含 / 粒径 / 磨蚀性 / 腐蚀性", "转速可调（降速减磨）"],
      uses: ["矿山：尾矿 / 精矿 / 旋流器给料", "电力：除灰 / 烟气脱硫（ZTD）", "冶金：高炉渣 / 氧化铝", "化工：含固浆料（ZDQ）", "环保：清淤 / 疏浚"],
      zigong: [
        { m: "ZJY / ZZ", n: "卧式渣浆泵（双泵壳，可换内衬）" }, { m: "ZD", n: "渣浆泵（单泵壳）" },
        { m: "ZDQ", n: "耐磨耐腐蚀化工渣浆泵" }, { m: "ZTD", n: "烟气脱硫泵" },
        { m: "ZLJ / ZLX", n: "立式液下渣浆泵" }, { m: "ZDSC", n: "碳化硅渣浆泵（强磨蚀）" }
      ],
      confuse: "渣浆泵也是离心泵（流向一样：轴进径出），区别在「过流部件耐磨」。它是按介质命名的耐磨版，不是第四种流向。",
      variants: [
        { name: "双泵壳", models: "ZJY / ZZ", img: IMG.p43, note: "外壳 + 可换内衬；换衬不换壳" },
        { name: "单泵壳", models: "ZD", img: IMG.p58, note: "结构简单，整体铸造" },
        { name: "耐磨耐蚀化工", models: "ZDQ", img: IMG.p59, note: "既磨蚀又腐蚀的化工浆料" },
        { name: "烟气脱硫", models: "ZTD", img: IMG.p44, note: "石灰石/石膏浆液循环" },
        { name: "立式液下", models: "ZLJ / ZLX", img: IMG.p46, note: "泵头插在浆池/坑内" },
        { name: "碳化硅", models: "ZDSC", img: IMG.p62, note: "强磨蚀工况" }
      ]
    }
  ];

  const scenes = [
    {
      id: "evap", title: "盐化工 · 蒸发结晶强制循环", short: "蒸发结晶",
      photo: "assets/img/scenes/case-wastewater.webp", photoCap: "官网客户案例：含盐废水蒸发结晶项目",
      tags: ["轴流泵", "ZW 轴流式蒸发循环泵"],
      type: "axial", tone: "teal",
      conditions: [
        ["介质", "盐溶液 / 晶浆（含盐、易结晶）"],
        ["特点", "流量很大、扬程低；长期连续运行"],
        ["工程重点", "大流量循环、耐蚀、耐温、抗结晶沉积"]
      ],
      why: "蒸发罐里的料液要每小时循环很多遍，走「加热室 → 闪蒸 → 回罐」；流量大、扬程只需克服一段换热器和管路的阻力 —— 这正是轴流泵的舒适区（低扬程、大流量）。",
      models: "ZW 轴流式蒸发循环泵；ZLH（盐析/冷析）；ZWA 环管；Φ1000~1800mm 大型蒸发循环泵",
      buyer: "问清：循环流量 Q、加热室温差/阻力（H）、温度、氯离子浓度、材质（双相钢/钛/衬里）、密封形式。",
      diagram: "evap"
    },
    {
      id: "process", title: "化工装置 · 流程输送", short: "化工流程",
      photo: "assets/img/scenes/case-ethanol.webp", photoCap: "官网客户案例：6 万吨/年燃料乙醇项目",
      tags: ["离心泵", "ZE / HZ 化工流程泵"],
      type: "centrifugal", tone: "blue",
      conditions: [
        ["介质", "酸碱盐溶液、溶剂、中间产品"],
        ["特点", "中高扬程；流量按工艺定；连续/间歇"],
        ["工程重点", "材质与密封、API610 标准、备件寿命"]
      ],
      why: "工艺装置要求「把液体从储罐/塔器送到下一工序」，扬程要克服塔高、换热器和管路 —— 离心流程泵是化工装置的主力；危险/易泄漏介质还会要求双端面机封 + 冲洗方案。",
      models: "ZE（API610 OH2）、HZ/HZJ/HZK（OH1）、ZXF 小流量、ZHL、ZVR 高温熔盐泵",
      buyer: "问清：介质名称与浓度、pH/氯离子、温度、Q/H、NPSHa、密封方案、防爆电机、材质（316L/2205/2507/衬里）。",
      diagram: "process"
    },
    {
      id: "fgd", title: "电力 / 钢铁 · 烟气脱硫（FGD）", short: "烟气脱硫",
      photo: "assets/img/scenes/case-power.webp", photoCap: "官网客户案例：河源电厂项目",
      tags: ["渣浆泵", "ZTD 烟气脱硫泵"],
      type: "slurry", tone: "amber",
      conditions: [
        ["介质", "石灰石浆液 / 石膏浆液（固含约 10–20%）"],
        ["特点", "大流量、中等扬程；磨蚀 + 腐蚀；含氯离子"],
        ["工程重点", "过流件耐磨耐蚀、可换内衬、脱硫专用水力设计"]
      ],
      why: "吸收塔要靠「浆液循环泵」把浆液不断打上喷淋层，与烟气逆流接触；浆液含石膏颗粒、有腐蚀性和磨损性 —— 所以用专为脱硫工况设计的 ZTD 渣浆泵（耐磨耐蚀、抗堵塞）。",
      models: "ZTD 烟气脱硫泵（自贡品名 ZTD型烟气脱硫泵）；ZDQ / ZDSC 可选",
      buyer: "问清：浆液固含与氯离子浓度、pH、Q/H、温度、衬里材质（Cr26 / 橡胶 / 碳化硅）、机封/副叶轮方案、备件包价格。",
      diagram: "fgd"
    },
    {
      id: "mine", title: "矿山 · 选矿与尾矿输送", short: "矿山尾矿",
      photo: "assets/img/scenes/case-salt-calcium.webp", photoCap: "官网客户案例：盐钙联产综合利用节能技改项目（现场管路）",
      tags: ["渣浆泵", "ZJY / ZZ 双泵壳渣浆泵"],
      type: "slurry", tone: "amber",
      conditions: [
        ["介质", "矿浆 / 尾矿（固含高、颗粒粗、磨蚀强）"],
        ["特点", "大流量、中低扬程；长周期连续；磨损是主要失效"],
        ["工程重点", "高铬合金/橡胶内衬、转速、皮带传动、备件寿命"]
      ],
      why: "球磨机出来的矿浆要经过旋流器分级、再送到尾矿库，颗粒硬、磨蚀强 —— 渣浆泵用厚泵壳 + 可换内衬 + 宽流道叶轮扛磨蚀；双泵壳换内衬不换壳，长期更省。",
      models: "ZJY / ZZ 双泵壳；ZD 单泵壳；ZLJ/ZLX 液下；ZDSC 碳化硅（强磨蚀）",
      buyer: "问清：浆体密度、固含、最大粒径、pH、Q/H、输送距离、转速/皮带或减速机、内衬材质、易损件成套报价。",
      diagram: "mine"
    },
    {
      id: "water", title: "工业循环水 / 调水 · 大流量低扬程", short: "循环水 / 调水",
      photo: "assets/img/scenes/case-soda.webp", photoCap: "官网客户案例：土耳其天然碱项目 60 万吨纯碱项目（现场安装）",
      tags: ["轴流泵 / 混流泵", "HZL / ZLH / 混流泵"],
      type: "axial", tone: "teal",
      conditions: [
        ["介质", "清水 / 循环水 / 冷却水（含少量悬浮物）"],
        ["特点", "流量很大、扬程低（几米~十几米）"],
        ["工程重点", "效率、汽蚀余量、安装形式（立式长轴/潜水）、液位变化"]
      ],
      why: "循环水泵站要把大量水提升几米到十几米、送进冷却塔或管网，流量巨大但扬程很低 —— 轴流泵/混流泵在这类工况效率最高；如果扬程更高一些，就选混流或离心。",
      models: "HZL 立式轴流泵、ZLH 立式化工轴流泵、ZHH 混流泵（以最新样本为准）",
      buyer: "问清：Q/H、安装高度与液位、NPSHa、电压/电机、叶片角度可调与否、是否潜水/长轴。",
      diagram: "water"
    }
  ];

  const compare = {
    cols: ["", "离心泵", "轴流泵", "混流泵", "渣浆泵"],
    rows: [
      ["看家标志", "蜗壳（蜗牛壳）", "立式长轴 + 直筒 + 螺旋桨", "斜向出口（介于两者间）", "厚泵壳 + 可换内衬"],
      ["流向", "轴向进 → 径向出", "轴向进 → 轴向出", "轴向进 → 斜向出", "同离心（轴向进 → 径向出）"],
      ["叶轮", "闭式/开式离心叶轮", "螺旋桨式大叶片（2–7 片）", "混流（斜流）叶片", "宽流道、少叶片、厚叶轮"],
      ["扬程 / 流量", "中高扬程 / 中等流量", "低扬程 / 大流量", "中扬程 / 中大流量", "中低扬程 / 中大流量（看固含）"],
      ["典型介质", "化工溶液、清水、油品", "清水、循环水、盐溶液", "清水、循环水", "含固浆体（矿浆、灰浆、石膏浆液）"],
      ["典型场景", "化工流程、供水、多级给水、双吸泵站", "蒸发结晶、盐析冷析、循环水", "调水、排灌、循环水", "矿山、脱硫、冶金、环保"],
      ["自贡型号", "ZE / HZ / ZLF / IHG / SG / IS / D", "ZW / ZLH / ZWA / HZL", "ZHH 混流泵（以样本为准）", "ZJY / ZZ / ZD / ZDQ / ZTD / ZLJ / ZLX / ZDSC"],
      ["记住它", "离心「甩」——径出", "轴流「穿」——轴出", "混流「斜」——斜出", "离心泵穿耐磨铠甲"]
    ]
  };

  const naming = {
    structure: ["离心泵", "轴流泵", "混流泵", "渣浆泵（离心耐磨版）"],
    usage: ["循环泵", "给水泵", "脱硫泵", "加药泵", "盐水泵", "液下泵", "管道泵", "多级泵", "输油泵"],
    rule: "按用途叫的名字（循环泵/脱硫泵/液下泵…）只是「干什么活」；按结构叫的名字（离心/轴流/混流/渣浆）才是「长什么样、怎么流」。听到用途名，追问一句：结构上是哪种？"
  };

  const materials = [
    { name: "铸铁", use: "清水、一般中性液体；便宜", tag: "常规", tone: "slate" },
    { name: "316L 不锈钢", use: "一般腐蚀性介质（有机酸、稀碱）；不耐高氯、不耐磨", tag: "耐蚀", tone: "blue" },
    { name: "2205 / 2507 双相钢", use: "含氯离子、海水、盐水等腐蚀主导工况（耐点蚀）；不是耐磨材料", tag: "耐蚀", tone: "blue" },
    { name: "高铬合金 Cr26 / Cr27", use: "矿浆、灰浆、尾矿等强磨蚀渣浆（渣浆泵常用内衬）", tag: "耐磨", tone: "amber" },
    { name: "天然橡胶 / 衬胶", use: "中细颗粒、低酸价的浆体；耐蚀也耐一定磨蚀（适应低转速）", tag: "耐磨", tone: "amber" },
    { name: "碳化硅 SiC", use: "强磨蚀、强腐蚀（如脱硫、硅粉、强冲刷）", tag: "耐磨+耐蚀", tone: "teal" },
    { name: "904L / 哈氏合金", use: "强腐蚀（高温浓硫酸、磷酸等）；价格高", tag: "强耐蚀", tone: "violet" }
  ];

  const procurement = {
    questions: [
      ["介质", "名称、浓度、pH、氯离子 / 固含、最大粒径"],
      ["流量 Q", "m³/h（正常/最大/最小）"],
      ["扬程 H", "m（装置所需，含管路/设备阻力）"],
      ["温度", "℃；高温还要看密封 / 冷却"],
      ["材质", "过流部件：耐蚀 vs 耐磨，谁主导"],
      ["密封", "机械密封 / 填料 / 副叶轮；冲洗方案"],
      ["安装", "卧式 / 立式长轴 / 液下 / 管道；安装尺寸"],
      ["配套", "电机功率、防爆等级、传动（直联/皮带/减速机）、变频"]
    ],
    price_factors: ["过流材质（铸铁 → 不锈钢 → 高铬 → 碳化硅，价差大）", "密封形式（填料 → 单端面 → 双端面机封）", "电机功率、电压、防爆", "传动方式（直联 / 皮带 / 减速机 / 变频）", "口径、数量、备件包与交期", "全生命周期成本：效率 / 电费 / 易损件寿命"],
    market: {
      demand: [
        ["盐化工 / 制盐 / 蒸发结晶", "轴流泵/蒸发循环泵、化工流程泵", "自贡化工轴流泵主战场"],
        ["化工（氯碱、纯碱、化肥、石化）", "化工流程泵（离心）、液下泵", "API610 流程泵、耐蚀材质"],
        ["矿山 / 选矿 / 尾矿", "渣浆泵（双泵壳/单泵壳/液下）", "高铬、橡胶、碳化硅内衬"],
        ["电力 / 钢铁 脱硫与除灰", "脱硫泵、渣浆泵", "ZTD 等耐磨耐蚀"],
        ["环保 / 高盐废水零排放", "蒸发循环泵、化工流程泵", "蒸发结晶、MVR"],
        ["循环水 / 调水", "轴流泵 / 混流泵", "低扬程大流量"]
      ],
      players: [
        ["国际品牌", "格兰富、荏原（Ebara）、KSB、威乐（Wilo）", "高端/外资项目"],
        ["渣浆泵国际", "Warman（Weir）、美卓（Metso）", "矿山/脱硫高端"],
        ["国内综合", "凯泉、南方泵业、连成、长沙水泵", "清水泵/循环水/城建"],
        ["国内杂质泵", "石家庄工业泵、自贡工业泵", "渣浆泵、脱硫泵、蒸发循环泵、化工轴流泵"]
      ],
      sources: ["上市公司年报/招股书（凯泉、南方泵业、大元泵业等）", "中国通用机械工业协会 / 泵业分会文件", "电力/化工招标网、中标公告", "展会（泵阀展）、同行询价、客户现场"]
    }
  };

  const quizImages = [
    { img: IMG.p68, cap: "ZW 型轴流式蒸发循环泵", answer: "axial", why: "大壳体/大法兰、轴流式：ZW 型是蒸发结晶强制循环用轴流泵。" },
    { img: IMG.p10, cap: "ZE 卧式化工流程泵（API610/OH2）", answer: "centrifugal", why: "蜗壳明显、出口在壳顶（径向）；标准化工离心流程泵。" },
    { img: IMG.p19, cap: "ZZ 型双泵壳渣浆泵", answer: "slurry", why: "厚重双泵壳蓝色壳体、大法兰 = 渣浆泵。" },
    { img: IMG.p74, cap: "ZLH 型立式化工轴流泵（冷析）", answer: "axial", why: "立式细长、长轴泵体 = 立式轴流泵（盐析/冷析）。" },
    { img: IMG.p32, cap: "SG 型双吸泵", answer: "centrifugal", why: "双吸离心泵：两侧对进、蜗壳上方出口。" },
    { img: IMG.p44, cap: "ZTD 型烟气脱硫泵", answer: "slurry", why: "脱硫泵属于渣浆泵类（耐磨耐蚀离心泵）。" },
    { img: IMG.p28, cap: "D 型卧式多级离心泵", answer: "centrifugal", why: "长筒串多个叶轮 = 多级离心泵（高扬程）。" },
    { img: IMG.p56, cap: "ZWA 型环管化工轴流泵", answer: "axial", why: "环管蒸发结晶用轴流泵（低扬程大流量）。" },
    { img: IMG.p58, cap: "ZD 系列渣浆泵（单泵壳）", answer: "slurry", why: "厚泵壳、大法兰渣浆泵（单泵壳）。" },
    { img: IMG.p63, cap: "HZ/HZJ/HZK 化工流程泵（OH1）", answer: "centrifugal", why: "OH1 化工流程泵 = 离心泵。" },
    { img: IMG.p46, cap: "ZLJ 立式液下渣浆泵", answer: "slurry", why: "立式液下：泵头浸在浆池里，是渣浆泵族。" },
    { img: IMG.p65, cap: "ZLF 立式液下化工泵", answer: "centrifugal", why: "液下泵是离心泵的立式长轴变体（化工泵）。" },
    { img: IMG.p62, cap: "ZDSC 碳化硅渣浆泵", answer: "slurry", why: "ZDSC：碳化硅渣浆泵，强磨蚀工况。" },
    { img: IMG.p71, cap: "HZL 型立式轴流泵", answer: "axial", why: "立式轴流泵（大流量循环输送）。" },
    { img: IMG.p34, cap: "IHG 立式管道化工泵", answer: "centrifugal", why: "管道泵：立式、进出口同轴，是离心泵。" },
    { img: IMG.p43, cap: "ZJY 系列卧式渣浆泵（双泵壳）", answer: "slurry", why: "双泵壳渣浆泵，可换内衬。" }
  ];

  const quizText = [
    { q: "看到泵壳像「蜗牛壳」（蜗壳），最可能是哪类泵？", options: ["离心泵", "轴流泵", "混流泵", "容积泵"], answer: 0, why: "蜗壳是离心泵的标志；轴流泵是直筒，混流泵是斜向出口。" },
    { q: "「立式长轴 + 直筒泵体 + 螺旋桨叶轮 + 轴向进轴向出」是哪类泵？", options: ["离心泵", "轴流泵", "渣浆泵", "齿轮泵"], answer: 1, why: "轴流泵：像一根大管子里装了电风扇。" },
    { q: "渣浆泵按工作原理属于哪一类？", options: ["容积泵", "轴流泵", "离心泵的耐磨版", "混流泵"], answer: 2, why: "渣浆泵本质是离心泵，把过流部件做成耐磨（厚泵壳/内衬/宽流道）。" },
    { q: "含 20% 石膏晶体的脱硫浆液，过流件应优先考虑什么？", options: ["2205 双相钢（耐蚀）", "高铬合金 / 橡胶 / 碳化硅（耐磨）", "普通铸铁", "铝合金"], answer: 1, why: "浆体磨蚀是主导：要耐磨材料；2205/2507 解决的是耐氯离子腐蚀，不耐磨。" },
    { q: "「循环泵」「脱硫泵」「液下泵」这些叫法属于？", options: ["按结构的泵型", "按用途/安装的叫法", "按功率的等级", "按厂家的型号"], answer: 1, why: "它们按用途/安装命名；按结构的泵型是离心/轴流/混流/渣浆。被问到时追问：结构上是哪种？" },
    { q: "选泵的第一步先看什么？", options: ["先看价格", "先看介质（含固/腐蚀/温度）", "先看电机品牌", "先看泵的颜色"], answer: 1, why: "先看介质决定泵型与材质；再看 Q/H 定大小与功率。" },
    { q: "「流量大、扬程低」的循环水/蒸发结晶循环，优先考虑哪类泵？", options: ["多级离心泵", "轴流泵 / 混流泵", "柱塞泵", "齿轮泵"], answer: 1, why: "低扬程大流量是轴流/混流泵的舒适区（如 ZW、ZLH、ZWA）。" },
    { q: "为什么轴流泵要「开阀启动」，而离心泵可以「关阀启动」？", options: ["轴流泵关阀时功率很大，容易烧电机", "轴流泵没有电机", "离心泵不能关阀", "两者都必须关阀"], answer: 0, why: "轴流泵在零流量时轴功率高，要开阀启动；离心泵零流量功率最小，可关阀启动。" },
    { q: "自贡工业泵的「ZW」型属于哪条产品线、用在什么工艺？", options: ["化工离心泵 · 供水", "化工轴流泵 · 蒸发结晶强制循环", "渣浆泵 · 矿山", "多相输送泵 · 油气"], answer: 1, why: "ZW 型轴流式蒸发循环泵，主打盐化工/蒸发结晶强制循环。" },
    { q: "「316L 用在含 20% 石膏晶体的浆液」最大的问题是什么？", options: ["太贵了", "不耐磨蚀，很快会被冲蚀", "不耐水", "不能焊接"], answer: 1, why: "316L 耐一般腐蚀，但耐磨性差；浆体磨蚀要选高铬/橡胶/碳化硅，或耐磨耐蚀组合 ZDQ。" }
  ];

  return { IMG, company, types, scenes, compare, naming, materials, procurement, quizImages, quizText };
})();
