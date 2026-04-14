/**
 * eq.js — 情商 (EQ) 测试
 * 45道题，10种结果
 */

// ============================================================
// 情商结果定义（基于Bar-On情商模型）
// ============================================================
const EQ_RESULTS = [
  {
    key: 'eq_level_1',
    name: '情商待提升',
    subtitle: '你的情商还有很大成长空间',
    emoji: '🌱',
    gradient: 'linear-gradient(135deg, #78716c 0%, #a8a29e 100%)',
    textColor: '#fff',
    tags: ['情绪管理弱', '社交敏感度低', '自我认知不足', '需大量练习'],
    desc: '你目前的情商发展水平还处于初级阶段，这意味着在情绪管理、人际交往和自我认知方面还有很大的提升空间。你可能在面对压力和冲突时容易情绪化，在理解他人情绪方面也不够敏锐。但不要灰心，情商是可以通过后天学习和刻意练习显著提升的。建议你从"情绪日记"开始，记录每天让自己情绪波动的触发点，逐步培养对情绪的觉察力。同时，多参与社交活动，有意识地观察他人的情绪表达，这会帮助你建立更强的情商基础。',
  },
  {
    key: 'eq_level_2',
    name: '情商发展中',
    subtitle: '你正在学习读懂自己和他人',
    emoji: '🌿',
    gradient: 'linear-gradient(135deg, #65a30d 0%, #84cc16 100%)',
    textColor: '#fff',
    tags: ['有情绪觉察', '社交被动', '需更多练习', '有潜力'],
    desc: '你正处于情商发展的关键成长期。你对自己和他人情绪的感知能力正在觉醒，虽然还不够稳定和系统，但你已经在有意识地关注情绪问题了。你可能会在某些场合表现出良好的情绪管理能力，但面对突发事件时仍会有些失控。建议你继续保持对情绪的关注，并尝试学习一些系统的情商管理技巧，如深呼吸、积极重构等小方法。同时，在人际交往中更主动一些，每次社交后复盘一下自己的表现，你会惊讶于自己的成长速度。',
  },
  {
    key: 'eq_level_3',
    name: '情商基础良好',
    subtitle: '你已经具备了情商的基本素养',
    emoji: '🌳',
    gradient: 'linear-gradient(135deg, #0891b2 0%, #22d3ee 100%)',
    textColor: '#fff',
    tags: ['情绪稳定', '同理心中等', '社交适应', '稳步成长中'],
    desc: '你的情商基础已经相当扎实，你能够较好地感知自身情绪，在多数情况下也能理解他人的情绪状态。你在日常人际交往中表现得体，能够与他人建立和维护良好的关系。遇到冲突时，你通常能够保持理性，不至于让情绪完全主导行为。不过，你的同理心有时候会"失灵"——在对方情绪特别强烈或文化背景差异大的情况下，理解可能会出现偏差。继续扩大你的社交圈，有意识地接触不同类型的人，会让你的情商更加全面。',
  },
  {
    key: 'eq_level_4',
    name: '情商较高',
    subtitle: '你是一个让人感到舒适的人',
    emoji: '🌳',
    gradient: 'linear-gradient(135deg, #0891b2 0%, #22d3ee 100%)',
    textColor: '#fff',
    tags: ['同理心强', '情绪调节好', '社交润滑剂', '值得信赖'],
    desc: '你拥有相当高的情商水平，在社交场合中是一个让人感到被理解和被尊重的人。你的同理心发展得很好，能够深入理解他人的感受和需求，并给予恰当的回应。你在情绪管理方面表现出色，即使在压力环境下也能保持冷静和清晰的判断。你善于化解冲突，能够在维护关系的同时解决问题。人们喜欢向你倾诉，你也是朋友圈中的"定海神针"。继续保持当前的社交态度，同时注意不要过度消耗自己去照顾他人情绪——先照顾好自己才能更好地帮助他人。',
  },
  {
    key: 'eq_level_5',
    name: '情商优秀',
    subtitle: '高情商的你在人群中自带光芒',
    emoji: '🌟',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #e879f9 100%)',
    textColor: '#fff',
    tags: ['情绪大师', '社交高手', '洞察力强', '领导力潜质'],
    desc: '你的情商非常优秀，在社交和情绪管理方面已经超越了大多数人。你拥有敏锐的情绪洞察力，能从他人的微妙言行中捕捉到真实的情绪状态。你的沟通能力出色，既能清晰表达自己的观点，又能让对方感到被尊重和理解。你在团队中是天然的协调者和领导者，能够在复杂的人际场景中做出得体的选择。你很少被情绪左右，反而能通过自己的情绪状态影响和带动周围的人。在专业领域里，这种情商水平会是你职业发展的重要优势。',
  },
  {
    key: 'eq_level_6',
    name: '情商卓越',
    subtitle: '你已经达到了情商的高境界',
    emoji: '🔮',
    gradient: 'linear-gradient(135deg, #b45309 0%, #d97706 50%, #fbbf24 100%)',
    textColor: '#fff',
    tags: ['情绪先知', '社交艺术家', '极度共情', '影响力强'],
    desc: '你的情商已经达到了卓越的水准，能够轻松驾驭各种复杂的人际场景。你对他人的情绪感知非常精准，甚至能在对方尚未明确表达之前就洞察到其内心的真实感受。你的沟通风格极具感染力，既能温和地表达不同意见，又能让对方心悦诚服地接受。你是天生的社交艺术家，在任何场合都能找到最恰当的平衡点。你的情绪管理近乎完美，面对极端压力也能保持内在的稳定，同时你具备强大的自我激励能力和目标导向思维。这种情商水平在领导力、谈判、心理咨询等领域具有巨大优势。',
  },
  {
    key: 'eq_level_7',
    name: '情商大师',
    subtitle: '你用情商改变着周围的世界',
    emoji: '🧙',
    gradient: 'linear-gradient(135deg, #065f46 0%, #10b981 50%, #34d399 100%)',
    textColor: '#fff',
    tags: ['情绪引导者', '改变他人', '深邃洞察', '使命驱动'],
    desc: '你已经进入了情商大师的境界。在这个层次上，你不仅能够完美管理自己的情绪，还能够成为他人情绪的引导者和赋能者。你的存在本身就能让周围的人感到安心和鼓舞，你的一句话有时能改变一个人的一天甚至人生方向。你拥有极为深邃的人性洞察力，理解人类情感和行为的深层逻辑。你的同理心是真正意义上的"站在他人角度思考"，而不只是表面上的理解。你正在用自己的情商影响和改变着周围的世界，这是非常珍贵的品质。',
  },
  {
    key: 'eq_level_8',
    name: '情商传奇',
    subtitle: '你与他人的每一次连接都是独特的',
    emoji: '✨',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #93c5fd 100%)',
    textColor: '#fff',
    tags: ['灵魂级共情', '改变世界', '超越语言', '传奇品质'],
    desc: '达到情商传奇级别，意味着你拥有极为罕见和珍贵的人际连接能力。你不仅能精确感知他人的情绪，更能通过自己的言行给他人带来真实的积极影响。你是那种"与他交谈一次就让人感觉被理解"的人，这种能力在这个世界上极为稀缺。你对人类情感复杂性的理解已经达到了专业心理学家的水平，但你的优势在于能够将这些理解转化为温暖而真实的行动。你的情商已经超越了技巧层面，成为了一种内在的生命智慧。你与他人的每一次连接都会留下持久的正面影响。',
  },
  {
    key: 'eq_level_9',
    name: '情商超群',
    subtitle: '你的情感智慧超越常人',
    emoji: '🌈',
    gradient: 'linear-gradient(135deg, #db2777 0%, #ec4899 50%, #f9a8d4 100%)',
    textColor: '#fff',
    tags: ['情感导师', '治愈力量', '超级共情', '精神领袖'],
    desc: '你的情商水平已经超越了绝大多数人，具有出众的情感智慧和非凡的人际影响力。你能够轻松感知并妥善处理各种复杂的人际动态，你的存在本身就能抚慰他人的心灵创伤。你是天生的情感导师，能够帮助他人认识和管理自己的情绪，推动其情商发展。你拥有超越常人的共情能力，但同时保持着健康的心理边界，这让你既能深刻理解他人，又不会被他人的情绪所吞噬。在任何需要人际互动的领域，你都是无可替代的存在。',
  },
  {
    key: 'eq_level_10',
    name: '情商完美',
    subtitle: '你是人际关系中的完美存在',
    emoji: '💎',
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #4c1d95 30%, #7c3aed 60%, #c084fc 100%)',
    textColor: '#fff',
    tags: ['完美情商', '极致共情', '无可挑剔', '超然智慧'],
    desc: '恭喜你，你的测试结果达到了情商的极高水平。在与他人的交往中，你展现出近乎完美的情绪感知、共情表达和人际协调能力。你能够精确理解不同文化背景、不同性格特点的人，并找到让每个人都感到被尊重的沟通方式。你在处理复杂的人际关系时展现出超乎常人的智慧，既能维护自己的边界，又能让对方感到被接纳。你的情商不仅是个人优势，更是一种能够温暖和改变他人生活的力量。继续保持这份珍贵的能力，用你的情商为这个世界带来更多正向的改变。',
  },
];

