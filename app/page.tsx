import Image from 'next/image';
import { BookOpen, Layers3, Blocks, Code2, PenTool, ImageDown, Users, ScanText, AudioLines, FileArchive, FolderOpen } from 'lucide-react';
import workshops from '../src/data/workshops.json';
import { docsLinks, workshopCards } from '../src/catalog';

export default function Home() {
  const docs = docsLinks(
    process.env.NEXT_PUBLIC_DOCS_URL,
    process.env.NODE_ENV === 'production' && process.env.FPL_LOCAL_PREVIEW !== '1',
  );
  const cards = workshopCards(workshops, docs);
  return <>
    <a className="skip-link" href="#main">跳到主要内容</a>
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="未来道具研究所首页"><img src="/favicon.svg" width="32" height="32" alt="" /><span>未来道具研究所<small>FUTURE PROPS LAB</small></span></a>
        <nav aria-label="主导航"><a href="#workshops">创作工坊</a><a href="#ecosystem">公共能力</a><a href={docs.home}>文档</a></nav>
        <a className="github-link" href="https://github.com/future-props-lab" aria-label="GitHub 组织"><Code2 size={19} /><span>GitHub</span></a>
      </div>
    </header>
    <main id="main">
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow"><span className="tiny-mark">✳</span> 为创作者准备的开放工具箱</span>
          <h1>让想法，<br /><span>成为作品。</span></h1>
          <p>从一段文字、一张画面、一束声音出发。<br className="desktop-break" />在六个独立工坊里，把脑海中的世界慢慢做出来。</p>
          <div className="actions"><a className="button primary" href="#workshops">找到你的工坊</a><a className="button secondary" href={docs.quickStart}><BookOpen size={17} />阅读文档</a></div>
          <div className="hero-note"><Code2 size={15} />源码开放<span>·</span>独立运行<span>·</span>自由组合</div>
        </div>
        <div className="hero-art">
          <div className="art-label"><PenTool size={15} />从角色设定，到故事中的世界</div>
          <Image src="/images/visual-workshop.webp" width={1678} height={941} priority alt="视觉工坊创作插画：角色设定、云端世界和雨夜列车场景" />
          <div className="art-caption"><span>VISUAL WORKSHOP</span><span>给想象一个起点</span></div>
        </div>
      </section>
      <div className="principles wrap"><span>为完整的创作过程而设计</span><div>文字与知识</div><div>角色与世界</div><div>镜头与声音</div><div>表达与分享</div></div>
      <section className="section wrap" id="workshops">
        <div className="section-heading"><div><span className="eyebrow">THE WORKSHOPS</span><h2>选一个工坊，开始创作。</h2></div><p>每个工坊专注一个创作环节。<br />可以单独使用，也可以按你的流程组合。</p></div>
        <div className="workshop-grid">
          {cards.map(({ Icon, ...workshop }) => (
            <article className="workshop" key={workshop.slug}>
              <a className="workshop-visual" href={workshop.guide} aria-label={`了解${workshop.title}`}>
                <Image src={workshop.image} width={1678} height={941} alt={`${workshop.title}创作主题插画`} />
              </a>
              <div className="workshop-body">
                <div className="workshop-title"><Icon size={20} /><h3>{workshop.title}</h3></div>
                <p>{workshop.description}</p>
                <span className="workshop-summary">{workshop.summary}</span>
                <div className="workshop-links">
                  <a href={workshop.guide}>了解与开始</a>
                  <a href={workshop.repository} aria-label={`${workshop.title}源码`}><Code2 size={15} />源码</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="ecosystem" id="ecosystem"><div className="wrap ecosystem-inner">
        <div><span className="eyebrow">BETTER TOGETHER</span><h2>各自专注，<br />也能彼此连接。</h2><p>六个工坊共用工具栏。外观默认跟随系统，也可以手动切换明暗主题。选用素材、预览作品或给助手提供项目上下文时，各工坊仍负责检查自己的访问权限。切换账号后，素材列表会清除上个账号的选择。视觉和 Galgame 工坊的管理员可以在项目列表中添加或撤销官方标记。</p><div className="actions"><a className="text-link" href={docs.core}>认识 FPL Core</a><a className="text-link" href={docs.components}>组件与接入说明</a></div></div>
        <div className="capabilities">
          <article><Blocks /><div><h3>在工坊里使用 AI 助手</h3><p>配置模型连接，选择要带入对话的项目，引用页面元素、预览文本附件、下载文件。剪辑、演示、思绪、录音标注和 Galgame 的编辑器可直接打开助手侧栏，草稿留在原处。六个工坊都能单独打开助手会话。</p></div></article>
          <article><Layers3 /><div>
            <h3>各自保存，安心切换</h3>
            <p>剪辑、思绪等工坊刷新最近项目失败时，可点「重新加载」。若登录已失效，请用原账号重新登录，先核对项目列表。在视觉、剪辑或 Galgame 工坊新建项目后没收到确认，可按原页面提示点「重试上次创建」。改名遇到冲突，核对最新版本再保存。</p>
            <p><a className="text-link" href={docs.knowledgeImport}>思绪工坊如何导入备份、核对结果</a></p>
          </div></article>
          <article><FileArchive aria-hidden /><div>
            <h3>把工程包带到新设备</h3>
            <p>在视觉、剪辑或 Galgame 工坊点「导出项目快照」，把 ZIP 文件带到新设备。在导出它的工坊点「导入快照」。没看到完成提示时，先核对项目列表，避免重复创建副本。确认副本能正常编辑前，请保留原项目和 ZIP 文件。</p>
            <p><a className="text-link" href={docs.projectImport}>查看工程包导入步骤和项目文件夹常见问题</a></p>
          </div></article>
          <article><ScanText /><div><h3>从剧本试排镜头</h3><p>在视觉工坊用本机规则试排场景和对白，或选择文本模型进行分析。等待中断后可以核对上次分析，无需重新提交。</p></div></article>
          <article><AudioLines /><div><h3>用已有录音开始标注</h3><p>导入识别结果 JSON 时，选取或上传原录音，就能直接校对，无需再次识别。上传中断先查文件库，创建或导入中断先查任务列表。在原表单保留任务名称和录音重试，不会重复上传。删除标注任务后，录音原件仍保留。</p></div></article>
          <article><Users /><div><h3>把角色名单带到录音标注工坊</h3><p>从 Galgame 工坊导出角色名单，在录音标注工坊预览并导入，就能沿用角色名和主题色。两个工坊可以独立运行，交接时无需分享剧本。</p></div></article>
          <article><FolderOpen /><div>
            <h3>选用和核对素材</h3>
            <p>在演示和思绪的文件管理中，按文稿或知识库查看引用的文件。要解除引用，请回到编辑器。视觉工坊可预览并导入其他项目的素材。新建设定卡并选用项目素材后，保存时会先在总文件库留下独立副本。遇到版本冲突，可保留草稿，对照最新卡片再修改。</p>
            <p><a className="text-link" href={docs.galgameAssetImport}>Galgame 上传后如何核对素材</a></p>
          </div></article>
          <article><ImageDown /><div><h3>重新下载已保存的画面</h3><p>在视觉和剪辑工坊导出单帧时，如果弹窗提示项目已保存但下载未能启动，可以重新下载，无需再向项目添加一张图片。</p></div></article>
          <article><Code2 /><div>
            <h3>为继续扩展留出空间</h3>
            <p>在模型测试里查看任务历史。调用日志是否可用取决于当前服务。配置模型供应商和编程智能体，通过公开接口、MCP 与 Skill 接入自己的工具。</p>
            <p><a className="text-link" href={docs.workspace}>联合开发时如何准备环境、检查架构与审阅验收</a></p>
          </div></article>
        </div>
      </div></section>
      <section className="start-section wrap"><span className="eyebrow">YOUR NEXT IDEA STARTS HERE</span><h2>下一件作品，从这里开始。</h2><p>跟着指南启动工坊。遇到端口冲突时，先核对正在运行的工坊，保存手头的改动。</p><div className="actions"><a className="button primary" href={docs.quickStart}>快速开始</a><a className="button secondary" href="https://github.com/future-props-lab"><Code2 size={17} />探索源码</a></div></section>
    </main>
    <footer className="wrap site-footer"><div><strong>未来道具研究所</strong><p>Future Props Lab · 把灵感做成可以分享的作品。</p></div><div><a href={docs.home}>官方文档</a><a href={docs.course}>架构课程</a><a href="https://github.com/future-props-lab">GitHub</a><a href={docs.contributing}>参与建设</a></div></footer>
  </>;
}
