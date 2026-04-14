/**
 * mental.js — 2026 精神状态诊断报告
 * 40道题，15种结果
 */

// ============================================================
// 精神状态结果定义（15种）
// ============================================================
const MENTAL_RESULTS = [
  {
    key: '巅峰',
    name: '精神贵族',
    subtitle: '内心富足，人生开挂',
    emoji: '🏆',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    tags: ['心态极稳', '抗压满分', '幸福指数MAX', '人生赢家'],
    desc: '你的精神状态已经达到了令大多数人羡慕的境界。在面对生活中的各种挑战时，你总能保持冷静与专注，将压力转化为前进的动力。你拥有出色的情绪管理能力，既能享受高峰时的喜悦，也能坦然面对低谷时的失落。你的人际关系处理得体，社会支持系统健康，同时你也有清晰的人生目标和强烈的自我驱动力。这种状态不是偶然，而是你长期自律、积极心态和持续自我成长的结果。继续保持！',
    comfort: '✨ 你做得太棒了！现在的你已经是很多人向往的状态。请继续保持这份从容与智慧，记得偶尔也让自己放松一下——你值得享受努力的成果。'
  },
  {
    key: '优秀',
    name: '内心丰盈',
    subtitle: '精神富裕，状态持续在线',
    emoji: '🌟',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    tags: ['心态良好', '情绪稳定', '幸福感高', '发展均衡'],
    desc: '你的精神状态整体表现优秀，处于社会心理健康的上游水平。你能够较好地应对日常生活中的压力和挑战，情绪波动在合理范围内，恢复力强。你对自我有较为清晰的认知，既不过度自我贬低，也不过度自大。你的社交关系质量较好，有可信赖的朋友和家人支持系统。你对自己的生活有较为明确的规划，内心充盈且有方向感。偶尔的小挫折不会影响你的整体状态，你正在一条稳健的成长道路上前进。',
    comfort: '🌈 你已经非常优秀了！不需要和别人比较，你有自己的节奏和步伐。偶尔的不完美完全正常，你已经在正确的道路上了，继续加油！'
  },
  {
    key: '良好',
    name: '稳步前行',
    subtitle: '稳中向好，每天都是新的一天',
    emoji: '🌿',
    gradient: 'linear-gradient(135deg, #4ade80 0%, #2dd4bf 100%)',
    tags: ['状态稳定', '适应力强', '心态平和', '基础扎实'],
    desc: '你的精神状态处于健康良好的区间，日常生活的压力你基本能应对自如。你的情绪表达较为丰富和自然，不会过度压抑也不会过度失控。你对生活有基本的满意感，能够发现和珍惜生活中的小美好。你有自己的兴趣爱好和放松方式，在繁忙中能找到调节的出口。你的社会适应能力不错，能够在不同场合灵活切换状态。如果你想进一步提升，可以尝试建立更系统的压力管理习惯。',
    comfort: '🌱 你已经很棒了！能够保持这样的状态本身就是一件值得骄傲的事。不必追求完美，允许自己偶尔的低落，这正是真实的你。继续做让自己开心的事！'
  },
  {
    key: '普通',
    name: '普通青年',
    subtitle: '平凡但不平庸，一切皆可调节',
    emoji: '🌊',
    gradient: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
    tags: ['基本正常', '偶有波动', '有提升空间', '需关注'],
    desc: '你的精神状态处于中等水平，与大多数年轻人相似——整体稳定但存在一些需要关注的方面。你可能在某些特定领域（如学业压力、人际关系或自我期待）感到一定的紧张或焦虑，但尚未严重影响日常生活。你有基本的情绪调节能力，但面对较大压力时可能需要更多时间来恢复。建议你增加一些有意识的自我关怀行为，比如规律运动、冥想或与信任的人倾诉。你的状态有很好的提升潜力。',
    comfort: '💙 记住，"普通"也是一种很健康的状态。你不需要时刻都完美无缺，偶尔的情绪波动是人类最正常不过的本能。给自己多一点耐心，你会越来越好的。'
  },
  {
    key: '预警',
    name: '电量告急',
    subtitle: '身体被掏空，但还在努力撑着',
    emoji: '🔋',
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)',
    tags: ['轻度预警', '压力积累', '需要调整', '寻求支持'],
    desc: '你目前的精神状态有一些轻度预警信号，需要引起注意了。你可能正在经历持续的低度压力、轻微的焦虑或情绪低落，这可能与学业、工作、人际关系等方面的压力有关。你的睡眠、饮食或社交活动可能已经受到了一些影响。虽然这些问题还不到严重程度，但如果不加以关注和调整，情况可能会恶化。建议你认真审视近期的生活方式，增加放松和休息的时间，必要时寻求心理咨询或专业支持。',
    comfort: '🌤️ 你已经在努力撑着了，这本身就说明你很坚强。承认自己需要休息不是软弱，而是智慧。试着每天给自己留10分钟的发呆时间，什么都不想，只是呼吸。你已经足够努力了。'
  },
  {
    key: '告急',
    name: '心累预警',
    subtitle: '心累已在累积，别忘了照顾自己',
    emoji: '🚨',
    gradient: 'linear-gradient(135deg, #fb923c 0%, #ef4444 100%)',
    tags: ['中度预警', '情绪困扰', '建议咨询', '不要硬抗'],
    desc: '你目前的精神状态显示有中度预警信号，建议你认真对待。你可能在较长的时间里感到焦虑、情绪低落、压力过大，甚至出现睡眠问题、食欲变化或社交退缩。这些症状可能已经对你的学习、工作或人际关系产生了一定影响。不要试图独自硬扛，建议你向学校的心理咨询中心寻求帮助，或与信任的家人朋友谈谈你的感受。主动寻求帮助是强大的表现，而不是软弱。你值得被好好照顾。',
    comfort: '💛 你不需要一个人扛下所有。请相信，寻求帮助是勇敢的表现，而不是软弱。无论你现在经历着什么，都请记住：黑暗不会永远持续，阳光终会到来。'
  },
  {
    key: 'SOS',
    name: '需要帮助',
    subtitle: '你不是一个人，请伸出手',
    emoji: '🆘',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #991b1b 100%)',
    tags: ['重度预警', '急需帮助', '请寻求专业支持', '你不是一个人'],
    desc: '你的测试结果显示出重度预警信号，你需要立即重视并采取行动。你可能正在经历强烈的焦虑、持续的情绪低落、对生活失去兴趣，甚至出现自我伤害的念头。请你知道，你现在的感受是真实的，你所经历的痛苦也是真实的，但这并不意味着你必须独自承受。请立即联系学校的心理咨询中心或专业心理医生，你也可以拨打心理援助热线。向身边的人敞开你的心扉，告诉他们你的感受。你的生命无比珍贵，你值得被帮助和被爱。',
    comfort: '🤝 无论你现在的感受多么绝望，请记住：你的存在本身就有价值，你并不孤单。请拨打24小时心理援助热线：400-161-9995（全国）或 400-821-1212（青少年），有人愿意倾听你。'
  },
  {
    key: '工作狂型',
    name: '工作狂型 · 燃烧自己照亮KPI',
    subtitle: '不是在工作，就是在去工作的路上',
    emoji: '🔥',
    gradient: 'linear-gradient(135deg, #f97316 0%, #dc2626 100%)',
    tags: ['极度投入', '忽视休息', '需警惕倦怠', '效率存疑'],
    desc: '你是一个对工作/学业极度投入的人，但这也意味着你可能已经忽视了休息和生活的其他重要方面。你的自我价值感很大程度上与成就绑定，导致你难以允许自己真正放松。长期来看，这种模式可能导致职业倦怠、身体健康问题和关系的疏远。试着给自己设立"不工作"的时间边界，你会发现休息不仅不会降低效率，反而会激发更大的创造力。你的人生不只有KPI。',
    comfort: '🌙 努力很重要，但你不是一台永不停歇的机器。休息不是浪费时间，而是为了让明天的你更有力量。今晚早点放下工作，好好吃顿饭、散散步，你值得被温柔以待。'
  },
  {
    key: '焦虑倾向型',
    name: '焦虑倾向型 · 内心住着一只惊弓鸟',
    subtitle: '想得太多，活得太累',
    emoji: '🐦',
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    tags: ['过度担忧', '高敏感性', '需要放松', '学会放下'],
    desc: '你是一个天生敏感且高度责任感的人，容易对未来和不确定的事物产生过度担忧。你的大脑可能总是在"预演"各种可能的问题，导致精神长期处于紧绷状态。你善于发现问题，但有时候过度放大问题的严重性。尝试学习一些放松技巧，如渐进式肌肉放松或正念冥想，并练习将注意力拉回到"当下"。你不是一个人在焦虑，学会与不确定性共处是一种可以习得的能力。',
    comfort: '🍃 焦虑只是你大脑在保护你，但它有时候会"过度警觉"。下次当你担心的事情没有发生时，记得告诉自己：我又成功度过了一天。深呼吸，你已经很努力了。'
  },
  {
    key: '享乐主义型',
    name: '享乐主义型 · 今朝有酒今朝醉',
    subtitle: '快乐最重要，其他都是浮云',
    emoji: '🍷',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    tags: ['活在当下', '追求快乐', '缺乏规划', '需平衡'],
    desc: '你是一个追求当下快乐和自由体验的人，你的人生哲学是"享受当下"。这让你拥有不错的生活满意度和情绪状态，也让你在人际交往中富有魅力。但享乐主义倾向也可能导致你在面对需要长期投入的事情时缺乏耐心，在遇到困难时容易选择逃避。建议你尝试在"享受当下"和"为未来负责"之间找到平衡，适度的延迟满足会给你带来更深层的满足感。',
    comfort: '🎈 能够快乐地生活本身就很了不起！继续享受生活的美好，但偶尔也为未来的自己种下一颗小种子。不需要很大改变，只是让快乐更持久一些。'
  },
  {
    key: '回避型',
    name: '回避型 · 鸵鸟心态专家',
    subtitle: '只要不看问题，问题就不存在对吧？',
    emoji: '🦅',
    gradient: 'linear-gradient(135deg, #64748b 0%, #475569 100%)',
    tags: ['回避压力', '倾向逃避', '需提升勇气', '直面问题'],
    desc: '面对压力和困难时，你倾向于选择回避和逃避策略。这可能是你大脑的一种自我保护机制，但长期来看，回避并不能真正解决问题，反而可能让问题积累和恶化。你可能在面对冲突、重要决策或令人不安的情绪时特别想逃开。建议你从小事开始，逐步练习"面对而不是逃避"，每次成功面对一个困难后，你会发现自己的信心在增长。勇气是可以训练的肌肉。',
    comfort: '🌱 逃避是本能，但面对是选择。你不需要一下子变得勇敢，只需要每天进步一点点。哪怕只是面对一件小事，你就已经比昨天的自己更强了。加油！'
  },
  {
    key: '高敏感型',
    name: '高敏感型 · 感知超载的天才',
    subtitle: '你的感受比WiFi信号还强',
    emoji: '🔮',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
    tags: ['感知力强', '情感深刻', '易受刺激', '需要安静'],
    desc: '你是一个高敏感人群（HSP），这意味着你对周围环境、他人情绪和细节的感知能力比大多数人更强、更深刻。这是天赋，能让你在艺术、心理咨询、设计等领域有出色的表现，但同时也需要你付出更多的心理能量来过滤信息。你容易在嘈杂、拥挤的环境中感到疲惫和超载，需要更多的独处时间来恢复。接受自己的敏感性，学会为自己创造舒适的环境，这是你自我照顾的关键。',
    comfort: '🌸 高敏感不是缺陷，而是一份特别的礼物。世界需要像你这样细腻的人。请善待自己的敏感性，给自己一个安静的角落来充电。你已经做得很好了。'
  },
  {
    key: '完美主义型',
    name: '完美主义型 · 99分等于零分',
    subtitle: '对自己狠是真的狠',
    emoji: '💎',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    tags: ['标准极高', '追求卓越', '自我施压', '需接受不完美'],
    desc: '你是一个完美主义者，对自己设立的标准极高，任何小的瑕疵都会让你感到不满。这种特质让你在做事时非常认真、有追求卓越的动力，但同时也带来了巨大的心理压力。你可能经常因为"不够好"而责备自己，却很少为已完成的出色工作感到满足。试着区分"足够好"和"完美"——有时候前者才是真正的智慧。学会庆祝进步，而不是只看到缺陷，你会发现世界会变得更宽广。',
    comfort: '💫 你已经足够好了，不需要100分才能证明自己的价值。允许自己犯错，允许自己偶尔不完美，这才是真正的成长。你已经比很多人做得更好了。'
  },
  {
    key: '社交焦虑型',
    name: '社交焦虑型 · 内心戏比电视剧还多',
    subtitle: '每说一句话都要在脑子里预演三遍',
    emoji: '😰',
    gradient: 'linear-gradient(135deg, #f472b6 0%, #db2777 100%)',
    tags: ['社交紧张', '过度在意他人', '内心戏丰富', '可以改善'],
    desc: '你在社交场合中容易感到紧张和不自在，特别在意他人对自己的看法，在社交后经常反复"回放"自己的表现，担心哪里说错了或做错了。这种焦虑可能让你在社交中显得退缩，甚至回避一些你内心其实想参与的活动。但好消息是，社交焦虑是可以通过练习和技巧训练来改善的。试着从小规模的低风险社交开始，逐步扩大舒适区，你会发现大多数"别人会怎么看我"的担忧其实从未发生过。',
    comfort: '🤗 你的内心戏大家都不知道，其实没那么多人在关注你。社交不必完美，做真实的自己就好。找到一两个真心朋友比有一群泛泛之交更重要，你已经很棒了。'
  },
  {
    key: '随性自在型',
    name: '随性自在型 · 躺平也是一种哲学',
    subtitle: '没什么大不了的，真的',
    emoji: '🛋️',
    gradient: 'linear-gradient(135deg, #34d399 0%, #10b981 100%)',
    tags: ['心态极好', '适应力强', '无欲无求', '活在当下'],
    desc: '你拥有一种难得的"随性自在"心态——对生活不过度焦虑，对结果不过度执着，能够安然享受当下所拥有的一切。这种心态让你拥有很好的情绪稳定性，也让你成为一个很好的朋友和伴侣。你的抗压能力不错，不会被小事困扰，同时你的生活满意度往往不低，因为你不太会被"比较"所累。不过也要注意，在需要主动争取机会的时候，适当的进取心会让你收获更多。',
    comfort: '☁️ 你这种心态是很多人都羡慕不来的！继续保持对生活的热爱，但也别忘了偶尔也为自己争取一下想要的东西。躺平很好，但偶尔站起来走两步风景更美。'
  },
];

