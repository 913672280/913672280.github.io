export const profile = {
  name: "杨杰添",
  nickname: "Torian",
  romanName: "YANG JIETIAN",
  email: "18938305709@163.com",
  description: "杨杰添的个人网站，记录 AI 内容创作、个人 AI 助理与工具实践。",
  intro:
    "目前主要在做 AI 内容创作，也在搭建自己的个人 AI 助理。这里记录我正在尝试的方向，以及一步步做出来的东西。",
  about: [
    "你好，我是 Torian。目前主要在探索 AI 自媒体，从选题、脚本到画面与剪辑，逐步把想法做成具体的内容。",
    "我也在建设自己的个人 AI 助理：把真实资料和上下文整理起来，让工具能够接着已有的工作继续往前走。",
    "此前有采购与供应链相关工作经历，也参与过活动组织和留学服务渠道实践。",
    "这个网站先用来整理我的实践。仍在探索的部分会如实标注，后续再补充具体作品与复盘。",
  ],
};
export const projects = [
  {
    slug: "ai-content",
    index: "01",
    title: "AI 内容创作",
    category: "内容实践 · 进行中",
    description:
      "围绕 AI 视频与自媒体内容，练习选题、脚本、画面制作和剪辑，把创作过程中的尝试逐步积累下来。",
    detail:
      "目前的主要探索方向。从脚本到画面与剪辑，持续打磨具体作品与制作流程，逐步整理过程记录。",
    tags: ["视频脚本", "AI 画面", "剪辑实践"],
  },
  {
    slug: "personal-assistant",
    index: "02",
    title: "个人 AI 助理",
    category: "工具实践 · 建设中",
    description:
      "基于真实资料整理个人上下文，让不同任务能够找到已有信息，减少重复说明背景。",
    detail:
      "已有本地资料入口、分类索引与上下文记录。持续核对资料来源，区分本人确认的事实、历史计划和工具建议。",
    tags: ["上下文整理", "资料索引", "工作流"],
  },
  {
    slug: "personal-site",
    index: "03",
    title: "这个个人网站",
    category: "个人项目 · 初版",
    description:
      "把个人介绍和正在做的实践放到同一个地方，让内容有一个可以持续更新的入口。",
    detail:
      "使用 Next.js 与 TypeScript 搭建，适配手机与深浅主题，保留星空背景与胶囊导航。网站仍在逐步完善。",
    tags: ["个人网站", "Next.js", "持续更新"],
  },
];
export const articles: { title: string; href: string }[] = [];
export const navigation = [
  { label: "首页", href: "/" },
  { label: "关于我", href: "/about" },
  { label: "项目", href: "/projects" },
  ...(articles.length ? [{ label: "文章", href: "/articles" }] : []),
  { label: "联系", href: "/contact" },
];
