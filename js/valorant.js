/**
 * valorant.js — 无畏契约段位测试
 * 36道题，完全基于VALORANT游戏知识
 * 段位体系：黑铁 I/II/III → 青铜 → 白银 → 黄金 → 铂金 → 钻石 → 超凡 → 神话 → 无畏战魂
 */

// ============================================================
// 段位结果定义（真实游戏体系：9大段位，含27个小段位）
// ============================================================
const VALORANT_RESULTS = [
  // ---- 黑铁 Iron ----
  {
    key: 'iron1', tier: 1, group: 'iron', groupName: '黑铁 Iron',
    name: '黑铁 Ⅰ', subtitle: '刚刚踏入这个世界的新人', rank_badge: 'IRON I',
    emoji: '⚫', gradient: 'linear-gradient(135deg,#44403c,#78716c)', textColor:'#fff',
    tierLabel: '1/3', desc: '你是VALORANT世界中最最基础的存在——黑铁Ⅰ。你甚至还没有搞清楚地图的布局，不知道为什么要买甲，技能乱丢、枪法飘忽。这些都没关系，每一个传奇玩家的故事都是从这里开始的。放下包袱，从认识地图开始，把每张地图的A/B点位先跑熟。记住：不送人头就是最大的贡献。建议每天花10分钟在训练场熟悉武器后座力，不要急，慢慢来，传奇就在前方等着你。'
  },
  {
    key: 'iron2', tier: 2, group: 'iron', groupName: '黑铁 Iron',
    name: '黑铁 Ⅱ', subtitle: '开始认识这个游戏', rank_badge: 'IRON II',
    emoji: '⚫', gradient: 'linear-gradient(135deg,#57534e,#78716c)', textColor:'#fff',
    tierLabel: '2/3', desc: '黑铁Ⅱ意味着你已经开始理解这个游戏的基本逻辑——你大概知道什么叫进攻什么叫防守，能在比赛中存活稍长时间了。但你的经济管理意识几乎为零，经常在该省钱的时候全买，该起枪的时候裸奔。你的枪法依然飘忽，爆头全靠运气而非技术。建议继续熟悉武器手感，试着在训练场打完一整局机器人的同时练习压枪。保持耐心，你的进步空间巨大。'
  },
  {
    key: 'iron3', tier: 3, group: 'iron', groupName: '黑铁 Iron',
    name: '黑铁 Ⅲ', subtitle: '即将脱离新手村', rank_badge: 'IRON III',
    emoji: '🟫', gradient: 'linear-gradient(135deg,#78716c,#a8a29e)', textColor:'#fff',
    tierLabel: '3/3', desc: '黑铁Ⅲ是你在新人村的最后阶段。你已经见过足够的死亡，对地图有了基本概念，能在比赛中偶尔拿到击杀。你的技能使用开始有一点点章法，但经常在错误的时机使用，或者用了技能却跟不上后续动作。你的经济管理仍然混乱，队友经常被你搞得一头雾水。别急，用心记住：每张地图的烟、闪、绊索在哪里，明白什么时候该跟着队友走，你离青铜只差一步了。'
  },
  // ---- 青铜 Bronze ----
  {
    key: 'bronze1', tier: 4, group: 'bronze', groupName: '青铜 Bronze',
    name: '青铜 Ⅰ', subtitle: '跨过新手的门槛', rank_badge: 'BRONZE I',
    emoji: '🟤', gradient: 'linear-gradient(135deg,#92400e,#b45309)', textColor:'#fff',
    tierLabel: '1/3', desc: '恭喜你正式告别了黑铁！青铜Ⅰ的你有了一定的游戏经验，已经开始知道什么时候该买枪、什么时候该省钱。你的技能使用仍然不够精准，但至少不会在无人的角落浪费所有技能。你开始注意队友的存在，但协防意识薄弱，经常出现队友在前面打你在后面看戏的情况。建议从一两个角色开始练起，把他们的技能机制和配合方式吃透，这将是你冲击白银的关键。'
  },
  {
    key: 'bronze2', tier: 5, group: 'bronze', groupName: '青铜 Bronze',
    name: '青铜 Ⅱ', subtitle: '有了自己的游戏节奏', rank_badge: 'BRONZE II',
    emoji: '🟤', gradient: 'linear-gradient(135deg,#b45309,#d97706)', textColor:'#fff',
    tierLabel: '2/3', desc: '青铜Ⅱ的你已经有了一点点"游戏感觉"，能在某些回合中做出正确的决策。你开始理解不同武器的适用场景，知道了Ghost适合中距离、Phantom和Vandal是步枪主力。你在比赛中的存活时间明显变长，偶尔能打出一两个精彩操作。但你的问题在于：太依赖感觉而非逻辑，经常在信息不足的情况下做出判断。多观察小地图，记住敌方可能出现的位置，青铜Ⅲ在向你招手。'
  },
  {
    key: 'bronze3', tier: 6, group: 'bronze', groupName: '青铜 Bronze',
    name: '青铜 Ⅲ', subtitle: '青铜顶峰，即将突破', rank_badge: 'BRONZE III',
    emoji: '🥉', gradient: 'linear-gradient(135deg,#d97706,#fbbf24)', textColor:'#1a1a2e',
    tierLabel: '3/3', desc: '青铜Ⅲ是一个承上启下的段位。你已经能稳定地拿到击杀，对地图和角色有了相当的认识。你的经济管理有明显进步，不会再出现无脑全买或者全程裸奔的情况。但你在高压环境下容易失误——关键回合经常因为紧张而做出错误决策。白银是下一个目标，想要突破，你需要学会控制自己的情绪，把每一局都当成普通局来打，别让压力影响你的判断。'
  },
  // ---- 白银 Silver ----
  {
    key: 'silver1', tier: 7, group: 'silver', groupName: '白银 Silver',
    name: '白银 Ⅰ', subtitle: '开始进入中级玩家行列', rank_badge: 'SILVER I',
    emoji: '🥈', gradient: 'linear-gradient(135deg,#64748b,#94a3b8)', textColor:'#fff',
    tierLabel: '1/3', desc: '白银Ⅰ是你告别新手的重要标志。这里的玩家普遍具备了基本功——稳定的枪法、基础的战术意识、合理的经济管理。你开始有意识地跟随队友行动，不再是那个孤独送人头的独行侠。白银Ⅰ的主要问题是：个人能力尚不足以carry全场，却总想着当英雄。建议你选择一个主练角色，系统地学习他们的技能机制、配合方式和道具使用，把一个角色练到极致比什么都玩一点强得多。'
  },
  {
    key: 'silver2', tier: 8, group: 'silver', groupName: '白银 Silver',
    name: '白银 Ⅱ', subtitle: '战术意识开始觉醒', rank_badge: 'SILVER II',
    emoji: '🥈', gradient: 'linear-gradient(135deg,#94a3b8,#cbd5e1)', textColor:'#1a1a2e',
    tierLabel: '2/3', desc: '白银Ⅱ的玩家开始有了较为清晰的战术思路。你知道什么时候该打快攻、什么时候该控制时间，能够根据场上局势做出基本合理的决策。你对小地图的关注度提升，能根据队友的位置和死亡信息判断敌方动向。但白银Ⅱ最常见的瓶颈是：知道该怎么做，但执行跟不上。你需要大量练习来把"战术认知"转化为"肌肉记忆"，这是突破白银Ⅲ的关键。'
  },
  {
    key: 'silver3', tier: 9, group: 'silver', groupName: '白银 Silver',
    name: '白银 Ⅲ', subtitle: '白银巅峰，最后一步', rank_badge: 'SILVER III',
    emoji: '⭐', gradient: 'linear-gradient(135deg,#cbd5e1,#f1f5f9)', textColor:'#1a1a2e',
    tierLabel: '3/3', desc: '白银Ⅲ已经是中端玩家的代表了。你具备了扎实的枪法和稳定的心态，能够在大多数对枪中不落下风。你对游戏系统（经济、技能冷却、地图控制）有了全面的了解。白银Ⅲ通往黄金的关键在于两个字：稳定。你的发挥波动太大，有时候carry全场，有时候全场梦游。建议建立固定的赛前热身流程，每天用10-15分钟调整状态，把最佳状态留给排位。稳定才是黄金玩家的标志。'
  },
  // ---- 黄金 Gold ----
  {
    key: 'gold1', tier: 10, group: 'gold', groupName: '黄金 Gold',
    name: '黄金 Ⅰ', subtitle: '正式迈入高端局', rank_badge: 'GOLD I',
    emoji: '🥇', gradient: 'linear-gradient(135deg,#ca8a04,#eab308)', textColor:'#1a1a2e',
    tierLabel: '1/3', desc: '黄金Ⅰ是VALORANT的一个重要分水岭——这里的玩家有了真正的"段位意识"，能清楚知道自己在这个游戏里的水平和位置。你的枪法已经是排位中的稳定输出来源，经济管理接近专业水准。黄金Ⅰ的挑战在于：你开始遇到各种各样的对手——有枪法比你刚的，有技能配合比你好的，有战术比你深的。你需要打开视野，多学习高手的思路，提升自己的上限。'
  },
  {
    key: 'gold2', tier: 11, group: 'gold', groupName: '黄金 Gold',
    name: '黄金 Ⅱ', subtitle: '全方位能力趋于成熟', rank_badge: 'GOLD II',
    emoji: '🥇', gradient: 'linear-gradient(135deg,#eab308,#fbbf24)', textColor:'#1a1a2e',
    tierLabel: '2/3', desc: '黄金Ⅱ意味着你已经是一个相当可靠的队友了。你能在团队中承担明确的角色定位，沟通积极，技能配合有章法。你的压枪已经有了固定的手感，中近距离对枪胜率明显提升。黄金Ⅱ的玩家已经掌握了大多数角色的基础用法，但精细操作（如精准的line-up、快速切换角色应对）仍然欠缺。继续专注练习，向黄金Ⅲ迈进。'
  },
  {
    key: 'gold3', tier: 12, group: 'gold', groupName: '黄金 Gold',
    name: '黄金 Ⅲ', subtitle: '黄金顶点，即将触碰铂金', rank_badge: 'GOLD III',
    emoji: '🌟', gradient: 'linear-gradient(135deg,#fbbf24,#f59e0b)', textColor:'#1a1a2e',
    tierLabel: '3/3', desc: '黄金Ⅲ是高端玩家的起点。你对游戏已经有了相当深刻的理解——知道阵容克制、地图节奏、经济博弈，能在局内做出复杂决策。你是团队中可靠的输出点，关键回合不会掉链子。黄金Ⅲ和铂金的差距在于：细节和预判。高段位的玩家会读懂你的习惯，提前针对；你也要学会反过来读懂对手。多看职业比赛，试着从职业选手的视角分析每一波团战。'
  },
  // ---- 铂金 Platinum ----
  {
    key: 'platinum1', tier: 13, group: 'platinum', groupName: '铂金 Platinum',
    name: '铂金 Ⅰ', subtitle: '踏入精英领域', rank_badge: 'PLATINUM I',
    emoji: '💎', gradient: 'linear-gradient(135deg,#0891b2,#06b6d4)', textColor:'#fff',
    tierLabel: '1/3', desc: '铂金是你在普通玩家和精英玩家之间画下的分界线。铂金Ⅰ的你已经对游戏的理解超越了绝大多数玩家，能在比赛中主动创造优势——比如用技能探路、用烟幕控制视野。你有了一到两个精通角色，能在他们身上稳定地拿到击杀。铂金的挑战是：你需要在保持个人能力的同时，提升团队协作和宏观决策能力。你的每一个行动都应以"这一回合怎么赢"为核心目标。'
  },
  {
    key: 'platinum2', tier: 14, group: 'platinum', groupName: '铂金 Platinum',
    name: '铂金 Ⅱ', subtitle: '稳定输出的代名词', rank_badge: 'PLATINUM II',
    emoji: '💎', gradient: 'linear-gradient(135deg,#06b6d4,#22d3ee)', textColor:'#1a1a2e',
    tierLabel: '2/3', desc: '铂金Ⅱ的玩家是排位中极为可靠的存在。你的枪法稳定在较高水准，压枪精准，爆头率高；你的技能使用时机恰当，不浪费每一个控制或输出技能；你的经济管理堪称完美，能根据局势灵活调整装备策略。铂金Ⅱ你需要开始关注更高层次的内容：对手的心理、己方的节奏把控、多线协调作战。当你能在这些层面稳定输出时，铂金Ⅲ就在向你招手。'
  },
  {
    key: 'platinum3', tier: 15, group: 'platinum', groupName: '铂金 Platinum',
    name: '铂金 Ⅲ', subtitle: '离钻石仅一步之遥', rank_badge: 'PLATINUM III',
    emoji: '💠', gradient: 'linear-gradient(135deg,#22d3ee,#67e8f9)', textColor:'#1a1a2e',
    tierLabel: '3/3', desc: '铂金Ⅲ是通往钻石的最后一道关卡。这里的对手已经开始有了"高段位的智慧"——他们会针对你的习惯，会配合团队打反制，会在关键时刻做出最优决策。铂金Ⅲ你需要的是：极限枪法、高压心理素质、对对手的精准预判。试着系统化复盘每一场排位，从客观数据中找到自己的弱点。突破这道坎，你就是钻石玩家了。'
  },
  // ---- 钻石 Diamond ----
  {
    key: 'diamond1', tier: 16, group: 'diamond', groupName: '钻石 Diamond',
    name: '钻石 Ⅰ', subtitle: '进入精英层的最底层', rank_badge: 'DIAMOND I',
    emoji: '💠', gradient: 'linear-gradient(135deg,#1d4ed8,#3b82f6)', textColor:'#fff',
    tierLabel: '1/3', desc: '钻石段位的玩家已经是服务器中最顶尖的5%了。钻石Ⅰ的你拥有出色的个人能力，能够在大多数对枪中占据优势。你的技能配合和角色专精已经达到了相当水准，是团队中不可或缺的核心输出。钻石Ⅰ的挑战在于：如何在保持个人能力的同时，兼顾团队协作和宏观决策。高段位的比赛是团队的比拼，个人英雄主义在这里行不通了。学会信任队友，学会牺牲小我，是钻石Ⅰ迈向更高点的关键。'
  },
  {
    key: 'diamond2', tier: 17, group: 'diamond', groupName: '钻石 Diamond',
    name: '钻石 Ⅱ', subtitle: '顶尖实力，稳定发挥', rank_badge: 'DIAMOND II',
    emoji: '🔷', gradient: 'linear-gradient(135deg,#3b82f6,#60a5fa)', textColor:'#fff',
    tierLabel: '2/3', desc: '钻石Ⅱ的玩家在游戏中属于绝对的高手行列。你有稳定的高水准发挥，很少出现莫名其妙的失误；你能根据场上局势灵活调整战术，不会固守某一种打法；你具备出色的信息读取能力，能根据小细节预判对手意图。钻石Ⅱ已经具备了一些职业玩家的思维方式。你离超凡只有一步之遥了——再提升一下极限操作和极限压力下的稳定性，去追逐属于你的超凡之路。'
  },
  {
    key: 'diamond3', tier: 18, group: 'diamond', groupName: '钻石 Diamond',
    name: '钻石 Ⅲ', subtitle: '钻石顶峰，即将跃入超凡', rank_badge: 'DIAMOND III',
    emoji: '🔵', gradient: 'linear-gradient(135deg,#60a5fa,#93c5fd)', textColor:'#1a1a2e',
    tierLabel: '3/3', desc: '钻石Ⅲ距离超凡只有一层窗户纸。你在各项能力上都已经达到了极高的水准——枪法精准、意识清晰、技能配合炉火纯青。但你可能还差那么一点点：也许是极限枪法的稳定性，也许是高压局中的心理调节，也许是关键团战的决策质量。钻石Ⅲ的玩家已经有资格向职业圈发起挑战了。试着找到自己最难突破的那一个瓶颈，专项攻克它，超凡就在眼前。'
  },
  // ---- 超凡 Ascendant ----
  {
    key: 'ascendant1', tier: 19, group: 'ascendant', groupName: '超凡 Ascendant',
    name: '超凡 Ⅰ', subtitle: '超越普通玩家的界限', rank_badge: 'ASCENDANT I',
    emoji: '⚡', gradient: 'linear-gradient(135deg,#7c3aed,#a855f7)', textColor:'#fff',
    tierLabel: '1/3', desc: '超凡是普通玩家终其一生也难以到达的境界。超凡Ⅰ的你已经拥有了顶尖的游戏实力，能够在服务器中与各路高手同台竞技。你的战术思维成熟，能在读懂局势后迅速做出最优决策；你的枪法已经到了"出手即命中"的层次；你具备出色的心理素质，关键局不会崩盘。超凡Ⅰ的你已经开始用职业选手的标准要求自己，每一场比赛都是一场战斗。继续精进，你的目标是神话。'
  },
  {
    key: 'ascendant2', tier: 20, group: 'ascendant', groupName: '超凡 Ascendant',
    name: '超凡 Ⅱ', subtitle: '在巅峰中磨练', rank_badge: 'ASCENDANT II',
    emoji: '⚡', gradient: 'linear-gradient(135deg,#a855f7,#c084fc)', textColor:'#fff',
    tierLabel: '2/3', desc: '超凡Ⅱ的玩家已经站在了服务器的顶端。你对游戏有着极其深刻的理解，每一步行动都有清晰的战术目的。你的技能配合和局内沟通已经达到了极高的流畅度，能带动全队的节奏。超凡Ⅱ的你已经开始具备"读心"能力——你能预判对手下一步要做什么，因为他也和你一样，是一名经验丰富的超凡玩家。你的每一个操作都在追求极致，超凡Ⅲ在等待真正的强者。'
  },
  {
    key: 'ascendant3', tier: 21, group: 'ascendant', groupName: '超凡 Ascendant',
    name: '超凡 Ⅲ', subtitle: '即将触碰神话', rank_badge: 'ASCENDANT III',
    emoji: '💜', gradient: 'linear-gradient(135deg,#c084fc,#d8b4fe)', textColor:'#1a1a2e',
    tierLabel: '3/3', desc: '超凡Ⅲ距离VALORANT的最高殿堂只有一层天花板。你的实力已经接近职业水平，在每一场排位中都在与未来的职业选手同台竞技。你的枪法、心理素质、战术素养都已经无可挑剔。超凡Ⅲ要突破到神话，需要的是：更多的训练、更深的理解、以及一点点运气。你的对手从此刻起都是和你一样强大的存在，但记住——你还是比他们强一点。去征服神话吧。'
  },
  // ---- 神话 Immortal ----
  {
    key: 'immortal1', tier: 22, group: 'immortal', groupName: '神话 Immortal',
    name: '神话 Ⅰ', subtitle: '站在最高殿堂的入口', rank_badge: 'IMMORTAL I',
    emoji: '🏆', gradient: 'linear-gradient(135deg,#991b1b,#dc2626)', textColor:'#fff',
    tierLabel: '1/3', desc: '神话是VALORANT最高竞技场的大门，能进入这里的玩家每服务器仅有数百人。神话Ⅰ的你已经是传说级存在，具备了与职业选手正面交锋的实力。你的每一步操作都经过精确计算，每一个决策都基于深刻的游戏理解。神话段的对手个个都是精英中的精英，不再有任何失误可以原谅你。保持专注，保持饥渴，你已经站在了最高殿堂的门槛上。'
  },
  {
    key: 'immortal2', tier: 23, group: 'immortal', groupName: '神话 Immortal',
    name: '神话 Ⅱ', subtitle: '距离巅峰仅剩一步', rank_badge: 'IMMORTAL II',
    emoji: '🔥', gradient: 'linear-gradient(135deg,#dc2626,#ef4444)', textColor:'#fff',
    tierLabel: '2/3', desc: '神话Ⅱ的玩家已经站在了服务器的顶端。你是那0.1%的存在，枪法、心理、战术均已达到极限。每一场比赛都是与顶级玩家的巅峰对决，每一个回合都可能改变整局的命运。神话Ⅱ要想突破到神话Ⅲ，需要的是：在极限中依然稳定，在高压下依然冷静。无数职业选手和主播的段位就停留在此——但你，是那个能继续向上的人。'
  },
  {
    key: 'immortal3', tier: 24, group: 'immortal', groupName: '神话 Immortal',
    name: '神话 Ⅲ', subtitle: '真正的巅峰，一步之遥', rank_badge: 'IMMORTAL III',
    emoji: '👑', gradient: 'linear-gradient(135deg,#ef4444,#f87171)', textColor:'#fff',
    tierLabel: '3/3', desc: '神话Ⅲ是迈向无畏战魂的最后阶段。这里的对手每一个都是服务器中最顶尖的存在，你们之间的差距已经细微到几乎不可察觉。你需要的是：在每一个回合都做到完美，在每一次决策中都走在对手前面，在每一次对枪中都不留遗憾。神话Ⅲ到无畏战魂的跨越，需要的不只是技术，还有对这款游戏极致的热爱和执着。无畏战魂的荣光就在眼前，你是那个真正的强者。'
  },
  // ---- 无畏战魂 ----
  {
    key: 'radiant', tier: 25, group: 'radiant', groupName: '无畏战魂',
    name: '无畏战魂', subtitle: 'VALORANT的最高神座', rank_badge: 'RADIANT',
    emoji: '🌟', gradient: 'linear-gradient(135deg,#b45309 0%,#f59e0b 30%,#fff7ed 60%,#fbbf24 100%)',
    textColor: '#1a1a2e',
    tierLabel: '最高', desc: '无畏战魂是VALORANT段位体系的最高点，全服务器仅有数十人能够到达。你的存在本身就是传奇——枪法出神入化，意识超越常理，决策如同机器般精确。你能在毫秒之间读懂战场局势，在极限压力下依然保持完美操作。无畏战魂的玩家已经不是"很厉害的玩家"，你们是这款游戏的化身，是所有VALORANT玩家仰望的存在。去书写属于你的传奇吧。'
  },
];