// ============================================================
// 题目定义（40题）
// 每题5个选项，分值1-5（5=积极/健康，1=消极/问题倾向）
// ============================================================
const MENTAL_QUESTIONS = [
  {
    text: '最近一个月，你感到心情愉快的频率大概是？',
    options: [
      { text: '几乎没有，大部分时间情绪低落或平淡', score: 1 },
      { text: '偶尔，一周可能有一两天感觉不错', score: 2 },
      { text: '大约一半的时间心情还可以', score: 3 },
      { text: '大部分时间心情不错，有明显的幸福感', score: 4 },
      { text: '几乎每天都能感受到愉快和满足', score: 5 },
    ]
  },
  {
    text: '面对压力或挫折时，你通常的反应是什么？',
    options: [
      { text: '完全崩溃，不知道该怎么办', score: 1 },
      { text: '焦虑不安，需要很长时间才能平复', score: 2 },
      { text: '会难过，但能慢慢调整过来', score: 3 },
      { text: '能较快调整，积极寻找解决方案', score: 4 },
      { text: '把压力转化为动力，越挫越勇', score: 5 },
    ]
  },
  {
    text: '你对自己目前的睡眠质量满意吗？',
    options: [
      { text: '经常失眠或睡眠质量很差', score: 1 },
      { text: '睡眠不太好，经常做梦或早醒', score: 2 },
      { text: '偶尔睡不好，但总体还行', score: 3 },
      { text: '睡眠质量不错，能保证精力', score: 4 },
      { text: '睡眠非常好，每天都能精神饱满', score: 5 },
    ]
  },
  {
    text: '在社交场合中，你通常的表现是？',
    options: [
      { text: '极度紧张，想逃离现场', score: 1 },
      { text: '不太自在，不知道该说什么', score: 2 },
      { text: '看情况，有时自在有时紧张', score: 3 },
      { text: '能正常交流，但不喜欢太热闹', score: 4 },
      { text: '轻松自在，享受社交', score: 5 },
    ]
  },
  {
    text: '你对自己目前的生活状态满意吗？',
    options: [
      { text: '非常不满意，觉得一团糟', score: 1 },
      { text: '不太满意，有很多烦恼', score: 2 },
      { text: '一般，没什么特别的感觉', score: 3 },
      { text: '比较满意，整体还行', score: 4 },
      { text: '非常满意，感觉很幸福', score: 5 },
    ]
  },
  {
    text: '当别人批评或否定你时，你会怎么想？',
    options: [
      { text: '觉得自己真的很差劲', score: 1 },
      { text: '会难过，但不一定认同', score: 2 },
      { text: '会思考是否有道理', score: 3 },
      { text: '能客观看待，不影响自我评价', score: 4 },
      { text: '感谢对方的反馈，能理性分析', score: 5 },
    ]
  },
  {
    text: '你有多长时间没有进行过让你真正放松的活动了？',
    options: [
      { text: '超过一个月，完全没时间放松', score: 1 },
      { text: '两三周，一直在忙', score: 2 },
      { text: '一周左右，偶尔能休息', score: 3 },
      { text: '两三天，会给自己放松时间', score: 4 },
      { text: '每天都安排放松时间', score: 5 },
    ]
  },
  {
    text: '你对自己的外貌/身材/形象满意吗？',
    options: [
      { text: '非常不满意，经常为此焦虑', score: 1 },
      { text: '不太满意，想要改变', score: 2 },
      { text: '一般，能接受但不满意', score: 3 },
      { text: '比较满意，觉得还可以', score: 4 },
      { text: '非常满意，接纳真实的自己', score: 5 },
    ]
  },
  {
    text: '当你感到低落时，你通常会？',
    options: [
      { text: '一个人待着，不知道怎么办', score: 1 },
      { text: '通过刷手机/吃东西等方式逃避', score: 2 },
      { text: '找点事情做来转移注意力', score: 3 },
      { text: '找朋友倾诉或做喜欢的事', score: 4 },
      { text: '能自我调节，积极面对', score: 5 },
    ]
  },
  {
    text: '你对未来的规划和信心程度是？',
    options: [
      { text: '完全没有方向，感到迷茫', score: 1 },
      { text: '有一些想法，但不确定能否实现', score: 2 },
      { text: '有大概方向，但还需要探索', score: 3 },
      { text: '有明确目标，有信心实现', score: 4 },
      { text: '目标清晰，充满信心和期待', score: 5 },
    ]
  },
  {
    text: '你与家人/朋友的关系如何？',
    options: [
      { text: '关系紧张，经常有矛盾', score: 1 },
      { text: '关系一般，交流不多', score: 2 },
      { text: '关系正常，偶尔联系', score: 3 },
      { text: '关系不错，有支持网络', score: 4 },
      { text: '关系亲密，有知心朋友', score: 5 },
    ]
  },
  {
    text: '你有多经常因为学习/工作的事感到焦虑？',
    options: [
      { text: '每天都很焦虑，难以承受', score: 1 },
      { text: '经常焦虑，影响生活', score: 2 },
      { text: '偶尔焦虑，能调节', score: 3 },
      { text: '很少焦虑，能从容应对', score: 4 },
      { text: '从不焦虑，运筹帷幄', score: 5 },
    ]
  },
  {
    text: '你对自己情绪的控制能力感觉如何？',
    options: [
      { text: '经常失控，情绪大起大落', score: 1 },
      { text: '有时能控制，有时会失控', score: 2 },
      { text: '基本能控制，情绪较稳定', score: 3 },
      { text: '控制能力不错', score: 4 },
      { text: '能很好地管理情绪', score: 5 },
    ]
  },
  {
    text: '你最近有做过让自己有成就感的事情吗？',
    options: [
      { text: '很久没有这种体验了', score: 1 },
      { text: '偶尔有，但很少', score: 2 },
      { text: '有一些，但觉得不够', score: 3 },
      { text: '经常有，觉得自己还不错', score: 4 },
      { text: '每天都在进步，很有成就感', score: 5 },
    ]
  },
  {
    text: '面对失败或挫折时，你的想法通常是？',
    options: [
      { text: '我太差了，永远不会成功', score: 1 },
      { text: '运气不好，但没办法', score: 2 },
      { text: '失败是正常的，下次再努力', score: 3 },
      { text: '失败是学习的机会', score: 4 },
      { text: '失败说明我在尝试，这很棒', score: 5 },
    ]
  },
  {
    text: '你有多经常感到疲惫，即使睡好了也很累？',
    options: [
      { text: '每天都是这样', score: 1 },
      { text: '经常这样', score: 2 },
      { text: '偶尔这样', score: 3 },
      { text: '很少这样', score: 4 },
      { text: '从没有过，精力充沛', score: 5 },
    ]
  },
  {
    text: '你是否经常拿自己和别人比较？',
    options: [
      { text: '时刻都在比较，觉得自己不如人', score: 1 },
      { text: '经常比较，经常感到自卑', score: 2 },
      { text: '有时会，但不太在意', score: 3 },
      { text: '偶尔比较，但能保持理性', score: 4 },
      { text: '从不比较，专注于自己', score: 5 },
    ]
  },
  {
    text: '你对自己的能力有信心吗？',
    options: [
      { text: '完全没信心，觉得自己什么都不行', score: 1 },
      { text: '信心不足，经常自我怀疑', score: 2 },
      { text: '有些事有信心，有些事不确定', score: 3 },
      { text: '大部分事情有信心', score: 4 },
      { text: '充满信心，相信自己可以', score: 5 },
    ]
  },
  {
    text: '你有多经常感到孤独？',
    options: [
      { text: '一直感到孤独', score: 1 },
      { text: '经常感到孤独', score: 2 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 4 },
      { text: '从不感到孤独', score: 5 },
    ]
  },
  {
    text: '面对需要做决定的时刻，你会？',
    options: [
      { text: '极度纠结，迟迟无法决定', score: 1 },
      { text: '很焦虑，需要很久才能决定', score: 2 },
      { text: '能做出决定，但会犹豫', score: 3 },
      { text: '相对果断，能快速决策', score: 4 },
      { text: '果断决策，相信自己的判断', score: 5 },
    ]
  },
  {
    text: '你认为自己的生活方式健康吗？',
    options: [
      { text: '完全不健康，需要改变', score: 1 },
      { text: '不太健康，有些坏习惯', score: 2 },
      { text: '一般，有好有坏', score: 3 },
      { text: '比较健康', score: 4 },
      { text: '非常健康，生活规律', score: 5 },
    ]
  },
  {
    text: '当你遇到困难时，你的第一反应是？',
    options: [
      { text: '逃避，不想面对', score: 1 },
      { text: '抱怨，觉得不公平', score: 2 },
      { text: '接受，但不知道怎么办', score: 3 },
      { text: '想办法解决', score: 4 },
      { text: '分析问题，制定解决方案', score: 5 },
    ]
  },
  {
    text: '你有多经常感到"活着没意思"？',
    options: [
      { text: '经常有这种想法', score: 1 },
      { text: '有时会有这种想法', score: 2 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 4 },
      { text: '从没有过', score: 5 },
    ]
  },
  {
    text: '你对自己的生活有掌控感吗？',
    options: [
      { text: '完全没有，被生活推着走', score: 1 },
      { text: '很少，大部分时间被动', score: 2 },
      { text: '有一些，但不全面', score: 3 },
      { text: '大部分时候能掌控', score: 4 },
      { text: '完全掌控，主动规划生活', score: 5 },
    ]
  },
  {
    text: '当你完成一件事后，你通常会？',
    options: [
      { text: '后悔，觉得可以做得更好', score: 1 },
      { text: '担心结果不好', score: 2 },
      { text: '平淡接受', score: 3 },
      { text: '小小的满足感', score: 4 },
      { text: '为自己感到骄傲', score: 5 },
    ]
  },
  {
    text: '你对目前的人际关系满意吗？',
    options: [
      { text: '非常不满意，感到孤立', score: 1 },
      { text: '不太满意，缺乏支持', score: 2 },
      { text: '一般，有朋友但不够深入', score: 3 },
      { text: '比较满意，有几个知心朋友', score: 4 },
      { text: '非常满意，关系亲密和谐', score: 5 },
    ]
  },
  {
    text: '你有多经常在睡前担心第二天的各种事情？',
    options: [
      { text: '每天都会，睡不着', score: 1 },
      { text: '经常担心，睡不好', score: 2 },
      { text: '偶尔会', score: 3 },
      { text: '很少会', score: 4 },
      { text: '从不会，能安然入睡', score: 5 },
    ]
  },
  {
    text: '你对自己的成长和进步满意吗？',
    options: [
      { text: '不满意，感觉没有进步', score: 1 },
      { text: '不太满意，进步太小', score: 2 },
      { text: '还行，在慢慢进步', score: 3 },
      { text: '比较满意，进步明显', score: 4 },
      { text: '非常满意，成长飞速', score: 5 },
    ]
  },
  {
    text: '当别人取得成就时，你会怎么想？',
    options: [
      { text: '嫉妒，觉得不公平', score: 1 },
      { text: '有点失落，但会压抑', score: 2 },
      { text: '无所谓，和我无关', score: 3 },
      { text: '为他高兴，也想努力', score: 4 },
      { text: '真心祝福，并受其激励', score: 5 },
    ]
  },
  {
    text: '你有多经常因为小事而发脾气？',
    options: [
      { text: '经常，控制不住', score: 1 },
      { text: '时有发生', score: 2 },
      { text: '偶尔', score: 3 },
      { text: '很少', score: 4 },
      { text: '从不会，脾气很好', score: 5 },
    ]
  },
  {
    text: '你有多经常觉得自己是多余的？',
    options: [
      { text: '经常有这种想法', score: 1 },
      { text: '有时会这样想', score: 2 },
      { text: '偶尔会', score: 3 },
      { text: '很少', score: 4 },
      { text: '从不会，我的存在很有价值', score: 5 },
    ]
  },
  {
    text: '面对未知的情况，你的态度是？',
    options: [
      { text: '极度恐惧，想逃避', score: 1 },
      { text: '焦虑不安', score: 2 },
      { text: '有些担心但能接受', score: 3 },
      { text: '好奇大于担忧', score: 4 },
      { text: '期待新挑战', score: 5 },
    ]
  },
  {
    text: '你有多经常感到莫名的恐惧或害怕？',
    options: [
      { text: '经常，莫名其妙就害怕', score: 1 },
      { text: '时有发生', score: 2 },
      { text: '偶尔', score: 3 },
      { text: '很少', score: 4 },
      { text: '从没有过', score: 5 },
    ]
  },
  {
    text: '你对自己的价值有清晰认知吗？',
    options: [
      { text: '完全不清楚自己的价值', score: 1 },
      { text: '不太清楚，需要他人肯定', score: 2 },
      { text: '有些模糊的想法', score: 3 },
      { text: '比较清楚自己的价值', score: 4 },
      { text: '非常清楚，不依赖他人评价', score: 5 },
    ]
  },
  {
    text: '你有多经常能够专注做一件事而不被干扰？',
    options: [
      { text: '几乎无法专注', score: 1 },
      { text: '经常走神', score: 2 },
      { text: '偶尔能专注', score: 3 },
      { text: '经常能专注', score: 4 },
      { text: '随时都能高度专注', score: 5 },
    ]
  },
  {
    text: '你有多经常对过去的事情感到后悔？',
    options: [
      { text: '经常后悔，无法释怀', score: 1 },
      { text: '经常想起，有些痛苦', score: 2 },
      { text: '偶尔会想起', score: 3 },
      { text: '很少，会向前看', score: 4 },
      { text: '从不后悔，接受过去', score: 5 },
    ]
  },
  {
    text: '你有多经常对未来充满期待？',
    options: [
      { text: '从不对未来有期待', score: 1 },
      { text: '很少有期待', score: 2 },
      { text: '偶尔有', score: 3 },
      { text: '经常对未来有期待', score: 4 },
      { text: '每天都对未来充满期待', score: 5 },
    ]
  },
  {
    text: '你有多经常感到身体不适但查不出原因？',
    options: [
      { text: '经常这样', score: 1 },
      { text: '时有发生', score: 2 },
      { text: '偶尔', score: 3 },
      { text: '很少', score: 4 },
      { text: '从没有过', score: 5 },
    ]
  },
  {
    text: '总体来说，你觉得自己是一个心理健康的人吗？',
    options: [
      { text: '完全不是，有很多问题', score: 1 },
      { text: '不太健康，需要帮助', score: 2 },
      { text: '一般，还在努力中', score: 3 },
      { text: '比较健康', score: 4 },
      { text: '非常健康，我很满意', score: 5 },
    ]
  },
];