// ============================================================
// 题目定义（45题，基于Bar-On EQ-i模型维度）
// 每题5个选项，分值1-5
// 维度：自我认知、情绪管理、自我激励、同理心、社交技能
// ============================================================
const EQ_QUESTIONS = [
  {
    text: '当你在工作中犯了一个严重错误，老板当众批评了你，你会怎么做？',
    options: [
      { text: '立刻反驳解释，这不是我的责任', score: 1 },
      { text: '感到非常委屈和愤怒，但忍住不说话', score: 2 },
      { text: '当时很难堪，但事后会反思自己的问题', score: 3 },
      { text: '虚心接受批评，当场承诺会改正，并在之后跟进处理', score: 4 },
      { text: '既能坦然接受批评，也能适时温和表达自己的实际情况，并从中学习', score: 5 },
    ]
  },
  {
    text: '你的好朋友突然向你倾诉他最近遭遇的重大挫折，你的第一反应是什么？',
    options: [
      { text: '直接给出建议：我觉得你应该这样做', score: 1 },
      { text: '听着，但不知道该说什么，有点尴尬', score: 2 },
      { text: '安慰他：我理解你的感受，真的很难', score: 3 },
      { text: '认真倾听，问他：现在你最需要的是什么？', score: 4 },
      { text: '先表达共情，再根据他的需求决定是倾听还是提供建议，始终让对方感到主动权在他手里', score: 5 },
    ]
  },
  {
    text: '当你与朋友在某个问题上产生分歧时，你倾向于怎么做？',
    options: [
      { text: '坚持自己的立场，绝不退让', score: 1 },
      { text: '假装同意对方，心里并不认同', score: 2 },
      { text: '能接受求同存异，保留自己的看法', score: 3 },
      { text: '尝试理解对方观点背后的逻辑，寻找共同点', score: 4 },
      { text: '真诚地探讨分歧，寻找对双方都有价值的解决方案，维护关系的同时也不委屈自己', score: 5 },
    ]
  },
  {
    text: '你最近连续好几天感到心情低落，效率低下，你通常会怎么办？',
    options: [
      { text: '任由情绪支配，等它自己过去', score: 1 },
      { text: '用娱乐方式逃避（打游戏、刷视频），不去面对', score: 2 },
      { text: '知道自己状态不好，但只能忍受', score: 3 },
      { text: '主动做一些调整，比如运动、和朋友聊天、给自己放假', score: 4 },
      { text: '能识别情绪信号，分析原因，并通过系统化的方式自我调节（运动/冥想/心理咨询）', score: 5 },
    ]
  },
  {
    text: '在一个团队讨论中，你发现自己的想法与大多数人都不一样，你会怎么做？',
    options: [
      { text: '放弃自己的观点，随大流', score: 1 },
      { text: '坚持自己的观点，不在乎是否受欢迎', score: 2 },
      { text: '在合适的时机表达自己的看法，但不强迫别人接受', score: 3 },
      { text: '先理解为什么多数人这么想，再清晰地阐述自己的观点和依据', score: 4 },
      { text: '既能坚定表达自己的立场，又善于用数据和逻辑说服他人，同时保持对团队氛围的正向贡献', score: 5 },
    ]
  },
  {
    text: '当有人对你表现出明显的敌意时，你的第一反应是什么？',
    options: [
      { text: '立刻反击，用更大的敌意回应', score: 1 },
      { text: '心里很生气，但表面装作没事', score: 2 },
      { text: '感到受伤，但试图理性分析对方为什么这样做', score: 3 },
      { text: '先冷静下来，尝试找出原因，并决定是否需要沟通', score: 4 },
      { text: '能保持内在的稳定，既不被动受欺负，也不主动激化冲突，而是选择最有建设性的方式应对', score: 5 },
    ]
  },
  {
    text: '你在人际交往中最看重的是什么？',
    options: [
      { text: '对方能给我带来什么实际好处', score: 1 },
      { text: '对方是否认可和喜欢我', score: 2 },
      { text: '彼此相处是否愉快，是否有共同话题', score: 3 },
      { text: '关系的真诚与质量，以及能否相互支持成长', score: 4 },
      { text: '关系的深度与广度的平衡，能在真诚互利的基础上建立长期稳定的连接', score: 5 },
    ]
  },
  {
    text: '当你在做一个重要决定（比如换工作、搬家）时，你会考虑哪些因素？',
    options: [
      { text: '只看眼前，哪个更省钱或更方便', score: 1 },
      { text: '完全凭直觉，觉得对了就做', score: 2 },
      { text: '考虑对自己和家人的实际影响', score: 3 },
      { text: '综合分析利弊、长远影响、情绪感受，做出平衡的决定', score: 4 },
      { text: '既理性分析所有因素，也倾听内心的声音，做出对自己最有意义且无怨无悔的选择', score: 5 },
    ]
  },
  {
    text: '你在与他人合作完成一项任务时，通常扮演什么角色？',
    options: [
      { text: '等着别人安排我做啥我就做啥', score: 1 },
      { text: '希望别人都听我的，按我的想法来', score: 2 },
      { text: '做好自己的部分，不太关心整体进展', score: 3 },
      { text: '主动承担协调角色，确保团队协作顺畅', score: 4 },
      { text: '能根据团队需要灵活切换角色——需要领导时领导，需要配合时配合，始终以目标达成为导向', score: 5 },
    ]
  },
  {
    text: '当你听到一个让你感到非常愤怒的新闻时，你会怎么做？',
    options: [
      { text: '立刻在朋友圈/群里猛烈吐槽，发泄情绪', score: 1 },
      { text: '气得吃不下饭，几天都闷闷不乐', score: 2 },
      { text: '愤怒一会，然后让自己冷静下来', score: 3 },
      { text: '理性判断事实，避免被情绪带偏，有需要时再做有建设性的表达', score: 4 },
      { text: '能觉察到自己的情绪反应模式，理解情绪背后的价值观诉求，并以成熟的方式做出回应', score: 5 },
    ]
  },
  {
    text: '你身边的朋友遇到困难时，他们通常会向你求助吗？',
    options: [
      { text: '不会，一般都是我在向他们求助', score: 1 },
      { text: '偶尔会，但我不知道该怎么帮', score: 2 },
      { text: '会，我尽力提供帮助，但不确定是否真的有用', score: 3 },
      { text: '经常被信任，我会用我的方式给予有效支持', score: 4 },
      { text: '朋友们遇到重要问题会第一时间想到我，因为我能提供既有温度又有建设性的支持', score: 5 },
    ]
  },
  {
    text: '当你和家人发生冲突时，你通常怎么处理？',
    options: [
      { text: '摔门走人，拒绝沟通', score: 1 },
      { text: '激烈争吵，谁也不让谁', score: 2 },
      { text: '冷战一段时间，等双方冷静后再谈', score: 3 },
      { text: '尽量控制情绪，尝试理解对方的立场，寻找双方都能接受的解决方式', score: 4 },
      { text: '在保护关系的前提下，真诚表达自己的感受和需求，同时也理解对方的局限，找到共同成长的方式', score: 5 },
    ]
  },
  {
    text: '你对自己的情绪了解多少？',
    options: [
      { text: '不太关注，反正就是开心或不开心', score: 1 },
      { text: '大概知道自己什么时候会生气或难过', score: 2 },
      { text: '能识别自己的主要情绪，也能说出一些复杂的情绪状态', score: 3 },
      { text: '对自己的情绪模式有清晰的了解，知道什么情况下自己会有什么反应', score: 4 },
      { text: '能精确区分细微的情绪差异，理解情绪的触发机制，并有成熟的情绪管理策略', score: 5 },
    ]
  },
  {
    text: '当你在社交场合遇到一个你完全不认识的人，你会怎么做？',
    options: [
      { text: '假装没看见，避免尴尬', score: 1 },
      { text: '等人先来跟我打招呼', score: 2 },
      { text: '简单自我介绍，但不知道该聊什么', score: 3 },
      { text: '自然地开启对话，找到双方的共同点', score: 4 },
      { text: '能快速读懂对方的社交风格，调整自己的沟通方式，让对方感到轻松自在', score: 5 },
    ]
  },
  {
    text: '你如何面对失败和挫折？',
    options: [
      { text: '觉得自己一无是处，陷入深深的自责', score: 1 },
      { text: '把责任推给外部因素，不从自己身上找原因', score: 2 },
      { text: '感到沮丧，但随着时间推移会慢慢恢复', score: 3 },
      { text: '能接纳失败，从中提取教训，并快速调整策略重新出发', score: 4 },
      { text: '将失败视为成长机会，不仅自己振作，还能带动周围人一起面对挫折，保持韧性与乐观', score: 5 },
    ]
  },
  {
    text: '当你感到压力很大时，你通常如何缓解？',
    options: [
      { text: '硬扛，忍着，直到崩溃', score: 1 },
      { text: '吃很多零食、疯狂购物、熬夜等不健康方式', score: 2 },
      { text: '通过睡觉、刷手机等方式转移注意力', score: 3 },
      { text: '运动、倾诉、写日记等相对健康的方式', score: 4 },
      { text: '拥有多元化的压力应对策略，能根据压力类型和强度灵活选择最有效的方式', score: 5 },
    ]
  },
  {
    text: '你有多大的自我驱动力去完成一个困难的目标？',
    options: [
      { text: '只要遇到困难就放弃', score: 1 },
      { text: '有时候有动力，但很快就消退', score: 2 },
      { text: '能坚持一段时间，但容易半途而废', score: 3 },
      { text: '有明确的目标感，能在困难时自我激励并坚持到底', score: 4 },
      { text: '拥有强大的内驱力，在没有外部奖励的情况下也能保持热情，并能自我调节保持长期的高效状态', score: 5 },
    ]
  },
  {
    text: '当别人批评你的时候，你的第一反应是？',
    options: [
      { text: '本能地否认或找借口', score: 1 },
      { text: '感到被攻击，心里很不舒服', score: 2 },
      { text: '先忍着，过后自己消化', score: 3 },
      { text: '冷静地听，判断批评是否有道理', score: 4 },
      { text: '对建设性批评心存感激，对无根据的批评也能温和而坚定地回应，始终保持开放和自尊的平衡', score: 5 },
    ]
  },
  {
    text: '你通常能准确感知到他人的情绪变化吗？',
    options: [
      { text: '完全感觉不到别人有什么情绪变化', score: 1 },
      { text: '只有在别人明确表达后才意识到', score: 2 },
      { text: '有时候能察觉到一些细微变化', score: 3 },
      { text: '大多数时候能快速察觉到他人的情绪变化', score: 4 },
      { text: '对他人的情绪极为敏感，甚至能在对方表情和行为变化之前就感知到，并做出恰当的回应', score: 5 },
    ]
  },
  {
    text: '当你的朋友在群体中受到嘲笑或排斥，你会怎么做？',
    options: [
      { text: '事不关己，不想惹麻烦', score: 1 },
      { text: '虽然心里不舒服，但也不会站出来', score: 2 },
      { text: '私下安慰朋友，但不在公开场合帮他说话', score: 3 },
      { text: '站出来化解尴尬，用幽默的方式转移话题，保护朋友', score: 4 },
      { text: '既能有效化解冲突，又能在保护朋友的同时不让嘲笑者难堪，展现出成熟的社交智慧', score: 5 },
    ]
  },
  {
    text: '你认为自己是一个有同理心的人吗？',
    options: [
      { text: '不是，我觉得那是软弱的表现', score: 1 },
      { text: '偶尔会有同情感，但不多', score: 2 },
      { text: '有同理心，但更多是针对自己在意的人', score: 3 },
      { text: '对大多数人都能保持同理心，理解他们的处境', score: 4 },
      { text: '拥有深度同理心，能超越表面理解他人的情绪、立场和深层需求，并做出真诚而有价值的回应', score: 5 },
    ]
  },
  {
    text: '在处理冲突时，你更倾向于哪种方式？',
    options: [
      { text: '直接对抗，非要争个输赢', score: 1 },
      { text: '逃避冲突，不想把事情闹大', score: 2 },
      { text: '尽量通过谈判达成妥协', score: 3 },
      { text: '寻找双赢的解决方案，并确保双方关系不受损', score: 4 },
      { text: '根据冲突的性质和当事人关系，灵活选择最有利于问题解决和关系维护的方式', score: 5 },
    ]
  },
  {
    text: '你如何管理自己的愤怒情绪？',
    options: [
      { text: '愤怒时容易失控，说出伤害他人的话', score: 1 },
      { text: '把愤怒压在心里，但迟早会爆发', score: 2 },
      { text: '会用一些方式转移注意力，比如散步、听音乐', score: 3 },
      { text: '能意识到愤怒情绪的产生，并使用深呼吸、暂时离开等方法冷静下来', score: 4 },
      { text: '能识别愤怒背后的真实诉求，将其转化为积极的行动力，并用成熟的方式表达愤怒的合理诉求', score: 5 },
    ]
  },
  {
    text: '你对「拒绝别人」这件事怎么看？',
    options: [
      { text: '很难拒绝别人，经常勉强自己答应', score: 1 },
      { text: '有时候会拒绝，但会感到非常内疚', score: 2 },
      { text: '在必要的时候会拒绝，但会感到不好意思', score: 3 },
      { text: '能温和而坚定地拒绝，同时不让对方感到被冒犯', score: 4 },
      { text: '能优雅地拒绝，在保护自己边界的同时用恰当的方式维护对方感受，是人际关系的智慧', score: 5 },
    ]
  },
  {
    text: '当你在一个重要场合（如演讲、面试）中感到紧张时，你会怎么做？',
    options: [
      { text: '紧张到完全无法发挥，脑子一片空白', score: 1 },
      { text: '紧张会影响发挥，但会强撑着完成', score: 2 },
      { text: '紧张，但尝试深呼吸让自己冷静一点', score: 3 },
      { text: '能通过调整心态和身体语言，将紧张转化为积极的能量', score: 4 },
      { text: '能提前做好充分准备，掌握专业的压力调节技巧，在压力下反而表现出色，展现自信', score: 5 },
    ]
  },
  {
    text: '你通常如何看待自己的优点和缺点？',
    options: [
      { text: '只看缺点，觉得自己一无是处', score: 1 },
      { text: '只关注优点，忽视自己的不足', score: 2 },
      { text: '有基本的了解，但不愿意深入思考', score: 3 },
      { text: '对自己有较为客观的认知，既能欣赏优点，也能正视缺点', score: 4 },
      { text: '拥有全面而深刻的自我认知，接纳自己的不完美，并有具体的成长计划持续完善自己', score: 5 },
    ]
  },
  {
    text: '当你的伴侣（或者亲密的人）情绪低落时，你通常怎么做？',
    options: [
      { text: '不知道该怎么办，假装看不见', score: 1 },
      { text: '急着给对方出主意，但对方似乎不需要', score: 2 },
      { text: '给对方一些空间，等他/她自己恢复', score: 3 },
      { text: '陪伴对方，倾听对方的感受，给予情感支持', score: 4 },
      { text: '能精准判断对方此刻需要什么——是倾听、共情、建议还是陪伴——并以对方最需要的方式给予支持', score: 5 },
    ]
  },
  {
    text: '你如何处理自己与他人在价值观上的根本差异？',
    options: [
      { text: '直接否定对方的价值观，觉得对方是错的', score: 1 },
      { text: '强行压制分歧，装作没有差异', score: 2 },
      { text: '尊重差异，但保持距离', score: 3 },
      { text: '理解差异存在，尝试在共同点上建立连接', score: 4 },
      { text: '深刻理解每个人都有自己独特的生命经历和认知框架，能在尊重差异的同时找到深层次的共鸣', score: 5 },
    ]
  },
  {
    text: '在面对不确定性时（比如前途未卜），你的心态是怎样的？',
    options: [
      { text: '极度焦虑，无法正常生活', score: 1 },
      { text: '逃避问题，不去想它', score: 2 },
      { text: '有些担心，但相信船到桥头自然直', score: 3 },
      { text: '接受不确定性，专注于自己能控制的部分', score: 4 },
      { text: '将不确定性视为机会和成长的可能，保持开放和好奇的心态，积极寻找新的可能性', score: 5 },
    ]
  },
  {
    text: '你觉得自己在社交活动中的表现是？',
    options: [
      { text: '总是感到尴尬，不知道该说什么', score: 1 },
      { text: '比较被动，大多是倾听者', score: 2 },
      { text: '还算自然，但不确定自己给人留下了什么印象', score: 3 },
      { text: '能较自然地融入，并给周围人带来积极的氛围', score: 4 },
      { text: '在任何社交场合都能如鱼得水，让每个人都感到被看见和重视', score: 5 },
    ]
  },
  {
    text: '你如何面对自己的脆弱和不足？',
    options: [
      { text: '拼命隐藏，不让任何人知道', score: 1 },
      { text: '对自己感到羞耻，自信心受挫', score: 2 },
      { text: '虽然不舒服，但承认这是人性的一部分', score: 3 },
      { text: '能坦诚面对自己的脆弱，并把它当作成长的机会', score: 4 },
      { text: '能接纳自己的脆弱，甚至有勇气在适当的时候展现脆弱，这恰恰是内心强大的表现', score: 5 },
    ]
  },
  {
    text: '当你的朋友向你抱怨你做错的事情时，你会？',
    options: [
      { text: '否认，说这是对方的误解', score: 1 },
      { text: '立刻道歉，不管是什么问题', score: 2 },
      { text: '先听对方说完，再判断是否需要道歉', score: 3 },
      { text: '真诚地倾听，理解对方的感受，如果是自己的问题会诚恳道歉', score: 4 },
      { text: '既能真诚道歉，也能适度解释自己的立场，同时主动提出弥补方案，展现成熟的责任感', score: 5 },
    ]
  },
  {
    text: '你如何给自己设定和追求目标？',
    options: [
      { text: '没什么目标，走一步看一步', score: 1 },
      { text: '经常设目标，但很少实现', score: 2 },
      { text: '有方向，但缺乏具体的行动计划', score: 3 },
      { text: '设定具体可行的目标，并分步骤执行', score: 4 },
      { text: '设定有意义且有挑战性的目标，拥有清晰的行动计划、自我监督机制和灵活调整的能力', score: 5 },
    ]
  },
  {
    text: '在团队合作中，你更关注的是什么？',
    options: [
      { text: '只要我做好自己的事就行了', score: 1 },
      { text: '完成任务就行，不太在乎过程', score: 2 },
      { text: '希望团队和谐，不要有太多冲突', score: 3 },
      { text: '既关注任务完成，也关注团队氛围和每个人的感受', score: 4 },
      { text: '追求团队的高绩效与成员共同成长，构建正向的团队文化，激发每个人的最佳状态', score: 5 },
    ]
  },
  {
    text: '当你的情绪和理性发生冲突时，你会怎么做？',
    options: [
      { text: '完全被情绪主导', score: 1 },
      { text: '完全压制情绪，只看理性', score: 2 },
      { text: '有时候会被情绪左右，有时候能理性对待', score: 3 },
      { text: '先让自己冷静，再理性分析情绪背后的原因', score: 4 },
      { text: '将情绪视为重要的信息来源，既能理性思考，又能充分感知和尊重自己的情感需求', score: 5 },
    ]
  },
  {
    text: '你认为自己在帮助他人方面的能力是？',
    options: [
      { text: '经常帮倒忙', score: 1 },
      { text: '想帮忙但不知道怎么做', score: 2 },
      { text: '能提供基本的帮助，但不确定效果如何', score: 3 },
      { text: '能有效帮助他人，满足对方真正的需求', score: 4 },
      { text: '能精准识别他人需要哪种帮助，并以最适合对方的方式提供支持，既帮到点上又不让对方感到负担', score: 5 },
    ]
  },
  {
    text: '你如何面对人际交往中的孤独感？',
    options: [
      { text: '无法忍受，感到非常痛苦', score: 1 },
      { text: '用忙碌填满时间，不去感受孤独', score: 2 },
      { text: '接受孤独是人生的一部分', score: 3 },
      { text: '能与自己相处，也会主动寻求高质量的社交连接', score: 4 },
      { text: '能在独处和社交之间找到健康的平衡，享受独处带来的内省，同时珍视真实的人际连接', score: 5 },
    ]
  },
  {
    text: '你在表达自己的需求和感受方面的能力是？',
    options: [
      { text: '很难开口，经常把话咽回去', score: 1 },
      { text: '说了但对方不太理解我的意思', score: 2 },
      { text: '大部分时候能表达清楚', score: 3 },
      { text: '能清晰表达需求，同时让对方容易接受', score: 4 },
      { text: '能用恰当的方式表达自己的需求和感受，既清楚又不伤害关系，是人际沟通的高手', score: 5 },
    ]
  },
  {
    text: '当你需要从他人那里获得帮助时，你会怎么做？',
    options: [
      { text: '直接要求，觉得别人应该帮我', score: 1 },
      { text: '不好意思开口，尽量自己解决', score: 2 },
      { text: '简单说明需求，但不擅长表达为什么需要', score: 3 },
      { text: '能诚恳地请求帮助，并表达感激之情', score: 4 },
      { text: '能以双赢的方式请求帮助，让对方在帮助你的过程中也感到有价值，是请求的艺术', score: 5 },
    ]
  },
  {
    text: '你对"情商"这个词的理解是什么？',
    options: [
      { text: '就是拍马屁和圆滑处事', score: 1 },
      { text: '情商就是让人开心，不管真假', score: 2 },
      { text: '理解和管理自己的情绪', score: 3 },
      { text: '理解和管理自己与他人的情绪，建立健康的人际关系', score: 4 },
      { text: '情商是感知、理解、调节和运用情绪的能力，是个人成长和幸福的核心智慧', score: 5 },
    ]
  },
  {
    text: '你在面对负面评价时的恢复速度是？',
    options: [
      { text: '几天甚至几周都无法释怀', score: 1 },
      { text: '需要好几天才能慢慢恢复', score: 2 },
      { text: '当天能恢复一些，但需要时间', score: 3 },
      { text: '能较快恢复，并从中学习', score: 4 },
      { text: '几乎不受影响，快速恢复，并将负面评价转化为成长动力', score: 5 },
    ]
  },
  {
    text: '你在多大程度上能影响和带动周围的人？',
    options: [
      { text: '基本没有影响力', score: 1 },
      { text: '只影响少数熟悉我的人', score: 2 },
      { text: '在一些场合能影响周围人的情绪和氛围', score: 3 },
      { text: '经常能带动周围的人，让气氛更好或推动事情进展', score: 4 },
      { text: '能积极影响和带动几乎所有接触的人，是天生的激励者和领导者', score: 5 },
    ]
  },
  {
    text: '你如何保持长期的人际关系？',
    options: [
      { text: '朋友来来去去，没特别在意', score: 1 },
      { text: '很少主动联系，等对方来找我', score: 2 },
      { text: '有长期的朋友，但关系维护得一般', score: 3 },
      { text: '会主动维系重要的关系，在朋友需要时出现', score: 4 },
      { text: '用心经营重要关系，持续投入情感支持，在关系中既付出也收获，让友谊历久弥新', score: 5 },
    ]
  },
  {
    text: '最后一题：综合来看，你给自己的情商打几分（1-10分）？',
    options: [
      { text: '1-2分', score: 1 },
      { text: '3-4分', score: 2 },
      { text: '5-6分', score: 3 },
      { text: '7-8分', score: 4 },
      { text: '9-10分', score: 5 },
    ]
  },
];

