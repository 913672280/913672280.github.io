# 杨杰添 · 个人网站

记录 AI 内容创作、个人 AI 助理与工具实践。

- 网站目标地址：https://913672280.github.io/
- 仓库目标地址：https://github.com/913672280/913672280.github.io
- 页面：首页、关于我、项目、联系。暂无文章，文章入口隐藏。
- 公开邮箱：18938305709@163.com

## 开发与检查

```powershell
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
```

默认本地预览：http://localhost:3000 。生产预览使用 `npm run start`。

## 发布 GitHub Pages

GitHub 仓库 Settings → Pages 的 Source 选择 GitHub Actions。

`.github/workflows/deploy-pages.yml` 在 main 更新后检查并导出静态网站，再部署 GitHub Pages。首次发布前需确认该仓库存在且已启用 Pages。

本地验证 Pages 版本：

```powershell
$env:STATIC_EXPORT = '1'
$env:NEXT_PUBLIC_SITE_URL = 'https://913672280.github.io'
npm run build
```

静态产物位于 out/；该目录不提交到源码仓库。静态发布不依赖服务端图片优化。完成后清除上述环境变量，即可继续使用正常的 Next.js 开发和生产预览。

## 后续修改与同步

先本地修改和验证，展示具体变化；经杨杰添同意该批变更后，才提交并推送 GitHub。推送 main 会自动更新网站。不得设置未经确认的自动推送或定时同步。

- 个人介绍、项目和导航：lib/site-content.ts
- 页面标题和分享信息：lib/metadata.ts
- 页面：app/ 下各 page.tsx
- 共用展示组件：components/personal/site-sections.tsx
- 星空背景：components/backgrounds/galaxy.tsx
- 导航：components/navigation/pill-nav.tsx
- 协作要求：AGENTS.md

自有域名尚未注册。确定域名并完成 DNS 绑定后，再统一修改发布环境的 NEXT_PUBLIC_SITE_URL。不要把候选域名当成已拥有的域名。

## 来源

基于 DavidHDev/rbp-portfolio 的个人网站模板完成个性化修改；Galaxy 和 Pill Nav 来自用户选定的 React Bits 组件。保留原作者及相关组件的权益，不将原模板作为独立模板销售或分发。