// ============================================================
// 题目定义（36题，100%基于VALORANT游戏知识）
// 每题4选项对应分值 1~4（4=高分倾向）
// ============================================================
const VALORANT_QUESTIONS = [
  {
    text: '以下哪个是守护者（Guardian）的正确描述？',
    options: [
      { text: '全自动步枪，射速极快，后座力极低', score: 1 },
      { text: '半自动狙击步枪，每发伤害高，射速慢', score: 4 },
      { text: '冲锋枪，适合近距离扫射', score: 1 },
      { text: '霰弹枪，一发多弹丸，伤害随距离递减明显', score: 1 },
    ]
  },
  {
    text: '在游戏中，以下哪个角色的终极技能（需要6点能量）可以标记敌人位置并造成伤害？',
    options: [
      { text: '猎Symbols（Sova）：猎鹰之眼（Recon Bolt）', score: 2 },
      { text: '幽影（Reyna）：离魂低语（Dismiss）', score: 1 },
      { text: '夜玫（Neon）：全速前进（High Gear）', score: 1 },
      { text: '幽影（Skye）：追随者（Seeker）', score: 4 },
    ]
  },
  {
    text: '以下哪张地图是VALORANT中最先推出的经典地图？',
    options: [
      { text: '极地寒港（Haven）', score: 2 },
      { text: '亚海悬城（Ascent）', score: 4 },
      { text: '源工重地（Bind）', score: 1 },
      { text: '双域迷城（Splits）', score: 1 },
    ]
  },
  {
    text: '在排位购买阶段，重甲（Heavy Armor）价格为多少金币？',
    options: [
      { text: '400金币，提供100点护甲', score: 1 },
      { text: '650金币，提供100点护甲', score: 4 },
      { text: '500金币，提供50点护甲', score: 1 },
      { text: '800金币，提供150点护甲', score: 1 },
    ]
  },
  {
    text: '以下哪种武器在近距离交火中单发伤害最高？',
    options: [
      { text: '幻影（Phantom）：单发22伤害', score: 1 },
      { text: '暴徒（Vandal）：单发39伤害', score: 4 },
      { text: '鬼骑兵（Ghost）：单发30伤害', score: 2 },
      { text: '短管狙击枪（Marshal）：单发65伤害', score: 3 },
    ]
  },
  {
    text: '"经济轮"（Eco Round）的正确描述是？',
    options: [
      { text: '全员起长枪，争取一回合翻盘', score: 1 },
      { text: '全员省钱不买枪，用轻武加技能拼一波，保留经济', score: 4 },
      { text: '只让一人买枪，其他人全送人头保存经济', score: 1 },
      { text: '起半甲轻武，目的是降低总死亡惩罚', score: 2 },
    ]
  },
  {
    text: '以下哪个技能组合最常被用于"B点主攻"？（突破B点）',
    options: [
      { text: '多个烟幕叠加遮蔽 + 闪光致盲 + 探测箭探路 + 突破角色冲锋', score: 4 },
      { text: '只有一个人起技能，其他全买枪', score: 1 },
      { text: '快速埋包后全队绕后偷袭', score: 1 },
      { text: '先让一个人送死探路，其他人跟进', score: 1 },
    ]
  },
  {
    text: '捷风（Jett）的"飘步"（Dash）技能，以下说法正确的是？',
    options: [
      { text: '可以在任何时候使用，包括被击中时', score: 1 },
      { text: '消耗一层充能，有次数限制，需要等待对局重置', score: 4 },
      { text: '可以穿越烟幕和墙体，无视障碍物', score: 1 },
      { text: '使用后会自动回复，不需要充能', score: 1 },
    ]
  },
  {
    text: '在极地寒港（Haven）地图中，A点进攻方有几条主要进攻路线？',
    options: [
      { text: '1条（只有正门）', score: 1 },
      { text: '2条（A门+A窗）', score: 2 },
      { text: '3条（A门+A窗+中路连接）', score: 4 },
      { text: '5条（三路加两个传送门）', score: 1 },
    ]
  },
  {
    text: '以下哪种情况下应该优先起"轻甲+长枪"（Light Armor + Rifle）？',
    options: [
      { text: '每回合第一回合都要起', score: 1 },
      { text: '经济溢出（满钱状态）时，更好的选择是满甲+步枪', score: 1 },
      { text: '第二回合且第一回合输了，用节省下来的钱起步枪', score: 4 },
      { text: '从不应该起轻甲，应该始终起满甲', score: 1 },
    ]
  },
  {
    text: '铁穹（Killjoy）的"警报机器人"（Alarmbot）的主要作用是？',
    options: [
      { text: '对踩中的敌人造成持续伤害', score: 1 },
      { text: '探测范围内敌人并减速，随后触发爆炸伤害', score: 4 },
      { text: '自动追踪并击杀一名敌人', score: 1 },
      { text: '在区域内提供永久视野', score: 1 },
    ]
  },
  {
    text: '以下哪个是幽影（Sova）的"追踪箭"（Recon Bolt）的正确用途？',
    options: [
      { text: '对命中的敌人造成大量伤害', score: 1 },
      { text: '标记命中的敌人，使其在地图上暴露位置（无视墙体）', score: 4 },
      { text: '消灭路径上的所有烟幕', score: 1 },
      { text: '召唤一只鹰对敌人进行追踪攻击', score: 1 },
    ]
  },
  {
    text: '在防守回合中，以下哪种站位策略最合理？',
    options: [
      { text: '全队集中站一个点，不留任何空位', score: 1 },
      { text: '根据信息分散控制关键路线，留1-2人机动支援', score: 4 },
      { text: '每个人随便站，看谁运气好能撞到敌人', score: 1 },
      { text: '只留一人守点，其他人全部冲出去抢信息', score: 1 },
    ]
  },
  {
    text: '夜玫（Neon）的"急转冲刺"（Fast Lane）技能效果是？',
    options: [
      { text: '向前释放一道电流墙，穿过的敌人被减速', score: 4 },
      { text: '在地面放置一个持续发电的陷阱', score: 1 },
      { text: '召唤分身吸引敌人注意力', score: 1 },
      { text: '对前方锥形区域内的敌人造成眩晕', score: 1 },
    ]
  },
  {
    text: '"换边进攻"（Switch Sides）在VALORANT中是什么意思？',
    options: [
      { text: '在半场结束后互换攻守方，上半场进攻方变为防守方', score: 4 },
      { text: '比赛中途更换所使用的角色', score: 1 },
      { text: '双方同时进攻同一个点位', score: 1 },
      { text: '在比赛中途更换服务器', score: 1 },
    ]
  },
  {
    text: '以下哪种情况下，进攻方最应该选择"假埋包"（Fake Plant）战术？',
    options: [
      { text: '对敌方的防守位置非常不确定，想引诱敌人暴露位置', score: 4 },
      { text: '在有时间局（Slow Play）的需求时', score: 2 },
      { text: '全员都没有购买任何技能时', score: 1 },
      { text: '在远距离用狙击枪时', score: 1 },
    ]
  },
  {
    text: '在职业比赛中，"时间局"（Slow Play）战术的核心目的是？',
    options: [
      { text: '让时间耗尽，然后根据存活人数获胜（防守方）', score: 4 },
      { text: '尽快rush进入点位并埋包', score: 1 },
      { text: '迫使敌人主动进攻', score: 2 },
      { text: '全队分散，各自为战消耗时间', score: 1 },
    ]
  },
  {
    text: '当你被烟幕遮蔽时，以下哪种行为是正确的？',
    options: [
      { text: '在烟中持续射击，保证压制火力', score: 1 },
      { text: '听到烟外敌人声音后，等待确认位置再出击', score: 4 },
      { text: '直接冲出烟幕盲打', score: 1 },
      { text: '在烟中换子弹，等敌人靠近', score: 1 },
    ]
  },
  {
    text: '奥丁（Odin）这把武器的核心特点是什么？',
    options: [
      { text: '射速慢但伤害极高，一发秒人', score: 1 },
      { text: '内置稳定盾牌，移动时仍能保持射击精度，近距离压制力极强', score: 4 },
      { text: '可以穿墙射击，无视障碍物', score: 1 },
      { text: '价格最贵的步枪，伤害也是最高的', score: 1 },
    ]
  },
  {
    text: '在比赛中听到敌方奥丁（Odin）的射击声时，以下哪种判断最正确？',
    options: [
      { text: '奥丁射速慢，不需要躲避', score: 1 },
      { text: '奥丁伤害高且弹道稳定，应该立刻寻找掩体', score: 4 },
      { text: '奥丁无法穿透墙体，可以绕后击杀', score: 1 },
      { text: '奥丁在任何距离都适用，包括远距离对枪', score: 1 },
    ]
  },
  {
    text: '以下哪个是"幻影"（Phantom）的核心优势？',
    options: [
      { text: '单发伤害比暴徒高', score: 1 },
      { text: '有内置消音器，射击不暴露位置，适合蹲点和穿烟', score: 4 },
      { text: '后座力比暴徒小，适合新手', score: 1 },
      { text: '价格比暴徒便宜500金币', score: 1 },
    ]
  },
  {
    text: '在比赛最后一回合（Match Point）时，以下哪种决策最合理？',
    options: [
      { text: '无视经济，能买什么买什么，all-in', score: 1 },
      { text: '最大化经济效率，起最优配置，保证装备完善', score: 4 },
      { text: '和经济最好的队友互换枪支，保留经济', score: 1 },
      { text: '全队都不买枪，用拳头打', score: 1 },
    ]
  },
  {
    text: '在竞技模式中，每赢得一回合的基础奖励是多少金币？',
    options: [
      { text: '1000金币', score: 1 },
      { text: '1500金币，失败方根据存活人数给予进攻方额外补偿', score: 4 },
      { text: '2000金币，失败方无奖励', score: 1 },
      { text: '3000金币，全队共享', score: 1 },
    ]
  },
  {
    text: '以下哪项信息是队友最需要实时报告的？',
    options: [
      { text: '我方经济多少', score: 1 },
      { text: '敌方确认位置、敌方血量状态、技能使用情况', score: 4 },
      { text: '个人击杀数量', score: 1 },
      { text: '皮肤好不好看', score: 1 },
    ]
  },
  {
    text: '蝰蛇（Viper）的毒雾（Poison Cloud）技能，每次放置后可以切换几次？',
    options: [
      { text: '1次，之后消失', score: 2 },
      { text: '无限次，只要毒雾还在地图上就能随时切换开关', score: 1 },
      { text: '2次（消耗两次使用次数）', score: 1 },
      { text: '不能主动切换，只有时间限制', score: 1 },
    ]
  },
  {
    text: '以下哪种技能组合最适合"拖延时间局"的防守战术？',
    options: [
      { text: '纯烟幕技能（多角色烟幕叠加）持续遮蔽进攻方路线', score: 4 },
      { text: '全队分散在地图四角', score: 1 },
      { text: '快速埋包后全队绕后', score: 1 },
      { text: '一直不出击，等时间耗尽', score: 1 },
    ]
  },
  {
    text: '在源工重地（Bind）地图中，以下哪条路线是该地图特有的？',
    options: [
      { text: 'A大从A厅主攻', score: 1 },
      { text: 'Teleporter（传送门）——允许进攻方快速穿越地图', score: 4 },
      { text: '中门直接进入B厅', score: 1 },
      { text: '从A点绕到B点后方', score: 1 },
    ]
  },
  {
    text: '以下哪种说法正确描述了"经济控制"（Eco Round）的目的？',
    options: [
      { text: '让全队起长枪，争取一回合翻盘', score: 1 },
      { text: '全员省钱不买枪，用轻武加技能拼一波，如果输了也保存了经济', score: 4 },
      { text: '全队起半甲轻武，目的是降低总死亡惩罚', score: 2 },
      { text: '只让一名队友买枪，其他送人头', score: 1 },
    ]
  },
  {
    text: '幽影（Skye）的"治愈光线"（Nurture）可以？',
    options: [
      { text: '为自己和周围队友持续恢复生命值', score: 4 },
      { text: '对自己施加一个临时护盾', score: 1 },
      { text: '治疗后可获得短暂移动速度提升', score: 1 },
      { text: '可以无限使用，无冷却', score: 1 },
    ]
  },
  {
    text: '以下哪个是"闪光弹"的正确反制方法？',
    options: [
      { text: '转身背对闪光弹来源方向', score: 2 },
      { text: '等待闪光结束，在盲区进行反击', score: 4 },
      { text: '无法反制，任意被闪只能认命', score: 1 },
      { text: '起重甲可以免疫闪光效果', score: 1 },
    ]
  },
  {
    text: '在进攻回合中，以下哪个时机是最理想的"先手开团"时机？',
    options: [
      { text: '任意时机，看到人就打', score: 1 },
      { text: '在有烟幕遮蔽后，团队一起推进时', score: 4 },
      { text: '等所有人死亡后再开枪', score: 1 },
      { text: '每次都在同一固定时间开团，不做调整', score: 1 },
    ]
  },
  {
    text: '蝰蛇（Viper）终极技能"毒幕陨落"的核心机制是？',
    options: [
      { text: '在地图全图投下毒雾，伤害所有敌人', score: 1 },
      { text: '在限定区域内形成持续毒雾，需要消耗蝰蛇自身生命值维持', score: 4 },
      { text: '对所有敌方角色造成一次大额伤害', score: 1 },
      { text: '让所有敌人定身3秒', score: 1 },
    ]
  },
  {
    text: '最终题：如果你具备以下所有能力，你最可能达到的段位是？\n精准读图、熟练使用所有角色技能、掌握经济博弈、有强大心理素质、团队协作无间',
    options: [
      { text: '白银到黄金', score: 1 },
      { text: '铂金到钻石', score: 2 },
      { text: '超凡到神话', score: 3 },
      { text: '神话Ⅲ到无畏战魂（综合顶级水平）', score: 4 },
    ]
  },
];

