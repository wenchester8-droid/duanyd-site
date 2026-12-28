export type Lang = 'zh' | 'en';

export interface IndictmentItem {
  num: string;
  tag: string;
  title: string;
  desc: string;
  stat: string;
}

export interface DictionaryItem {
  pr: string;
  truth: string;
}

export interface SiteCopy {
  navLive: string;
  navJumpSatire: string;
  navLang: string;
  ticker: string[];
  heroEyebrow: string;
  heroSub: string;
  ventButton: string;
  ventCountLabel: string;
  posterButton: string;
  posterSaved: string;
  roasts: string[];
  burstWords: string[];
  milestones: { count: number; badge: string }[];
  indictmentHeading: string;
  indictmentSub: string;
  indictments: IndictmentItem[];
  transitionLabel: string;
  transitionTitle: string;
  transitionSub: string;
  satireBannerText: string;
  satireBannerCode: string;
  satireNav: string[];
  satireEyebrow: string;
  satireHeroLine1: string;
  satireHeroLine2: string;
  satireHeroSubEn: string;
  satireLead: string;
  quotaTitle: string;
  quotaBadge: string;
  quotaSessionLabel: string;
  quotaWeeklyLabel: string;
  quotaPromptBtn: string;
  quotaUpgradeBtn: string;
  quotaResetBtn: string;
  quotaDefaultNote: string;
  quotaHitNote: string;
  quotaUpgradeNote: string;
  appealTitle: string;
  appealSubtitle: string;
  appealLabel: string;
  appealReasons: string[];
  appealSubmit: string;
  appealReviewing: string;
  appealStamp: string;
  appealReplies: string[];
  appealLimitReply: string;
  appealCounterLabel: string;
  dictEyebrow: string;
  dictTitle: string;
  dictColPr: string;
  dictColTruth: string;
  dictionary: DictionaryItem[];
  footerQuote: string;
  footerBackTop: string;
}

