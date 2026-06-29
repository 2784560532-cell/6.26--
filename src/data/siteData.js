export const siteData = {
  brand: 'XIAO NAO FU®',
  hero: {
    eyebrow: 'INDEPENDENT DESIGN STUDIO · SHENZHEN',
    title: ['把复杂的商业问题，', '设计成清晰的视觉答案。'],
    note: 'UI / IP / BRAND / MOTION',
    // 替换此路径即可更新首屏视频；建议使用 10—20 秒、无声、循环衔接自然的 MP4。
    videoUrl: '/media/hero-motion.mp4',
  },
  profile: {
    label: 'ABOUT / 01',
    title: '我们在秩序里，\n制造一点惊喜。',
    paragraphs: [
      '小脑府是一支扎根深圳的独立设计团队。主创拥有腾讯大厂 UI 视觉经验，2021 年起以工作室形态，为游戏、互联网、餐饮、政企文旅与教育科技客户提供一站式视觉解决方案。',
      '我们把大厂的标准化设计方法，和小团队的灵活、敏捷结合起来——从界面系统到 3D 卡通 IP，从品牌识别到动态包装，让创意最终落到真实的产品与生意里。',
    ],
    stats: [
      { value: '13', unit: 'YEARS', label: '视觉设计深耕' },
      { value: '677', unit: 'W+', label: '平台累计人气' },
      { value: '4.3', unit: 'W+', label: '精准行业粉丝' },
      { value: '03', unit: 'LINES', label: '成熟业务主线' },
    ],
    contact: [
      ['BASE', 'Shenzhen · China'],
      ['BUSINESS', 'caixin410628210'],
      ['CHANNEL', 'ZCOOL / Behance / Dribbble'],
    ],
  },
}

export const projects = [
  {
    slug: 'head-ip-character',
    index: '01',
    title: '二爷 IP 形象',
    subtitle: '3D CHARACTER DESIGN',
    tags: ['IP 形象', '3D 渲染', '角色设定'],
    image: '/images/work-head-ip.png',
    accent: '#161817',
    intro: '以鲜明的黑、红、橙配色与街头喷绘元素，塑造兼具潮流态度和辨识度的 3D IP 角色。',
  },
  {
    slug: 'tomato-cat',
    index: '02',
    title: '番茄喵品牌吉祥物',
    subtitle: 'BRAND MASCOT',
    tags: ['吉祥物', '品牌全案', '3D IP'],
    image: '/images/work-tomato-cat.png',
    accent: '#f2f2f2',
    intro: '从“反差感”与“生命力”的碰撞出发，用黑猫的独立酷感和番茄的鲜活热情建立品牌记忆点。',
  },
  {
    slug: 'an-ip-character',
    index: '03',
    title: '小安 IP 形象',
    subtitle: '3D CHARACTER DESIGN',
    tags: ['IP 形象', 'AI 分身', '3D 视觉'],
    image: '/images/work-an-ip.png',
    accent: '#222322',
    intro: '将交通安全标识转译为亲切的角色语言，让功能符号拥有温度、动作感与持续延展的故事空间。',
  },
  {
    slug: 'chicken-with-scallions',
    index: '04',
    title: '葱与鸡潮玩 IP',
    subtitle: 'TRENDY IP DESIGN',
    tags: ['潮玩角色', 'IP 设定', '衍生设计'],
    image: '/images/work-chicken-scallions.png',
    accent: '#111811',
    intro: '将植物的清新生机和禽类的萌酷个性结合，打造兼具治愈感、潮流感和周边潜力的原创 IP。',
  },
  {
    slug: 'happy-english',
    index: '05',
    title: '快乐学英语 AI + UI',
    subtitle: 'EDTECH EXPERIENCE',
    tags: ['AI 产品', '教育 UI', '3D 角色'],
    image: '/images/work-happy-english.png',
    accent: '#ff527c',
    intro: '以高饱和粉色和亲和力 3D 角色，为儿童英语学习产品建立轻松、快乐、易于进入的体验氛围。',
  },
  {
    slug: 'vic-sports-ui',
    index: '06',
    title: 'VIC 体育赛事 UI',
    subtitle: 'SPORTS APP UI',
    tags: ['APP UI', '赛事体验', '3D IP'],
    image: '/images/work-vic-ui.png',
    accent: '#e8f6ff',
    intro: '围绕年轻运动社群打造高动势赛事界面，用角色、场景与明快色彩强化参与感和竞技氛围。',
  },
  {
    slug: 'ostrich-badminton',
    index: '07',
    title: '鸵鸟羽毛球 IP',
    subtitle: 'SPORTS IP SYSTEM',
    tags: ['运动 IP', '角色矩阵', '视觉系统'],
    image: '/images/work-badminton.png',
    accent: '#ecf7ff',
    intro: '提取鸵鸟敏捷、爆发与坚韧的特质，延展出覆盖多种运动场景的角色矩阵和视觉符号。',
  },
]

export const capabilities = [
  { no: '01', icon: 'PanelsTopLeft', title: 'UI / UX 设计', en: 'DIGITAL PRODUCT', text: 'APP、小程序、H5、游戏与后台系统，从交互框架到组件规范完整落地。' },
  { no: '02', icon: 'Box', title: 'IP 形象设计', en: 'CHARACTER & 3D', text: '2D 人设、3D 潮玩、三视图、表情动作与衍生品的一站式角色开发。' },
  { no: '03', icon: 'Scan', title: '品牌视觉全案', en: 'BRAND IDENTITY', text: '品牌策略、Logo、VI、包装及线下物料，建立可识别、可延展的品牌资产。' },
  { no: '04', icon: 'Orbit', title: '动态与 AI 视觉', en: 'MOTION & AI', text: '交互动效、角色短片、活动包装与规范化 AI 商业视觉生产流程。' },
]