// ============================================================
// 测试引擎
// ============================================================
let currentQ = 0;
let answers = new Array(VALORANT_QUESTIONS.length).fill(null);

function getResult(totalScore) {
  const max = VALORANT_QUESTIONS.length * 4; // 144
  const pct = (totalScore / max) * 100;
  if (pct >= 97) return VALORANT_RESULTS[24]; // 无畏战魂
  if (pct >= 93) return VALORANT_RESULTS[23]; // 神话Ⅲ
  if (pct >= 89) return VALORANT_RESULTS[22]; // 神话Ⅱ
  if (pct >= 85) return VALORANT_RESULTS[21]; // 神话Ⅰ
  if (pct >= 81) return VALORANT_RESULTS[20]; // 超凡Ⅲ
  if (pct >= 77) return VALORANT_RESULTS[19]; // 超凡Ⅱ
  if (pct >= 72) return VALORANT_RESULTS[18]; // 超凡Ⅰ
  if (pct >= 67) return VALORANT_RESULTS[17]; // 钻石Ⅲ
  if (pct >= 62) return VALORANT_RESULTS[16]; // 钻石Ⅱ
  if (pct >= 57) return VALORANT_RESULTS[15]; // 钻石Ⅰ
  if (pct >= 52) return VALORANT_RESULTS[14]; // 铂金Ⅲ
  if (pct >= 47) return VALORANT_RESULTS[13]; // 铂金Ⅱ
  if (pct >= 42) return VALORANT_RESULTS[12]; // 铂金Ⅰ
  if (pct >= 37) return VALORANT_RESULTS[11]; // 黄金Ⅲ
  if (pct >= 32) return VALORANT_RESULTS[10]; // 黄金Ⅱ
  if (pct >= 27) return VALORANT_RESULTS[9];  // 黄金Ⅰ
  if (pct >= 22) return VALORANT_RESULTS[8];  // 白银Ⅲ
  if (pct >= 17) return VALORANT_RESULTS[7];  // 白银Ⅱ
  if (pct >= 12) return VALORANT_RESULTS[6];  // 白银Ⅰ
  if (pct >= 8)  return VALORANT_RESULTS[5];  // 青铜Ⅲ
  if (pct >= 5)  return VALORANT_RESULTS[4];  // 青铜Ⅱ
  if (pct >= 2)  return VALORANT_RESULTS[3];  // 青铜Ⅰ
  if (pct >= 1)  return VALORANT_RESULTS[2];  // 黑铁Ⅲ
  if (pct >= 0)  return VALORANT_RESULTS[1];  // 黑铁Ⅱ
  return VALORANT_RESULTS[0];                  // 黑铁Ⅰ
}