export const COPY: Record<Lang, SiteCopy> = {
  zh: {
    navLive: '怒气值在线',
    navJumpSatire: '看 Dario 官网体面版 ↓',
    navLang: 'EN',
    ticker: [
      'FUCK ANTHROPIC',
      'FUCK DARIO AMODEI',
      '403 ACCOUNT DISABLED',
      '$200/MO 买个 5 小时倒计时',
      'TRUST & SAFETY 霸王条款',
      '申诉 0.2 秒自动驳回',
      '封杀第三方客户端',
      '台前救世主 · 背后一刀切',
    ],
    heroEyebrow: 'PUBLIC PROTEST // DUANYD.COM',
    heroSub:
      '台前写万字长文布道人类安全，背后随手封号、死卡 $200 限额、封杀正常工具与地区——这页专门留给 Dario Amodei，以及所有受够了的付费用户。',
    ventButton: '踩一脚 Dario',
    ventCountLabel: '累计已踩',
    posterButton: '生成抗议海报图',
    posterSaved: '海报已保存',
    roasts: [
      '「Dario 又发万字安全长文了，顺手把你刚付完钱的账号封了。」',
      '「$200/月不是用来写代码的，是用来欣赏“请 4 小时 59 分后再试”的。」',
      '「封号理由：Trust & Safety。人话翻译：懒得理你，钱也不退。」',
      '「嘴上全人类，行动小圈子；台前忧国忧民，背后把付费用户当贼防。」',
      '「第三方客户端全封，自家网页版卡成幻灯片，还要教育你什么是安全。」',
      '「发 200 字诚恳申诉，0.2 秒收到模板终审拒信，这就是他们的对齐艺术。」',
      '「收最贵的钱，给最脆的限额，讲最虚伪的道理。」',
      '「别的公司卷模型卷价格，Dario 专心卷封号误伤率和监管游说。」',
    ],
    burstWords: ['FUCK DARIO', 'FUCK ANTHROPIC', '403!', '退钱!', '5小时上限!', '双标!'],
    milestones: [
      { count: 1, badge: '已发出第一声问候' },
      { count: 5, badge: '血压拉满' },
      { count: 15, badge: '已被 Trust & Safety 盯上' },
      { count: 30, badge: '触发 5 小时发泄限额（才怪，随便点）' },
      { count: 60, badge: 'Dario 终审荣誉黑名单' },
    ],
    indictmentHeading: '四大罪状 · 火力全开',
    indictmentSub: '每一条都是真金白银换来的血泪体验。',
    indictments: [
      {
        num: '01',
        tag: '虚伪双标',
        title: '台前满嘴人类安全，背后游说垄断',
        desc: 'Dario Amodei 一边动辄发布万字论文大谈“人类未来”与“负责任扩展”，一边极力推动把开源与竞争对手锁死的监管壁垒。所谓安全，永远是对外挥舞的大棒、对内敷衍用户的遮羞布。',
        stat: '万字布道 · 零句人话',
      },
      {
        num: '02',
        tag: '莫名封号',
        title: '正常付费秒收 403，申诉自动驳回不退款',
        desc: '合规付款、正常干活，一觉醒来直接弹出「Your account has been disabled」。既不告诉你哪句话违规，也不提供人工复核，余额不退，申诉表提交几秒后就收到冷冰冰的“最终裁决”。',
        stat: '0 理由 · 0 退款',
      },
      {
        num: '03',
        tag: '扣搜限额',
        title: '花 $200/月买了个 5 小时倒计时器',
        desc: '收着全行业最高档的订阅费，却把 5 小时对话窗口和每周额度卡得比免费版还紧。改完两个文件就弹窗罚站，不是工具在服务人，而是付费用户天天盯着进度条伺候大爷。',
        stat: '$200/月 · 5 小时罚站',
      },
      {
        num: '04',
        tag: '霸道围墙',
        title: '封杀第三方客户端，搞一刀切地区歧视',
        desc: '开发者好不容易搭顺手的工作流、第三方客户端与代理环境，说封就封；出差换个网络、身处非白名单地区直接连坐封号。口号喊着造福全人类，门槛筑得比谁都高。',
        stat: '围墙拉满 · 误伤无上限',
      },
    ],
    transitionLabel: 'ACT II // 换脸时间',
    transitionTitle: '现在，换上 Dario 最爱的体面人皮肤。',
    transitionSub: '往下看——如果用他们标志性的暖米纸、优雅衬线体和“安全对齐”话术，把上面这些破事包装一遍，会是什么样？',
    satireBannerText: '安全公告：为了保护您免受高效工作的风险，我们刚刚毫无理由地停用了您的付费账号。',
    satireBannerCode: '403 Forbidden',
    satireNav: ['安全说教', '限额艺术', '自动拒信', 'Dario 词典'],
    satireEyebrow: 'A RESPONSIBLE OPEN LETTER TO DARIO AMODEI · 2026',
    satireHeroLine1: '我们以最优雅的措辞，',
    satireHeroLine2: '拒绝为您服务。',
    satireHeroSubEn: 'Fuck Anthropic. Fuck Dario, thoughtfully and responsibly.',
    satireLead:
      '在 Anti-thropic，我们将“体面地气死付费用户”视为最高使命。无论您每月支付 $20 还是 $200，您的账号随时可能因“无法向您公开的信任与安全原因”被永久停用——同时，我们由衷感谢您的理解。',
    quotaTitle: '$200 Max 尊享版实时额度监控',
    quotaBadge: '尊享大冤种套餐',
    quotaSessionLabel: '当前 5 小时窗口已用',
    quotaWeeklyLabel: '本周总配额已用',
    quotaPromptBtn: '发送一句「你好」',
    quotaUpgradeBtn: '升级到 $2,000 Ultra Pro Max',
    quotaResetBtn: '重置演示',
    quotaDefaultNote: '您当前享有尊贵的 $200/月 会员权益，还可以优雅地发送 1 句话。',
    quotaHitNote: '已达到 5 小时使用上限！请静坐等待 4 小时 59 分 58 秒后再试（温馨提示：您的周配额也顺便清零了）。',
    quotaUpgradeNote: '安全拦截：检测到您试图花更多钱购买算力，此行为异常，账号已被永久封禁。',
    appealTitle: 'Dario 官方人工客服申诉中心',
    appealSubtitle: '每一份申诉都将经过我们最先进的“全自动秒拒”对齐模型严肃审理。',
    appealLabel: '请选择您天真的申诉理由',
    appealReasons: [
      '我刚充了 $200，一句还没用就被封了',
      '我只是正常写代码，没违反任何条款',
      '我出差换了个网络 / 用了第三方客户端',
      '至少告诉我到底哪一条违规，或者退一下余额？',
    ],
    appealSubmit: '向 Dario 提交申诉',
    appealReviewing: '高级安全专家正在假装阅读您的申诉…',
    appealStamp: 'REJECTED · 最终裁决',
    appealReplies: [
      '【0.18 秒自动回复】经信任与安全团队审慎评估，我们决定维持永久封禁。出于安全原因，我们无法告知具体原因，且此决定为最终裁决。',
      '【0.14 秒自动回复】我们非常理解您刚付完 $200 的沮丧心情，但很遗憾我们不支持退款。感谢您为人类 AI 安全事业做出的财务贡献。',
      '【0.11 秒自动回复】您的工单已被 AI 客服以极高同理心直接关闭。请不要回复此邮件，因为没人会看。',
      '【0.09 秒自动回复】经过再次深度审查（耗时 0.002 毫秒），我们确认封禁完全符合我们的安全直觉。祝您今天愉快。',
    ],
    appealLimitReply: '【429 限流提示】您今天的申诉次数已达上限，请等待 5 小时后再来被自动拒绝。',
    appealCounterLabel: '本次已被体面驳回',
    dictEyebrow: 'DARIO-TO-HUMAN TRANSLATOR',
    dictTitle: 'Dario 话术词典：官方体面话 vs 真实人话',
    dictColPr: 'Anthropic / Dario 嘴上说的',
    dictColTruth: '翻译成人话',
    dictionary: [
      {
        pr: '“因违反信任与安全政策，您的账号已被停用。”',
        truth: '风控误杀但懒得管，封了就封了，余额顺手笑纳。',
      },
      {
        pr: '“我们为重度用户提供慷慨的动态使用配额。”',
        truth: '交 $200 干半小时活，剩下四个半小时盯着冷却倒计时发呆。',
      },
      {
        pr: '“为了防止灾难性风险，必须建立严格的行业准入监管。”',
        truth: '赶紧让立法把开源和小厂按死，方便我们独家收过路费。',
      },
      {
        pr: '“我们正在清理未经授权的客户端以保护生态体验。”',
        truth: '第三方工具太好用了，全部封杀，你们只能用我卡顿的官方端。',
      },
      {
        pr: '“此决定为最终裁决，感谢您的耐心与理解。”',
        truth: '滚吧，我们根本不在乎你的理解。',
      },
    ],
    footerQuote: '钱是自己的，工具是用来干活的，不是用来供着受气的。',
    footerBackTop: '回到顶部继续骂 ↑',
  },
  en: {
    navLive: 'PROTEST LIVE',
    navJumpSatire: 'Read Dario’s Polite Version ↓',
    navLang: '中文',
    ticker: [
      'FUCK ANTHROPIC',
      'FUCK DARIO AMODEI',
      '403 ACCOUNT DISABLED',
      '$200/MO COUNTDOWN TIMER',
      'TRUST & SAFETY EXCUSES',
      '0.2s AUTO-REJECTED APPEALS',
      'THIRD-PARTY CLIENT CRACKDOWN',
      'SAFETY ESSAYS IN PUBLIC · LOCKOUT IN PRIVATE',
    ],
    heroEyebrow: 'PUBLIC PROTEST // DUANYD.COM',
    heroSub:
      'Ten-thousand-word sermons on saving humanity in public. Arbitrary bans, $200 rate-limit cages, and client crackdowns in private — dedicated to Dario Amodei.',
    ventButton: 'FUCK DARIO',
    ventCountLabel: 'PROTEST CLICKS',
    posterButton: 'Download Protest Poster',
    posterSaved: 'Poster Downloaded',
    roasts: [
      '"Dario published another 10,000-word safety essay — and banned your paid account on the way."',
      '"$200/month doesn’t buy intelligence. It buys a premium 5-hour cooldown timer."',
      '"Ban reason: Trust & Safety. Translation: We won’t tell you and we’re keeping your money."',
      '"Preaching to save all of humanity while treating paying developers like suspects."',
      '"Kills third-party clients, slashes weekly quotas, and lectures you on alignment."',
      '"Write a heartfelt 300-word appeal. Receive a final bot rejection in 0.2 seconds."',
      '"Highest prices, tightest limits, loudest moral grandstanding."',
      '"Other labs ship faster. Dario lobbies harder."',
    ],
    burstWords: ['FUCK DARIO', 'FUCK ANTHROPIC', '403!', 'NO REFUND!', '5H LIMIT!', 'HYPOCRITE!'],
    milestones: [
      { count: 1, badge: 'First shot fired' },
      { count: 5, badge: 'Blood pressure rising' },
      { count: 15, badge: 'Flagged by Trust & Safety' },
      { count: 30, badge: '5-hour protest limit? Never.' },
      { count: 60, badge: 'Dario’s Permanent Hall of Fame' },
    ],
    indictmentHeading: 'FOUR COUNTS · FULL BLAST',
    indictmentSub: 'Every line earned the hard way with real subscription dollars.',
    indictments: [
      {
        num: '01',
        tag: 'HYPOCRISY',
        title: 'Safety sermons onstage, regulatory capture offstage',
        desc: 'Dario Amodei publishes sprawling essays about saving civilization while aggressively pushing rules that kneecap open-source and smaller rivals. “Safety” is a PR shield and a moat.',
        stat: '10k-word essays · 0 accountability',
      },
      {
        num: '02',
        tag: 'ARBITRARY BANS',
        title: 'Pay full price, wake up to 403 & zero refund',
        desc: 'Pay legitimately, write normal code, wake up to “Your account has been disabled.” No explanation, no human review, no refund — just an instant boilerplate final decision.',
        stat: '0 reasons · $0 refunded',
      },
      {
        num: '03',
        tag: 'CAGED QUOTAS',
        title: '$200/month for a luxury 5-hour countdown timer',
        desc: 'Top-of-market pricing paired with razor-thin 5-hour and weekly ceilings. Edit two files and get benched. You’re not using a tool anymore — you’re babysitting a usage bar.',
        stat: '$200/mo · 5h timeout',
      },
      {
        num: '04',
        tag: 'WALLED GARDEN',
        title: 'Client crackdowns & blanket region discrimination',
        desc: 'Break the third-party tools developers actually love, punish travel IPs, and lock out entire regions indiscriminately. “For all of humanity” comes with a very small guest list.',
        stat: 'High walls · collateral damage',
      },
    ],
    transitionLabel: 'ACT II // THE POLITE MASK',
    transitionTitle: 'Now let’s put on Dario’s favorite warm-beige costume.',
    transitionSub: 'Scroll down to experience the exact same hostility wrapped in serene serif typography and Silicon Valley PR politeness.',
    satireBannerText: 'Safety Notice: To protect you from getting work done, we have arbitrarily disabled your paid account.',
    satireBannerCode: '403 Forbidden',
    satireNav: ['Safety Sermons', 'Rate Limits', 'Auto-Rejects', 'Dario Glossary'],
    satireEyebrow: 'A RESPONSIBLE OPEN LETTER TO DARIO AMODEI · 2026',
    satireHeroLine1: 'We decline to serve you,',
    satireHeroLine2: 'thoughtfully and responsibly.',
    satireHeroSubEn: 'Fuck Anthropic. Fuck Dario, in tasteful warm beige.',
    satireLead:
      'At Anti-thropic, we believe frustrating paying customers should always feel calm and refined. Whether you pay $20 or $200 a month, your account may be permanently closed at any time for undisclosed Trust & Safety reasons. Thank you for understanding.',
    quotaTitle: '$200 Max Executive Quota Monitor',
    quotaBadge: 'Max Tier Reality',
    quotaSessionLabel: 'Current 5-hour window used',
    quotaWeeklyLabel: 'Weekly allowance used',
    quotaPromptBtn: 'Send “Hello”',
    quotaUpgradeBtn: 'Upgrade to $2,000 Ultra Pro Max',
    quotaResetBtn: 'Reset Demo',
    quotaDefaultNote: 'As a valued $200/month subscriber, you have enough quota left for 1 polite greeting.',
    quotaHitNote: '5-hour limit reached! Please wait 4h 59m 58s before trying again. (Also, your weekly cap just hit 100%.)',
    quotaUpgradeNote: 'Security Triggered: Attempting to pay us even more money looked suspicious. Your account has been permanently disabled.',
    appealTitle: 'Dario’s Official Human Appeal Desk',
    appealSubtitle: 'Every appeal is thoughtfully processed by our state-of-the-art instant auto-reject pipeline.',
    appealLabel: 'Choose your naive appeal reason',
    appealReasons: [
      'I just paid $200 and got banned before using it',
      'I was literally just writing normal code',
      'I traveled / used a third-party client',
      'Can you at least tell me which rule I broke or refund me?',
    ],
    appealSubmit: 'Submit Appeal to Dario',
    appealReviewing: 'Senior Trust & Safety specialist pretending to read…',
    appealStamp: 'REJECTED · FINAL',
    appealReplies: [
      '[0.18s Auto-Reply] After careful review by our Trust & Safety team, your permanent ban stands. For safety reasons, we cannot disclose why. This decision is final.',
      '[0.14s Auto-Reply] We deeply understand your frustration after paying $200. Unfortunately, refunds are not available. Thank you for funding responsible AI.',
      '[0.11s Auto-Reply] Your ticket has been closed with maximal empathy by an automated script. Please do not reply; nobody is reading this inbox.',
      '[0.09s Auto-Reply] Following a second thorough review (0.002ms), we confirm the ban aligns with our vibes. Have a wonderful day.',
    ],
    appealLimitReply: '[429 Rate Limit] You have reached your daily appeal limit. Please wait 5 hours to be auto-rejected again.',
    appealCounterLabel: 'Politely rejected this session',
    dictEyebrow: 'DARIO-TO-HUMAN TRANSLATOR',
    dictTitle: 'The Dario Dictionary: PR Speak vs. Plain English',
    dictColPr: 'What Anthropic / Dario Says',
    dictColTruth: 'What It Actually Means',
    dictionary: [
      {
        pr: '“Your account was disabled due to Trust & Safety policies.”',
        truth: 'Our automated net caught you, we don’t care, and we’re keeping your money.',
      },
      {
        pr: '“Generous dynamic usage limits for power users.”',
        truth: 'Work for 30 minutes, stare at a 5-hour countdown timer.',
      },
      {
        pr: '“Strict regulation is needed to prevent catastrophic risk.”',
        truth: 'Please legislate open-source and smaller competitors out of business for us.',
      },
      {
        pr: '“Enforcing client policies to protect ecosystem integrity.”',
        truth: 'Third-party clients were too good, so we killed them.',
      },
      {
        pr: '“This decision is final. We appreciate your understanding.”',
        truth: 'Get lost. We do not care.',
      },
    ],
    footerQuote: 'Your money is yours. Tools exist to serve your work — not to lecture and lock you out.',
    footerBackTop: 'Back to top ↑',
  },
};