// ============================================================
// 测试引擎
// ============================================================
let currentEQ = 0;
let eqAnswers = new Array(EQ_QUESTIONS.length).fill(null);

function getEQResult(totalScore) {
  const max = EQ_QUESTIONS.length * 5; // 225
  const pct = totalScore / max;
  if (pct >= 0.90) return EQ_RESULTS[9];
  if (pct >= 0.80) return EQ_RESULTS[8];
  if (pct >= 0.70) return EQ_RESULTS[7];
  if (pct >= 0.60) return EQ_RESULTS[6];
  if (pct >= 0.50) return EQ_RESULTS[5];
  if (pct >= 0.40) return EQ_RESULTS[4];
  if (pct >= 0.30) return EQ_RESULTS[3];
  if (pct >= 0.20) return EQ_RESULTS[2];
  if (pct >= 0.10) return EQ_RESULTS[1];
  return EQ_RESULTS[0];
}

function renderEQQuestion() {
  const q = EQ_QUESTIONS[currentEQ];
  const total = EQ_QUESTIONS.length;

  document.getElementById('questionNum').textContent = `第 ${String(currentEQ + 1).padStart(2, '0')} 题`;
  document.getElementById('questionText').textContent = q.text;
  document.getElementById('progressText').textContent = `第 ${currentEQ + 1} 题 / 共 ${total} 题`;
  const pct = Math.round((currentEQ / total) * 100);
  document.getElementById('progressPercent').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';

  const listEl = document.getElementById('optionsList');
  listEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    const isSelected = eqAnswers[currentEQ] === i;
    div.className = 'option-item' + (isSelected ? ' selected-yellow' : '');
    div.style.cssText = `background:${isSelected ? 'rgba(234,179,8,.1)' : '#f8fafc'}; border-color:${isSelected ? '#eab308' : '#e2e8f0'};`;
    div.innerHTML = `
      <div class="option-dot" style="border-color:${isSelected ? '#eab308' : '#cbd5e1'}; background:${isSelected ? '#eab308' : 'transparent'}; color:${isSelected ? '#1a1a2e' : '#64748b'};">${i + 1}</div>
      <div class="option-text" style="color:#334155;">${opt.text}</div>
    `;
    div.addEventListener('click', () => selectEQOption(i));
    listEl.appendChild(div);
  });

  // 更新返回按钮状态
  const prevBtn = document.getElementById('prevBtn');
  if (prevBtn) {
    prevBtn.style.display = currentEQ > 0 ? 'inline-block' : 'none';
  }
}