function renderQuestion() {
  const q = VALORANT_QUESTIONS[currentQ];
  const total = VALORANT_QUESTIONS.length;
  document.getElementById('questionNum').textContent = `第 ${String(currentQ + 1).padStart(2, '0')} 题`;
  document.getElementById('questionText').innerHTML = q.text.replace(/\n/g, '<br>');
  document.getElementById('progressText').textContent = `第 ${currentQ + 1} 题 / 共 ${total} 题`;
  const pct = Math.round((currentQ / total) * 100);
  document.getElementById('progressPercent').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';

  const letters = ['A', 'B', 'C', 'D'];
  const listEl = document.getElementById('optionsList');
  listEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    const isSelected = answers[currentQ] === i;
    div.style.cssText = `background:${isSelected ? 'rgba(255,70,85,0.12)' : '#111827'}; border:1px solid ${isSelected ? '#ff4655' : '#2d2d4e'}; border-radius:12px; padding:14px 18px; margin-bottom:10px; cursor:pointer; display:flex; align-items:center; gap:14px; transition:all 0.15s;`;
    div.innerHTML = `
      <div style="width:34px;height:34px;border-radius:50%;border:2px solid ${isSelected?'#ff4655':'#3d3d5e'};background:${isSelected?'#ff4655':'transparent'};color:${isSelected?'#fff':'#64748b'};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;flex-shrink:0;">${letters[i]}</div>
      <div style="color:#e2e8f0;font-size:15px;line-height:1.5;">${opt.text}</div>
    `;
    div.addEventListener('click', () => selectOption(i));
    div.addEventListener('mouseenter', () => { if(!isSelected) div.style.background = 'rgba(255,70,85,0.05)'; });
    div.addEventListener('mouseleave', () => { if(!isSelected) div.style.background = '#111827'; });
    listEl.appendChild(div);
  });

  // 更新返回按钮状态
  const prevBtn = document.getElementById('prevBtn');
  if (prevBtn) {
    prevBtn.style.display = currentQ > 0 ? 'inline-block' : 'none';
  }
}