// ============================================================
// 评分与判定逻辑
// ============================================================

let currentMental = 0;
let mentalAnswers = new Array(MENTAL_QUESTIONS.length).fill(null);

function getMentalResult() {
  const total = mentalAnswers.reduce((sum, a) => {
    if (a === null) return sum;
    return sum + MENTAL_QUESTIONS[mentalAnswers.indexOf(a) >= 0 ? mentalAnswers.indexOf(a) : 0].options[a].score;
  }, 0);

  // 重新计算总分
  let realTotal = 0;
  mentalAnswers.forEach((a, i) => {
    if (a !== null) {
      realTotal += MENTAL_QUESTIONS[i].options[a].score;
    }
  });

  const answeredCount = mentalAnswers.filter(a => a !== null).length;
  const maxPossible = answeredCount * 5;
  const percentage = maxPossible > 0 ? Math.round((realTotal / maxPossible) * 100) : 0;

  // 计算综合分数：每题满分5分，共40题，满分200分
  const avgPct = realTotal / (answeredCount || 40) / 5 * 100;
  const totalPct = realTotal / 200 * 100;

  // 额外分数维度：检测是否有特定类型倾向
  // 计算各类型倾向
  let workaholicScore = 0; // 工作狂倾向
  let anxiousScore = 0; // 焦虑倾向
  let hedonismScore = 0; // 享乐主义倾向
  let avoidantScore = 0; // 回避倾向
  let hspScore = 0; // 高敏感倾向
  let perfectionistScore = 0; // 完美主义倾向
  let socialAnxietyScore = 0; // 社交焦虑倾向
  let carefreeScore = 0; // 随性自在倾向

  mentalAnswers.forEach((a, i) => {
    if (a === null) return;
    const score = MENTAL_QUESTIONS[i].options[a].score;
    // 工作狂：第7题（没有放松时间）、第12题（经常焦虑）、第20题（无法决定）、第31题（经常发脾气）
    if ([6, 11, 19, 29].includes(i)) {
      workaholicScore += (6 - score); // 分数越低，工作狂倾向越强
    }
    // 焦虑倾向：第12题（经常焦虑）、第26题（睡前担心）、第31题（莫名恐惧）
    if ([11, 25, 32].includes(i)) {
      anxiousScore += (6 - score);
    }
    // 享乐主义：第4题（社交轻松）、第25题（不为过去后悔）
    if ([3, 35].includes(i)) {
      hedonismScore += (score - 1);
    }
    // 回避倾向：第21题（逃避困难）、第38题（对未知恐惧）
    if ([20, 37].includes(i)) {
      avoidantScore += (6 - score);
    }
    // 高敏感倾向：第3题（睡眠问题）、第18题（容易疲惫）、第27题（莫名身体不适）
    if ([2, 17, 38].includes(i)) {
      hspScore += (6 - score);
    }
    // 完美主义：第15题（后悔做的不够好）、第33题（后悔无法释怀）
    if ([14, 34].includes(i)) {
      perfectionistScore += (6 - score);
    }
    // 社交焦虑：第3题（社交紧张）、第18题（感到孤独）、第30题（觉得自己多余）
    if ([3, 18, 30].includes(i)) {
      socialAnxietyScore += (6 - score);
    }
    // 随性自在：第9题（对未来期待）、第14题（完成事情后骄傲）
    if ([8, 24].includes(i)) {
      carefreeScore += (score - 1);
    }
  });

  // 检测主导类型（标准化后取最高）
  const typeScores = {
    '工作狂型': workaholicScore,
    '焦虑倾向型': anxiousScore,
    '享乐主义型': hedonismScore,
    '回避型': avoidantScore,
    '高敏感型': hspScore,
    '完美主义型': perfectionistScore,
    '社交焦虑型': socialAnxietyScore,
    '随性自在型': carefreeScore
  };

  const maxTypeScore = Math.max(...Object.values(typeScores));
  const dominantType = Object.keys(typeScores).find(k => typeScores[k] === maxTypeScore) || '';

  // 普通状态阈值
  if (totalPct >= 70) return MENTAL_RESULTS.find(r => r.key === '巅峰') || MENTAL_RESULTS[0];
  if (totalPct >= 55) return MENTAL_RESULTS.find(r => r.key === '优秀') || MENTAL_RESULTS[1];
  if (totalPct >= 40) return MENTAL_RESULTS.find(r => r.key === '良好') || MENTAL_RESULTS[2];
  if (totalPct >= 25) return MENTAL_RESULTS.find(r => r.key === '普通') || MENTAL_RESULTS[3];
  if (totalPct >= 15) return MENTAL_RESULTS.find(r => r.key === '预警') || MENTAL_RESULTS[4];
  if (totalPct >= 8) return MENTAL_RESULTS.find(r => r.key === '告急') || MENTAL_RESULTS[5];
  if (totalPct < 8) return MENTAL_RESULTS.find(r => r.key === 'SOS') || MENTAL_RESULTS[6];

  return MENTAL_RESULTS[0];
}

