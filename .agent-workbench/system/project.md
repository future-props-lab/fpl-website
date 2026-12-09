# 官网与文档的独立维护

官网用 Next.js，自由编排产品首页。文档用 Next.js + Fumadocs，复用文档布局、搜索、MDX 与版本切换。两个仓库分别维护锁文件与静态构建，可以分别绑定主域名和文档子域名。

两边使用一致的系统字体、绿色品牌色（`#326d5b`）与留白风格；未创建共享源码包，避免建立不必要的发布耦合。跨站连接通过构建时环境变量配置。

框架调研对比（2026-12-03）：

| 框架 | 对本项目的适用点 |
| --- | --- |
| [Fumadocs](https://fumadocs.dev/docs/next) | 已选择；React 组件、灵活主题、文档搜索与 MDX，适合与定制官网保持一致风格 |
| [Docusaurus](https://docusaurus.io/docs) | 备选；完整文档站及内置版本快照命令 |
| [Astro Starlight](https://starlight.astro.build/) | 备选；面向内容的文档站，也支持自定义官网页面 |

官网内容来自公开产品说明，真实 API 和业务契约仍归提供方。源码维护于公开仓库 [future-props-lab/fpl-website](https://github.com/future-props-lab/fpl-website)，域名及正式部署目标尚未配置。
