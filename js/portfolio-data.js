// Each bilingual pair is [Chinese, English]. The first topic is the primary discipline.
const projects = [
  {
    id: 'pixel-forge', topics: 'game', cover: 'branding-pixel-forge-poster', crop: '70%',
    title: ["像素造物师","Pixel Forge"], meta: ["H5 · 动作 / 创作","H5 · Action & drawing"],
    intro: ["带上自己画的装备闯关，颜色决定元素，形状留给想象。","Draw your own gear. Shape is for expression, colour determines its element."],
    detail: ["我把外观和战斗规则拆开，让玩家自由绘制图案，再通过元素混色、地形反应和关前选装做战术选择。十个关卡串起创作、试用、战斗、强化和回到工坊的循环。","A ten-stage action prototype built around drawing and collecting your own pixel weapons. Weapon types, elemental mixes, terrain reactions, loadouts, rewards, and progression form a complete playable loop."],
    links: {"play":"games/pixel-forge/index.html","case":"cases/pixel-forge.html"}
  },
  {
    id: 'paper-days', topics: 'game', cover: 'paper-days-poster', crop: '53%',
    title: ["纸间小日子","Paper Days"], meta: ["Unity WebGL · 休闲","Unity WebGL · Casual"],
    intro: ["从报纸撕下一片红色，拼成番茄，贴进自己的手账。","Tear a scrap of red from a newspaper, make a tomato and keep it in a journal."],
    detail: ["我设计了五个拼贴主题，用 AI 辅助写代码和整理素材。试玩后，我取消了拼贴前手动整理纸片的步骤。现在撕下一片纸就能开始拼，也能随时回去补纸。收藏时保留越过轮廓的部分，比如番茄顶上伸出去的叶子。","I designed five collage themes and used AI to help with code and assets. After trying the first build, I removed the manual sorting step. A single scrap is enough to start a collage, and players can go back for more at any time. The journal keeps details that extend beyond the guide, like leaves on a tomato."],
    links: {"play":"games/paper-days/index.html","case":"cases/paper-days.html"}
  },
  {
    id: 'pawjong', topics: 'game', cover: 'images-poster',
    title: ["喵将对决","Pawjong"], meta: ["H5 · 卡牌对战","H5 · Card battle"],
    intro: ["八巡猫咪对决。现在凑对拿分，还是留一张牌等下一手？","Eight rounds, two cats. Score a pair now or save a tile for the next turn?"],
    detail: ["我把麻将的成组规则压缩成八巡对抗。对子、顺子、刻子和杠都能即时计分，抢牌让等待对手的时间也有决定可做。","A cat-themed card-battle prototype inspired by mahjong combinations. Across eight rounds, players build pairs, sequences, triplets, or quads, push score multipliers, and compete through a clear turn-based flow."],
    links: {"play":"games/pawjong/index.html","case":"cases/pawjong.html"}
  },
  {
    id: 'fgo', topics: 'research game', cover: 'fgo-saber-1', keywords: 'Fate/Grand Order 命运 冠位指定',
    title: ["FGO · 系统观察室","FGO · Systems Observatory"], meta: ["交互研究 · 角色养成","Interactive study · Progression"],
    intro: ["从职阶相性到好友支援，把八年的游玩观察做成交互实验。","Eight years of play, explored through class matchups, support and progression."],
    detail: ["我把手写笔记整理成可交互的专题。可以从职阶相性查到角色卡面，调整资源产出和升级消耗观察养成瓶颈，也能亲手走一遍好友支援流程。","Explore class affinity, real Servant art, two progression loops, an economy experiment and a hands-on friendship/support flow, developed from handwritten study notes."],
    links: {"study":"cases/fgo.html","support":"cases/fgo.html#support"}
  },
  {
    id: 'temple', topics: 'level', cover: 'cases-temple',
    title: ["荒寺夜钟：义庄疑案","Night Bell at the Temple"], meta: ["灰盒 · 任务设计","Greybox · Quest design"],
    intro: ["钟声既是线索，也会招来危险。你会走正门还是翻墙？","A bell is both a clue and a risk. Take the front gate or sneak over the wall?"],
    detail: ["以声音串联调查、机关与战斗风险的第三人称灰盒。包含动线、任务流程、敌人教学与终局选择的设计文档和完整录屏。","A third-person greybox connecting investigation, mechanisms and combat through sound, with flow documents and a full walkthrough."],
    links: {"case":"cases/temple.html","watch":"cases/temple.html#walkthrough"}
  },
  {
    id: 'planner', topics: 'research', cover: 'cases-planner-play',
    title: ["策划工作台","System Planner"], meta: ["Web · 设计工具","Web · Design tool"],
    intro: ["连起界面、状态和规则，在写需求时就能试走交互流程。","Link screens, states and rules, then try the interaction as you write the spec."],
    detail: ["把界面、页面状态、交互预览、脑图和系统说明组织在同一工作台中。提供浏览器体验、离线版与交互示例。","A workbench for screens, states, interaction previews, maps and specifications, with a browser app and offline download."],
    links: {"case":"cases/system-planner.html","tool":"tools/system-planner/index.html"}
  },
  {
    id: 'research', topics: 'research game', cover: 'cases-ganle-analysis',
    title: ["竞品与系统研究","Game Research"], meta: ["系统拆解 · 研究文档","Mechanics · Research"],
    intro: ["从一次消费决策出发，梳理商业化体验与系统规则。","Trace a purchase decision back to the interface and the rules behind it."],
    detail: ["两份商业化体验分析、三份系统拆解稿及脑图材料，展示从玩家体验到界面状态和规则文档的整理过程。","Two monetization analyses, three system studies and maps connect player experience to interface states and documented rules."],
    links: {"docs":"cases/research.html"}
  },
  {
    id: 'nihongo', topics: 'game', cover: 'hero-PixelNihongoImg1',
    title: ["Pixel Nihongo","Pixel Nihongo"], meta: ["Unity · Aseprite","Unity · Aseprite"],
    intro: ["日语动词变形成为回合指令，发音练习也能融入冒险。","Conjugate verbs in turn-based battles and practise Japanese as you explore."],
    detail: ["本科毕设单人 demo，从《巴别塔圣歌》和《歧路旅人》中汲取灵感，尝试将 HD-2D 像素视觉、日语动词变式战斗、词汇学习、语音识别发音练习与文化语境整合成可玩的学习体验。","A solo undergraduate demo inspired by Chants of Sennaar and Octopath Traveler. It combines HD-2D pixel visuals, Japanese verb-conjugation combat, vocabulary learning, speech-recognition pronunciation practice, and cultural context."],
    links: {"watch":"https://www.bilibili.com/video/BV16ZV1z7EMt/"}
  },
  {
    id: 'maze', topics: 'level game', cover: 'game-prototype-PygameBattleImg',
    title: ["心灵迷宫","Mind Maze"], meta: ["团队项目 · 像素解谜","Team project · Pixel puzzles"],
    intro: ["把心理隐喻变成玩家能读懂的两个 Boss 关卡。","Translate psychological metaphors into two readable boss encounters."],
    detail: ["Team NaN 开发的 2D 像素艺术解谜平台游戏，通过隐喻性 Boss 战探索心理主题。我负责两个战斗关卡设计与执行，包括 Boss 形态、攻击方式、素材收集和制作。","A 2D pixel puzzle platformer about psychological metaphors. I designed and executed two boss-combat levels, including boss forms, attack patterns, and asset collection/production."],
    links: {"repo":"https://github.com/GRUUIS/Mind_Maze_NaN","notes":"docs/legacy/mind-maze-README.md"}
  },
  {
    id: 'ink', topics: 'game level', poster: 'INK / MOVE', keywords: 'Splatoon 斯普拉遁',
    title: ["墨水移动实验","Ink Movement Study"], meta: ["Unity · 机制原型","Unity · Movement"],
    intro: ["同一片墨水，如何串起涂地、游动和攀墙三种动作？","How can ink on a surface connect painting, swimming and climbing?"],
    detail: ["围绕射击涂地、己方墨水游动与墙面移动探索状态关系和可调参数。当前为机制验证，视觉和任意曲面支持仍有局限。","Explores shooting, friendly-ink swimming and wall movement through state relationships and tunable parameters. Visual quality and arbitrary surfaces remain limited."],
    links: {"repo":"https://github.com/GRUUIS/SplatoonInkPrototype","notes":"docs/legacy/ink-prototype-README.md"}
  },
  {
    id: 'routes', topics: 'level research', poster: 'ROUTE STUDIES',
    title: ["斯普拉遁与燕云十六声","Splatoon 3 & Where Winds Meet"], meta: ["UE · 关卡拆解","UE · Level analysis"],
    intro: ["对照竞技地图与开放世界任务，观察空间怎样引导行动。","Compare the routes players follow in a competitive arena and an open world."],
    detail: ["按比例用 UE 白盒复刻 Splatoon 3 的 MakoMart 地图，分析地图热点和玩家动线；同时对《燕云十六声》碧波垂钓关卡做意象模型、核心玩法、交互和体验流程分析。","Recreated Splatoon 3's MakoMart as a UE whitebox by scale, then analyzed hotspots and player routes. Also analyzed Where Winds Meet's fishing level through imagery, core mechanics, interaction, and experience flow."],
    links: {"splatoon":"https://pan.baidu.com/s/178dRfyfwGRwc8-HICsnGJA?pwd=hfhs","winds":"https://pan.baidu.com/s/15ho91VyAg4CP5W9r96s5FQ?pwd=nvf4"}
  },
  {
    id: 'porcelain', topics: 'xr', cover: 'vr-VR_Unity_VolunteerRelated_00',
    title: ["广彩瓷器 VR","Cantonese Porcelain VR"], meta: ["Unity · Meta SDK","Unity · Meta SDK"],
    intro: ["在虚拟空间中连接双手、角色动作与键盘输入。","Bring hand tracking, avatars and text input into the same virtual space."],
    detail: ["Unity VR 项目协作，主要使用 Meta SDK 制作虚拟键盘输入、虚拟角色、MR手部追踪模型更换与骨骼绑定，并参与 API 接入。","Unity VR collaboration using Meta SDK for virtual keyboard input, character setup, MR hand-tracking model replacement, rigging, and API integration."],
    links: {"repo":"https://github.com/GRUUIS/UnityVRDevelopment"}
  },
  {
    id: 'philosophy', topics: 'xr game', cover: 'ue-VR_pianoKeys',
    title: ["PhilosopherVR","PhilosopherVR"], meta: ["UE · OpenXR","UE · OpenXR"],
    intro: ["让琴键以声音、文字和手柄振动回应玩家的每次触碰。","Make each piano key respond with sound, text and controller feedback."],
    detail: ["硕士阶段毕业设计。负责 UE Blueprint VR 交互逻辑，包括钢琴按钮、检查对错、播放音频、显示文本、手柄震动、奖杯拾取提示和 Dynamic Material Instance 应用。","Master-stage graduation project. I build UE Blueprint logic for VR interactions including piano buttons, correctness checks, audio playback, text display, controller vibration, trophy prompts, and dynamic material instances."],
    links: {"repo":"https://github.com/GRUUIS/PhilosophyVR_544"}
  },
  {
    id: 'winning', topics: 'level game', poster: 'WINNING ONCE',
    title: ["赢了一把","Winning Once"], meta: ["Game Jam · 概念设计","Game Jam · Concept"],
    intro: ["深夜弹珠厅里，赢下更多筹码就真的能离开吗？","Will one more win really get you out of the late-night pachinko hall?"],
    detail: ["Game Jam 单人开发概念，10-15分钟第一人称解谜 / 资源管理 / 叙事压力关卡。表层目标是赚够筹码打开出口，真实目标是识别“赢钱诱导”，保留现实资源并找到非赌博出口。","A 10-15 minute first-person puzzle/resource-management level set in a late-night pachinko hall. The surface goal is to earn chips and open the exit; the real goal is to recognize the win-induced trap, keep real resources, and find a non-gambling exit."],
    links: {}
  },
  {
    id: 'ethics', topics: 'research', poster: 'AI × AI',
    title: ["AI 辩论场","Ethics Arena"], meta: ["Next.js · Vertex AI","Next.js · Vertex AI"],
    intro: ["给智能体同一份证据，观察论点和立场怎样变化。","Give agents the same evidence and watch their positions change."],
    detail: ["围绕道德与伦理困境构建的多智能体辩论聊天室原型。系统支持证据搜索、URL/PDF/图片材料导入、基于嵌入的证据排序与论点相似度分析，并提供陪审团、裁判、立场迁移和赛后复盘等辩论模式；模型层可配置 Vertex AI Express Mode 或 OpenRouter。","A multi-agent debate chatroom prototype for moral and ethical dilemmas. It supports evidence search, URL/PDF/image ingestion, embedding-based evidence ranking and claim similarity, plus jury, judge, stance-shift, and postmortem debate modes. The configurable model layer works with Vertex AI Express Mode or OpenRouter."],
    links: {"repo":"https://github.com/GRUUIS/AIDebates"}
  },
  {
    id: 'millennium', topics: 'level', poster: 'MILLENNIUM',
    title: ["千禧年","Millennium"], meta: ["UE · Sequencer","UE · Sequencer"],
    intro: ["用场景、粒子与镜头调度练习实时短片制作。","A real-time short exploring set dressing, particles and camera movement."],
    detail: ["负责关卡搭建、蓝图设置、Niagara效果制作和 Sequencer 相机移动，练习面向短片流程的 UE 场景制作。","Level dressing, Blueprint setup, Niagara effects, and Sequencer camera movement for an Unreal Engine short-film workflow."],
    links: {}
  }
];