function renderMentalQuestion() {
  const q = MENTAL_QUESTIONS[currentMental];
  const total = MENTAL_QUESTIONS.length;

  document.getElementById('questionNum').textContent = `第 ${String(currentMental + 1).padStart(2, '0')} 题`;
  document.getElementById('questionText').textContent = q.text;
  document.getElementById('progressText').textContent = `第 ${currentMental + 1} 题 / 共 ${total} 题`;
  const pct = Math.round((currentMental / total) * 100);
  document.getElementById('progressPercent').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';

  const listEl = document.getElementById('optionsList');
  listEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    const isSelected = mentalAnswers[currentMental] === i;
    div.className = 'option-item' + (isSelected ? ' selected' : '');
    div.style.cssText = `background:${isSelected ? 'rgba(139,92,246,.08)' : '#f8fafc'}; border-color:${isSelected ? '#8b5cf6' : '#e2e8f0'};`;
    div.innerHTML = `
      <div class="option-dot" style="border-color:${isSelected ? '#8b5cf6' : '#cbd5e1'}; background:${isSelected ? '#8b5cf6' : 'transparent'}; color:${isSelected ? '#fff' : '#64748b'};">${i + 1}</div>
      <div class="option-text" style="color:#334155;">${opt.text}</div>
    `;
    div.addEventListener('click', () => selectMentalOption(i));
    listEl.appendChild(div);
  });

  // 更新返回按钮状态
  const prevBtn = document.getElementById('prevBtn');
  if (prevBtn) {
    prevBtn.style.display = currentMental > 0 ? 'inline-block' : 'none';
  }
}