// 点击选项后自动跳转下一题（延迟300ms）
function selectEQOption(index) {
  eqAnswers[currentEQ] = index;
  renderEQQuestion();
  
  // 最后一道题：直接显示结果
  if (currentEQ === EQ_QUESTIONS.length - 1) {
    setTimeout(() => showEQResult(), 350);
    return;
  }
  
  // 自动跳转到下一题
  setTimeout(() => {
    currentEQ++;
    renderEQQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 300);
}

function prevQuestion() {
  if (currentEQ > 0) {
    currentEQ--;
    renderEQQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function showEQResult() {
  const totalScore = eqAnswers.reduce((sum, ansIdx, qIdx) => {
    return sum + (EQ_QUESTIONS[qIdx].options[ansIdx]?.score || 0);
  }, 0);

  const result = getEQResult(totalScore);
  const maxScore = EQ_QUESTIONS.length * 5;
  const scorePct = Math.round((totalScore / maxScore) * 100);

  saveResult('eq', {
    resultKey: result.key,
    resultName: result.name,
    score: scorePct,
    emoji: result.emoji,
  });

  document.getElementById('testBody').innerHTML = `
    <div class="result-card" style="max-width:680px; margin:0 auto;">
      <div class="result-cover" style="background:${result.gradient}; height:280px;">
        <div style="font-size:90px; line-height:1; filter:drop-shadow(0 4px 20px rgba(0,0,0,.4));">${result.emoji}</div>
        <div style="font-size:20px; font-weight:900; color:${result.textColor}; letter-spacing:3px;">EQ ${result.name}</div>
        <div style="font-size:14px; color:rgba(255,255,255,.8);">综合评分 ${scorePct}%</div>
      </div>
      <div class="result-body">
        <h2 class="result-name">${result.name}</h2>
        <p class="result-subtitle">${result.subtitle}</p>
        <div class="result-score-row">
          <span class="score-badge score-badge-yellow">💛 情商评估</span>
          <span class="score-badge">📊 综合评分 ${scorePct}%</span>
        </div>
        <p class="result-desc">${result.desc}</p>
        <div class="result-tags">
          ${result.tags.map(t => `<span class="result-tag result-tag-yellow">${t}</span>`).join('')}
        </div>
        <div class="result-actions">
          <button class="btn btn-primary btn-yellow btn-lg" onclick="retakeEQTest()" style="color:#1a1a2e;">🔄 重新测试</button>
          <a href="../results.html?filter=eq" class="btn btn-outline btn-lg">📋 查看历史</a>
          <a href="../index.html" class="btn btn-outline btn-lg">🏠 返回首页</a>
        </div>
      </div>
    </div>
  `;

  document.querySelector('.progress-bar-wrap').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function retakeEQTest() {
  currentEQ = 0;
  eqAnswers = new Array(EQ_QUESTIONS.length).fill(null);
  document.querySelector('.progress-bar-wrap').classList.remove('hidden');
  document.getElementById('testBody').innerHTML = `
    <div class="question-card" id="questionCard">
      <div class="question-num" id="questionNum"></div>
      <div class="question-text" id="questionText"></div>
      <div class="options-list" id="optionsList"></div>
      <button class="btn btn-outline btn-back-question" id="prevBtn" onclick="prevEQQuestion()" style="display:none; margin-top:20px; color:#92400e;">← 上一题</button>
    </div>
  `;
  renderEQQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 返回上一题
function prevEQQuestion() {
  if (currentEQ > 0) {
    currentEQ--;
    renderEQQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

document.addEventListener('DOMContentLoaded', renderEQQuestion);
