// 60个核心概念 - 分为4大类
export const coreConcepts = {
  // 第一组：价值投资基础概念（15个）
  valueInvesting: {
    title: "价值投资基础",
    description: "巴菲特投资哲学的根基理念",
    concepts: [
      { 
        id: 1, 
        name: "安全边际 (Margin of Safety)", 
        description: "以显著低于内在价值的价格买入股票，为投资失误预留缓冲空间。这是格雷厄姆教给巴菲特的最重要的投资原则。" 
      },
      { 
        id: 2, 
        name: "能力圈 (Circle of Competence)", 
        description: "只投资自己能够理解的业务，对于超出认知范围的行业坚决回避。知道自己的能力边界比能力本身更重要。" 
      },
      { 
        id: 3, 
        name: "内在价值 (Intrinsic Value)", 
        description: "企业在其剩余寿命中产生的现金流折现值。这是衡量投资的唯一标准，与市场价格无关。" 
      },
      { 
        id: 4, 
        name: "市场先生 (Mr. Market)", 
        description: "将市场视为一个情绪不稳定的伙伴，他每天都报出一个价格，但投资者不应该被他的情绪所左右。" 
      },
      { 
        id: 5, 
        name: "护城河 (Economic Moat)", 
        description: "企业抵御竞争对手的可持续竞争优势，如品牌、成本优势、网络效应、监管壁垒等。" 
      },
      { 
        id: 6, 
        name: "长期投资 (Long-term Investing)", 
        description: "买入股票就是买入企业的一部分，应该像拥有整个企业一样长期持有，而不是短期投机。" 
      },
      { 
        id: 7, 
        name: "价格与价值 (Price vs Value)", 
        description: "价格是付出的，价值是得到的。投资的关键在于以远低于价值的价格买入优质资产。" 
      },
      { 
        id: 8, 
        name: "复利效应 (Compound Interest)", 
        description: "世界第八大奇迹，时间是优质企业的朋友，长期持有让复利发挥最大威力。" 
      },
      { 
        id: 9, 
        name: "价值投资 (Value Investing)", 
        description: "以低于内在价值的价格购买资产，留足安全边际，长期持有，忽略市场短期波动。" 
      },
      { 
        id: 10, 
        name: "格雷厄姆-多德体系 (Graham-Dodd Method)", 
        description: "巴菲特继承的投资分析框架，强调定量分析、安全边际和理性决策。" 
      },
      { 
        id: 11, 
        name: "股票是企业所有权 (Stocks as Ownership)", 
        description: "购买股票就是购买企业的一部分，应该从企业主的角度思考投资。" 
      },
      { 
        id: 12, 
        name: "波动性与风险 (Volatility vs Risk)", 
        description: "价格波动不是风险，本金的永久损失才是风险。市场波动反而创造机会。" 
      },
      { 
        id: 13, 
        name: "确定性投资 (Certainty Investing)", 
        description: "只投资那些业务简单易懂、具有长期竞争优势、管理层优秀的确定性标的。" 
      },
      { 
        id: 14, 
        name: "逆向投资 (Contrarian Investing)", 
        description: "在别人恐惧时贪婪，在别人贪婪时恐惧。独立思考，不随波逐流。" 
      },
      { 
        id: 15, 
        name: "集中投资 (Concentrated Investing)", 
        description: "将资金集中在少数确定性高的投资机会上，而不是过度分散。" 
      },
    ]
  },

  // 第二组：企业分析框架（15个）
  businessAnalysis: {
    title: "企业分析框架",
    description: "评估企业质量的核心维度",
    concepts: [
      { 
        id: 16, 
        name: "商业模式 (Business Model)", 
        description: "企业如何创造、传递和获取价值。优秀的商业模式能够持续产生自由现金流。" 
      },
      { 
        id: 17, 
        name: "竞争优势 (Competitive Advantage)", 
        description: "企业相比竞争对手的独特优势，能够保护利润率和市场份额。" 
      },
      { 
        id: 18, 
        name: "管理层评估 (Management Evaluation)", 
        description: "评估管理层的能力、诚信和对股东利益的重视程度。人是投资的关键变量。" 
      },
      { 
        id: 19, 
        name: "ROE分析 (Return on Equity)", 
        description: "净资产收益率是衡量企业盈利能力的重要指标，优秀企业的ROE应持续高于15%。" 
      },
      { 
        id: 20, 
        name: "资本配置 (Capital Allocation)", 
        description: "管理层如何分配企业产生的现金流，包括再投资、分红、回购和收购。" 
      },
      { 
        id: 21, 
        name: "自由现金流 (Free Cash Flow)", 
        description: "企业产生的、可自由支配的现金，是衡量企业价值的黄金标准。" 
      },
      { 
        id: 22, 
        name: "轻资产业务 (Asset-light Business)", 
        description: "不需要大量资本投入就能增长的业务，能够产生更高的资本回报率。" 
      },
      { 
        id: 23, 
        name: "定价权 (Pricing Power)", 
        description: "企业提高价格而不损失市场份额的能力，是强大护城河的重要表现。" 
      },
      { 
        id: 24, 
        name: "品牌溢价 (Brand Premium)", 
        description: "强大的品牌能够带来客户忠诚度和定价优势，是最持久的竞争优势之一。" 
      },
      { 
        id: 25, 
        name: "规模经济 (Economies of Scale)", 
        description: "随着规模扩大，单位成本下降的优势，在分销、制造和研发中尤为明显。" 
      },
      { 
        id: 26, 
        name: "客户粘性 (Customer Stickiness)", 
        description: "客户转换成本高或习惯依赖强，使企业能够维持稳定的收入流。" 
      },
      { 
        id: 27, 
        name: "进入壁垒 (Barriers to Entry)", 
        description: "新竞争者进入市场的障碍，保护现有企业的利润率和市场地位。" 
      },
      { 
        id: 28, 
        name: "行业分析 (Industry Analysis)", 
        description: "评估行业竞争格局、增长前景和盈利潜力，选择优秀的赛道。" 
      },
      { 
        id: 29, 
        name: "企业文化的力量 (Corporate Culture)", 
        description: "优秀的企业文化能够激发员工创造力，降低管理成本，增强组织韧性。" 
      },
      { 
        id: 30, 
        name: "财务稳健性 (Financial Strength)", 
        description: "低负债、充足现金、稳定现金流，使企业能够抵御经济周期波动。" 
      },
    ]
  },

  // 第三组：投资心理学（15个）
  psychology: {
    title: "投资心理学",
    description: "投资成功的思维方式与行为准则",
    concepts: [
      { 
        id: 31, 
        name: "理性决策 (Rational Decision Making)", 
        description: "基于事实和逻辑做出投资决策，不受情绪和市场噪音影响。" 
      },
      { 
        id: 32, 
        name: "独立思考 (Independent Thinking)", 
        description: "不盲从市场共识，形成自己的判断，敢于在关键时候与众不同。" 
      },
      { 
        id: 33, 
        name: "耐心 (Patience)", 
        description: "等待最佳投资机会的出现，持有优质资产直到价值实现。" 
      },
      { 
        id: 34, 
        name: "纪律性 (Discipline)", 
        description: "坚持既定的投资原则，不因市场波动而改变策略。" 
      },
      { 
        id: 35, 
        name: "情绪控制 (Emotional Control)", 
        description: "在市场狂热时保持冷静，在恐慌时保持理性，不被恐惧和贪婪支配。" 
      },
      { 
        id: 36, 
        name: "认知偏差 (Cognitive Biases)", 
        description: "识别并克服确认偏误、锚定效应、过度自信等心理陷阱。" 
      },
      { 
        id: 37, 
        name: "长期视角 (Long-term Perspective)", 
        description: "关注企业长期价值创造，忽略短期业绩波动和市场情绪。" 
      },
      { 
        id: 38, 
        name: "机会成本 (Opportunity Cost)", 
        description: "每个投资选择都意味着放弃其他机会，需要比较不同选择的预期回报。" 
      },
      { 
        id: 39, 
        name: "亏损厌恶 (Loss Aversion)", 
        description: "人们对亏损的痛苦感受强于盈利的快乐，这可能导致非理性决策。" 
      },
      { 
        id: 40, 
        name: "确认偏误 (Confirmation Bias)", 
        description: "倾向于寻找支持自己观点的证据，忽视反面信息，需要主动寻求反对意见。" 
      },
      { 
        id: 41, 
        name: "从众心理 (Herd Mentality)", 
        description: "跟随大众行为的倾向，但投资成功往往需要逆市场而行。" 
      },
      { 
        id: 42, 
        name: "过度自信 (Overconfidence)", 
        description: "高估自己的预测能力和控制程度，导致承担过多风险。" 
      },
      { 
        id: 43, 
        name: "学习曲线 (Learning Curve)", 
        description: "持续学习，从错误中吸取教训，不断完善投资框架。" 
      },
      { 
        id: 44, 
        name: "决策记录 (Decision Journal)", 
        description: "记录投资决策的理由和预期，事后复盘以提高决策质量。" 
      },
      { 
        id: 45, 
        name: "投资心态 (Investment Temperament)", 
        description: "天生的性格对投资成功的影响可能比智商更大，需要了解自己。" 
      },
    ]
  },

  // 第四组：伯克希尔特色理念（15个）
  berkshire: {
    title: "伯克希尔特色理念",
    description: "巴菲特实践中的独特投资智慧",
    concepts: [
      { 
        id: 46, 
        name: "永久持有 (Buy and Hold Forever)", 
        description: "寻找值得永远持有的企业，频繁交易只会增加成本、降低回报。" 
      },
      { 
        id: 47, 
        name: "浮存金 (Float)", 
        description: "保险公司收取保费与支付理赔之间的时间差形成的可投资资金，是伯克希尔的秘密武器。" 
      },
      { 
        id: 48, 
        name: "收购整家企业 (Whole Company Acquisition)", 
        description: "相比仅仅购买股票，全资收购能够完全控制企业并保留优秀管理层。" 
      },
      { 
        id: 49, 
        name: "与优秀人为伍 (Partner with Great People)", 
        description: "与品格高尚、能力出众的管理者和企业家合作，他们创造的价值远超预期。" 
      },
      { 
        id: 50, 
        name: "股息政策 (Dividend Policy)", 
        description: "伯克希尔不分红，因为巴菲特相信自己再投资的回报高于股东自行投资的回报。" 
      },
      { 
        id: 51, 
        name: "股票回购 (Share Buybacks)", 
        description: "当股价低于内在价值时回购股票，是提升股东价值的有效方式。" 
      },
      { 
        id: 52, 
        name: "税务规划 (Tax Efficiency)", 
        description: "长期持有产生复利效应的同时，也延迟了资本利得税，提高实际回报。" 
      },
      { 
        id: 53, 
        name: "股东信沟通 (Shareholder Communication)", 
        description: "每年致股东信是与投资者沟通的重要方式，诚实、透明、教育性是其特点。" 
      },
      { 
        id: 54, 
        name: "股东大会 (Annual Meeting)", 
        description: "奥马哈的年度盛会是与股东互动的平台，也被称为'资本家的伍德斯托克'。" 
      },
      { 
        id: 55, 
        name: "保险业务 (Insurance Business)", 
        description: "保险是伯克希尔的基石业务，产生大量浮存金用于投资。" 
      },
      { 
        id: 56, 
        name: "多元化业务组合 (Diversified Operations)", 
        description: "伯克希尔的业务横跨保险、铁路、能源、零售等多个行业，相互独立又协同。" 
      },
      { 
        id: 57, 
        name: "再投资策略 (Reinvestment Strategy)", 
        description: "将业务产生的现金流再投资到更高回报的机会中，实现复利增长。" 
      },
      { 
        id: 58, 
        name: "不做的事情 (The Don't Do List)", 
        description: "明确不投的领域（如科技股早年），不做的交易（如敌意收购），也是投资哲学的一部分。" 
      },
      { 
        id: 59, 
        name: "接班人计划 (Succession Planning)", 
        description: "精心规划的继任安排确保伯克希尔的文化和价值在巴菲特之后延续。" 
      },
      { 
        id: 60, 
        name: "慈善捐赠 (Philanthropy)", 
        description: "将财富回馈社会，巴菲特承诺捐出99%的个人财富。" 
      },
    ]
  }
};