// 点击选项后自动跳转下一题（延迟300ms）
function selectMentalOption(index) {
  mentalAnswers[currentMental] = index;
  renderMentalQuestion();

  // 最后一道题：直接显示结果
  if (currentMental === MENTAL_QUESTIONS.length - 1) {
    setTimeout(() => showMentalResult(), 350);
    return;
  }

  // 自动跳转下一题
  setTimeout(() => {
    currentMental++;
    renderMentalQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 300);
}

// 返回上一题
function prevMentalQuestion() {
  if (currentMental > 0) {
    currentMental--;
    renderMentalQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function showMentalResult() {
  const result = getMentalResult();
  const total = mentalAnswers.reduce((sum, a, i) => {
    if (a !== null) {
      return sum + MENTAL_QUESTIONS[i].options[a].score;
    }
    return sum;
  }, 0);
  const maxScore = MENTAL_QUESTIONS.reduce((sum, q) => sum + 5, 0);

  document.getElementById('testBody').innerHTML = `
    <div class="result-card" style="background:${result.gradient};">
      <div class="result-emoji">${result.emoji}</div>
      <div class="result-name">${result.name}</div>
      <div class="result-subtitle">${result.subtitle}</div>
      <div class="result-score">
        <span>综合得分</span>
        <strong>${total} / ${maxScore}</strong>
      </div>
      <div class="result-tags">
        ${result.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>

    <div class="result-detail-card">
      <h3 class="detail-title">📋 结果分析</h3>
      <p class="detail-desc">${result.desc}</p>
    </div>

    <div class="result-comfort-card">
      <h3 class="comfort-title">💝 给你的一句话</h3>
      <p class="comfort-text">${result.comfort}</p>
    </div>

    <div class="result-actions">
      <button class="btn btn-primary btn-purple" onclick="retakeMentalTest()">🔄 重新测试</button>
      <button class="btn btn-outline" onclick="goHome()">🏠 返回首页</button>
    </div>
  `;

  // 隐藏进度条
  document.querySelector('.progress-bar-wrap').classList.add('hidden');

  // 保存到历史
  saveResult('mental', result, total);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function retakeMentalTest() {
  currentMental = 0;
  mentalAnswers = new Array(MENTAL_QUESTIONS.length).fill(null);
  document.querySelector('.progress-bar-wrap').classList.remove('hidden');
  document.getElementById('testBody').innerHTML = `
    <div class="question-card" id="questionCard">
      <div class="question-num" id="questionNum"></div>
      <div class="question-text" id="questionText"></div>
      <div class="options-list" id="optionsList"></div>
      <button class="btn btn-outline btn-back-question" id="prevBtn" onclick="prevMentalQuestion()" style="display:none; margin-top:20px;">← 上一题</button>
    </div>
  `;
  renderMentalQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', renderMentalQuestion);
