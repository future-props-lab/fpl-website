# 未来道具研究所 · 官方网站

独立 Next.js 官网，介绍项目、展示六个工坊，并连接独立的 Fumadocs 文档站。两个仓库没有源码或运行时依赖。

## 本地开发

需要 Node.js 22+ 和 pnpm 12.15.0。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

官网地址为 http://localhost:4321，文档入口默认指向 http://localhost:4322。

```sh
pnpm check
pnpm build
pnpm preview
```

`out/` 为独立静态产物，可交给任意支持目录索引的静态托管服务。

## 内容与配置

- `app/page.tsx`：官网首页。
- `app/globals.css`、`src/styles/tokens.css`：布局与品牌样式。
- `src/data/workshops.json`：六工坊介绍及源码链接。
- `public/images/`：独立保存的工坊插画，不依赖相邻目录。

本地配置可参考 `.env.example` 创建 `.env.local`；部署前设置真实的 `NEXT_PUBLIC_SITE_URL` 与 `NEXT_PUBLIC_DOCS_URL` 后重新构建。默认 localhost 仅用于本地预览。

## 内容来源

文案依据 FPL 工作区及六工坊公开 README；插画取自工作区 `docs/images/readme/`，来源说明见[展示素材文档](https://github.com/future-props-lab/fpl-workspace/blob/main/docs/readme-media.md)。

源码维护于公开仓库 [future-props-lab/fpl-website](https://github.com/future-props-lab/fpl-website)，静态网站尚未部署。框架选择与部署边界见 [项目说明](.agent-workbench/system/project.md)。


目录与文件归档说明见[目录导航](.agent-workbench/structure.md)。