// 点击选项后自动跳转下一题（延迟300ms）
function selectOption(index) { 
  answers[currentQ] = index; 
  renderQuestion();
  
  // 最后一道题：直接显示结果
  if (currentQ === VALORANT_QUESTIONS.length - 1) {
    setTimeout(() => showResult(), 350);
    return;
  }
  
  // 自动跳转到下一题
  setTimeout(() => {
    currentQ++;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 300);
}

function showResult() {
  const totalScore = answers.reduce((sum, ansIdx, qIdx) => {
    return sum + (VALORANT_QUESTIONS[qIdx].options[ansIdx]?.score || 0);
  }, 0);
  const result = getResult(totalScore);
  const maxScore = VALORANT_QUESTIONS.length * 4;
  const scorePct = Math.round((totalScore / maxScore) * 100);

  saveResult('valorant', {
    resultKey: result.key,
    resultName: result.name,
    score: scorePct,
    emoji: result.emoji,
  });

  document.getElementById('testBody').innerHTML = `
    <div style="max-width:680px;margin:0 auto;">
      <div style="background:${result.gradient};height:260px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:20px 20px 0 0;position:relative;overflow:hidden;">
        <div style="position:absolute;top:20px;right:24px;font-size:13px;font-weight:700;letter-spacing:3px;color:${result.textColor};opacity:0.7;">${result.rank_badge}</div>
        <div style="font-size:88px;filter:drop-shadow(0 4px 20px rgba(0,0,0,.4));">${result.emoji}</div>
        <div style="font-size:26px;font-weight:900;color:${result.textColor};letter-spacing:4px;margin-top:8px;text-shadow:0 2px 8px rgba(0,0,0,.3);">${result.name}</div>
        <div style="font-size:14px;color:${result.textColor};opacity:0.85;margin-top:4px;">${result.subtitle}</div>
        <div style="position:absolute;bottom:16px;font-size:13px;color:${result.textColor};opacity:0.7;">综合评分 ${scorePct}%</div>
      </div>
      <div style="background:#1a1a2e;padding:28px 32px;border-radius:0 0 20px 20px;border:1px solid #2d2d4e;border-top:none;">
        <div style="display:flex;gap:10px;margin-bottom:18px;flex-wrap:wrap;">
          <span style="background:rgba(255,70,85,0.15);color:#ff4655;padding:6px 14px;border-radius:20px;font-size:13px;font-weight:700;">⚔️ ${result.groupName} · ${result.tierLabel}小段</span>
          <span style="background:rgba(148,163,184,0.1);color:#94a3b8;padding:6px 14px;border-radius:20px;font-size:13px;">📊 综合评分 ${scorePct}%</span>
          <span style="background:rgba(148,163,184,0.1);color:#94a3b8;padding:6px 14px;border-radius:20px;font-size:13px;">🎯 得分 ${totalScore}/${maxScore}</span>
        </div>
        <p style="color:#cbd5e1;line-height:1.8;font-size:15px;margin:0 0 24px;">${result.desc}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button onclick="retakeTest()" style="background:#ff4655;color:#fff;border:none;padding:12px 24px;border-radius:12px;font-size:15px;font-weight:600;cursor:pointer;">🔄 重新测试</button>
          <a href="../results.html?filter=valorant" style="border:1px solid #2d2d4e;color:#94a3b8;padding:12px 24px;border-radius:12px;font-size:15px;text-decoration:none;display:inline-block;">📋 查看历史</a>
          <a href="../index.html" style="border:1px solid #2d2d4e;color:#94a3b8;padding:12px 24px;border-radius:12px;font-size:15px;text-decoration:none;display:inline-block;">🏠 返回首页</a>
        </div>
      </div>
    </div>
  `;
  document.querySelector('.progress-bar-wrap').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function retakeTest() {
  currentQ = 0;
  answers = new Array(VALORANT_QUESTIONS.length).fill(null);
  document.querySelector('.progress-bar-wrap').style.display = '';
  document.getElementById('testBody').innerHTML = `
    <div id="questionCard" style="background:#1a1a2e;border:1px solid #2d2d4e;border-radius:20px;padding:32px;max-width:700px;margin:0 auto;">
      <div id="questionNum" style="color:#ff4655;font-size:13px;font-weight:700;margin-bottom:12px;"></div>
      <div id="questionText" style="color:#f1f5f9;font-size:17px;line-height:1.7;margin-bottom:24px;font-weight:500;"></div>
      <div id="optionsList"></div>
      <button id="prevBtn" onclick="prevQuestion()" style="display:none; margin-top:20px; background:#2d2d4e;border:1px solid #3d3d5e;color:#fff;padding:10px 20px;border-radius:10px;cursor:pointer;font-size:14px;">← 上一题</button>
    </div>
  `;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 返回上一题
function prevQuestion() {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

document.addEventListener('DOMContentLoaded', renderQuestion);
