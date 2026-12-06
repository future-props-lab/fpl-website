# fpl-website

本仓库维护未来道具研究所官方网站，使用 Next.js 静态导出。

- 官网负责品牌介绍、工坊展示和官方文档入口；使用指南归独立 `fpl-docs` 仓库。
- 内容依据提供方公开 README 和文档；不把候选能力写成已发布能力。
- 独立安装和构建，不引用相邻仓库源码。跨站地址用 `NEXT_PUBLIC_DOCS_URL` 配置。
- 默认在 `main` 工作，保留已有改动；提交、推送、部署按用户授权执行。
- 交付前运行 `pnpm check` 和 `pnpm build`，页面变更检查窄屏与主要链接。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

- 目录与开发管理材料见[目录导航](.agent-workbench/structure.md)。
