# 未来道具研究所 · 官方网站

独立 Next.js 官网，介绍项目、展示六个工坊，并连接独立的 Fumadocs 文档站。两个仓库没有源码或运行时依赖。

## 本地开发

需要 Node.js 22.6+ 和 pnpm 12.15.0。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

官网地址为 http://localhost:4321，文档入口默认指向 http://localhost:4322。

```sh
pnpm check
pnpm build:local
pnpm preview
```

`pnpm check` 会检查工坊标识、图标、插画和链接。`pnpm build:local` 生成本地预览产物，允许文档地址指向本机。

本站的 `build:local` 只选择本机跨站地址配置，不启用六工坊的本机品牌或个人 Amadeus 形象。官网使用本仓库保存的图标与展示插画；工坊品牌和截图来源的核对见[联合开发指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/workspace.mdx#核对本机品牌与截图来源)，由各工坊声明所需素材的构建边界见[工坊构建指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/design/core/features/workshop-build.mdx)。

安装使用本仓库的锁文件，并核对 `pnpm-workspace.yaml` 的 `allowBuilds`。含安装脚本的依赖升级时，应检查许可是否覆盖已选版本，再冻结安装和重新构建；不要为跳过失败而放开所有依赖脚本。官网不运行工坊的专用 Python 引擎，相关独立环境准备见[联合开发指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/workspace.mdx)。 工坊共享 UI 修改后，另按[本机依赖刷新指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/workspace.mdx#刷新本机共享依赖)核对已安装的文件依赖快照；正式步骤以 [Core 提供方说明](https://github.com/future-props-lab/fpl-core/blob/main/packages/js/runtime/workshop-build/README.md#本地文件依赖快照)为准。

联合开发控制器更新后，已运行的旧进程不会自动加载新源码。先保存工坊改动并正常退出，再启动新版本；启动中的停止冲突需核对结果后重试，不能当作已经停止。步骤见[联合开发控制器说明](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/workspace.mdx#重启联合开发控制器)，公共机制与停止边界以 [Core 桌面开发控制器说明](https://github.com/future-props-lab/fpl-core/blob/main/packages/js/runtime/desktop/README.md)为准。

联合开发指南也说明工作区的架构报告与基线比较。该命令仅报告重复候选和静态导入边界变化，不设置阻断，不代表本站启用了 CI 门禁；前端相同文件候选不能当作运行时调用图，仍需分别验证站点链接与构建。

源码桌面窗口未打开时，按[启动失败核对说明](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/workspace.mdx#区分桌面启动失败与应用停止)检查错误、日志与工坊状态，不把清理完成当作启动成功或服务已停止。日志资源边界以 [Core 提供方说明](https://github.com/future-props-lab/fpl-core/blob/main/packages/js/runtime/desktop/README.md#源码桌面启动日志)为准。

DSH 工具接入的[操作说明职责](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/design/core/integrations/dsh-generation.mdx#运行时操作说明的职责)区分 Core 纯函数与宿主：公共步骤只整理已选操作的 schema 引用，本地规范、操作选择和授权仍由宿主负责。正式入口以 [Core 提供方说明](https://github.com/future-props-lab/fpl-core/blob/main/README.md#运行时操作说明)为准，不把说明生成视为工具执行或新增产品能力。

连接器的[就绪与卸载指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/design/core/integrations/dsh-generation.mdx#连接器的就绪与卸载)说明公共探测和各工坊工具、仪表及授权的分工；卸载连接器不会停止工坊，正式机制以 [Core 就绪观察说明](https://github.com/future-props-lab/fpl-core/blob/main/packages/js/runtime/dsh/README.md#应用就绪观察)为准。

剪辑的[片段头尾转场](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/video-editor.mdx#调整片段头尾的转场)与[位置和批量缩放指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/video-editor.mdx#核对片段位置与批量缩放)说明各自编辑入口，正式行为见[转场说明](https://github.com/future-props-lab/video-editor/blob/main/docs/usage-and-maintenance.md#片段头尾转场)、[初始变换说明](https://github.com/future-props-lab/video-editor/blob/main/docs/usage-and-maintenance.md#片段的初始位置与变换)及[时间对齐与末尾接续说明](https://github.com/future-props-lab/video-editor/blob/main/docs/usage-and-maintenance.md#时间对齐与末尾接续)。长素材或多轨工程按[长素材与60 FPS核对指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/video-editor.mdx#核对长素材与60-fps工程)分别核对源素材、工程帧率与输出规格，部分范围的成片检查只覆盖对应范围，详见[提供方说明](https://github.com/future-props-lab/video-editor/blob/main/docs/usage-and-maintenance.md#核对长素材与60-fps工程)。短片段和空工程按[预览核对指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/video-editor.mdx#核对短片段与空工程预览)区分时间尺显示范围与真实内容时长，并检查静音、暂停和拖动后的声音，正式边界见[提供方预览说明](https://github.com/future-props-lab/video-editor/blob/main/docs/usage-and-maintenance.md#核对短片段与空工程预览)。切换素材或重新打开工程时，按[预览音源核对指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/video-editor.mdx#切换预览音源并重新打开工程)检查暂停、静音和重新试听；成片结果未确认时先查原任务，具体步骤见[提供方说明](https://github.com/future-props-lab/video-editor/blob/main/docs/usage-and-maintenance.md#切换预览音源并重新打开工程)。共享素材选择器的[关闭职责](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/design/core/features/file-picker.mdx#由宿主关闭素材选择器)区分当前选择器与应用窗口的生命周期，具体接口见 [Core 提供方说明](https://github.com/future-props-lab/fpl-core/blob/main/packages/js/design/file-picker/README.md#选择器的关闭回调)。

Galgame 的[独立对白头像指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/galgame-workshop.mdx#为表情设置独立对白头像)说明表情的头像来源、已有图片选择和保存后核对，不把对白头像与舞台立绘混用。具体行为以 [Galgame 提供方说明](https://github.com/future-props-lab/galgame-workshop/blob/main/docs/usage-and-maintenance.md#角色表情的独立对白头像)为准。

思绪的[多维表筛选与条件填色指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/thought-workshop.mdx#设置多维表筛选与条件填色)说明按字段选择条件和保存后核对；Galgame 的[声音指令指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/galgame-workshop.mdx#设置声音指令的淡入与淡出)说明播放淡入与停止淡出的编辑入口。字段和时长规则分别以[思绪](https://github.com/future-props-lab/thought-workshop/blob/main/docs/usage-and-maintenance.md#多维表的筛选与填色条件)、[Galgame 提供方说明](https://github.com/future-props-lab/galgame-workshop/blob/main/docs/usage-and-maintenance.md#声音指令的淡入与淡出)为准。

录音任务切换时按[加载状态指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/audio-annotation.mdx#切换录音并核对加载状态)核对当前录音；Galgame 的[音频读取重试指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/galgame-workshop.mdx#音频读取失败后的显式重试)区分已有素材重播与配音生成；演示的[SVG 读取指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/presentation-workshop.mdx#svg-读取以最新选择为准)说明最新选择、预览与确认导入的顺序。正式行为分别以[录音](https://github.com/future-props-lab/audio-annotation/blob/main/docs/usage-and-maintenance.md#切换录音并核对加载状态)、[Galgame](https://github.com/future-props-lab/galgame-workshop/blob/main/docs/usage-and-maintenance.md#音频读取失败后的显式重试)及[演示提供方说明](https://github.com/future-props-lab/presentation-workshop/blob/main/docs/usage-and-maintenance.md#svg-读取以最新选择为准)为准。

运行库去重与退役前，按[公开入口消费者核对说明](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/workspace.mdx#退役前核对公开入口的消费者)检查实际分发和包外使用范围。现有存储与交接入口以 [Core 提供方说明](https://github.com/future-props-lab/fpl-core/blob/main/packages/js/runtime/desktop/README.md#公开存储与交接入口)为准，不以仓内缺少生产引用推断公开接口已经退役。

验收交付分别说明自动通过、证据齐全和人工认可。工作区的[验收人工审阅指南](https://github.com/EmiyaredA/fpl-workspace/blob/main/docs/acceptance-review.md)说明如何导出清单并核对逐项证据；导出不修改 `review` 状态，也不代表正式发布。实际证据保留在工作区 `.local/`，不随公开指南发布。

## 生产构建

在托管平台或 `.env.production.local` 设置实际的 `NEXT_PUBLIC_SITE_URL` 与 `NEXT_PUBLIC_DOCS_URL`，再运行 `pnpm build`。文档地址填写站点根地址，若有部署子路径请保留，无需追加 `/docs/current/`。缺少文档地址、使用本机地址或附带凭据、查询参数、锚点时，生产构建会失败。

`out/` 为独立静态产物，地址变更后需重新构建。

源码更新、静态导出验证和对外部署分别记录。修改开发说明不代表新的正式安装包已发布；历史冻结参考也不能代替当前运行依赖的核对。

## 内容与配置

- `app/page.tsx`：官网首页。
- `app/globals.css`、`src/styles/tokens.css`：布局与品牌样式。
- `src/data/workshops.json`：六工坊介绍、图标名称及源码链接。
- `src/catalog.ts`：文档路径、工坊卡片数据与可选图标。
- `public/images/`：独立保存的工坊插画，不依赖相邻目录。

本地配置可参考 `.env.example` 创建 `.env.development.local`。

剪辑预览的[音频资源重放维护入口](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/video-components.mdx#预览音频资源重放)说明开发模式重放与实际卸载的边界，正式实现与回归由[剪辑提供方](https://github.com/future-props-lab/video-editor/blob/main/docs/preview-audio.md)维护。

Core 的[模型调用日志开发入口](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/core-components.mdx#模型调用日志的展示模型)链接提供方私有展示模型与回归依据，供维护详情页时核对显示行为。

思绪编辑器的[剪贴板图片编码维护入口](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/thought-components.mdx#剪贴板图片编码边界)区分字节转换与粘贴上传，具体范围见[提供方说明](https://github.com/future-props-lab/thought-workshop/blob/main/docs/clipboard-images.md)。

演示工坊的 [SVG 保存与导出指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/presentation-workshop.mdx#svg-导入后的保存与导出)说明确认导入、保存刷新与文稿/静态画面交付，具体能力以[提供方文档](https://github.com/future-props-lab/presentation-workshop/blob/main/docs/usage-and-maintenance.md#svg-导入后的保存与导出)为准。

演示工坊的[文稿包跨工作区指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/presentation-workshop.mdx#文稿包跨工作区与-svg-检查)说明素材交付和渐变、蒙版检查；剪辑工坊的[保存失败处理](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/video-editor.mdx#保存失败时返回编辑)说明返回编辑与明确放弃的区别。桌面源码入口与正式安装包按[快速开始](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/guides/quick-start.mdx)分别核对。

桌面恢复请先核对[剪辑已保存版本与多窗口提示](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/video-editor.mdx#异常退出后核对已保存版本)；联动开发可查[原生媒体工具隔离验收](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/core-components.mdx#原生媒体工具的隔离验收)，执行结果与人工审阅分别记录。

桌面共用说明已由 [Core 保存与任务恢复边界](https://github.com/future-props-lab/fpl-core/blob/main/docs/desktop-lifecycle.md)集中维护；[开发指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/core-components.mdx#保存屏障与任务恢复的边界)链接当前源码和回归，保存确认与任务完成分别核对。

联动维护可从[验收输入与临时目录](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/core-components.mdx#验收输入与临时目录)核对提交快照、工作树、构建和候选包回执的边界；自动执行与人工认可分别记录。

## 内容来源

文案依据 FPL 工作区及六工坊公开 README。插画取自工作区 `docs/images/readme/`，来源说明见[展示素材文档](https://github.com/EmiyaredA/fpl-workspace/blob/main/docs/readme-media.md)。

源码维护于公开仓库 [future-props-lab/fpl-website](https://github.com/future-props-lab/fpl-website)，静态网站尚未部署。框架选择与部署边界见 [项目说明](.agent-workbench/system/project.md)。


目录与文件归档说明见[目录导航](.agent-workbench/structure.md)。

Galgame 的[切换素材试听指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/galgame-workshop.mdx#切换素材试听并核对状态)说明资源详情中的试听、暂停及切换后的状态核对；正式行为以[提供方说明](https://github.com/future-props-lab/galgame-workshop/blob/main/docs/usage-and-maintenance.md#切换素材试听并核对状态)为准。

Galgame 的[切换对白与返回编辑指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/galgame-workshop.mdx#切换对白并返回编辑)说明下一句、当前配音及返回编辑时的声音核对，正式边界见[提供方说明](https://github.com/future-props-lab/galgame-workshop/blob/main/docs/usage-and-maintenance.md#切换对白并返回编辑)。

Galgame 的[主音频定位与暂停指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/galgame-workshop.mdx#定位主音频并核对暂停)说明连续定位、当前播放和暂停的核对；正式行为以[提供方说明](https://github.com/future-props-lab/galgame-workshop/blob/main/docs/usage-and-maintenance.md#定位主音频并核对暂停)为准。

Galgame 的[背景音定位与停止指南](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/workshops/galgame-workshop.mdx#核对背景音定位与停止)说明加载期间暂停、切换、停止和淡出的核对；正式行为以[提供方说明](https://github.com/future-props-lab/galgame-workshop/blob/main/docs/usage-and-maintenance.md#核对背景音定位与停止)为准。

思绪的[剪贴板格式与HTML转换维护入口](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/thought-components.mdx#剪贴板格式与html转换)说明格式模型、DOM转换和实际粘贴协调器的职责；正式边界见[提供方说明](https://github.com/future-props-lab/thought-workshop/blob/main/docs/clipboard-images.md#剪贴板格式与html转换)。

演示的[模板画布命令与映射初始化](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/presentation-components.mdx#模板画布命令与映射初始化)说明模板设计器与纯模型的职责，操作核对见[提供方模板编辑说明](https://github.com/future-props-lab/presentation-workshop/blob/main/docs/template-editing.md)。

演示模板的[内置素材维护说明](https://github.com/future-props-lab/presentation-workshop/blob/main/docs/template-editing.md#内置模板素材)记录独立构建中的原始图片与保存引用核对。

[全项目剩余任务跟踪](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/workspace.mdx#跟踪全项目剩余任务)说明自动待办、人工待审与范围增量的计数；[独立资源目录刷新协调](https://github.com/future-props-lab/fpl-docs/blob/main/content/docs/current/development/resources-and-tasks.mdx#独立资源目录的刷新协调)链接资源库实时与静态读取的核对步骤。
