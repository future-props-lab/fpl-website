import { AudioLines, Clapperboard, Film, NotebookPen, Presentation, Sparkles } from 'lucide-react';

const icons = { AudioLines, Clapperboard, Film, NotebookPen, Presentation, Sparkles };

type Workshop = {
  slug: string;
  icon: string;
  title: string;
  description: string;
  summary: string;
  repository: string;
};

export function docsLinks(address: string | undefined, production: boolean) {
  const url = URL.parse(address?.trim() || (production ? '' : 'http://localhost:4322'));
  if (!url || !['http:', 'https:'].includes(url.protocol) ||
      url.username || url.password || /[?#]/.test(url.href)) {
    throw new Error('请设置 NEXT_PUBLIC_DOCS_URL，填写不含凭据、查询参数或锚点的文档站地址');
  }
  const host = url.hostname.replace(/\.$/, '');
  if (production && /(^|\.)localhost$|^127\.|^0\.0\.0\.0$|^\[::1?\]$/.test(host)) {
    throw new Error('NEXT_PUBLIC_DOCS_URL 不能指向本机。本地预览请使用 pnpm build:local');
  }
  const home = url.href.replace(/\/+$/, '');
  const current = home + '/docs/current';
  const workshop = (slug: string) => current + '/workshops/' + slug + '/';
  return {
    home,
    quickStart: current + '/guides/quick-start/',
    projectImport: current + '/guides/workflows/#如何导入工程包副本',
    galgameAssetImport: workshop('galgame-workshop') + '#切换面板后核对上传的素材',
    knowledgeImport: workshop('thought-workshop') + '#从备份导入知识库',
    components: current + '/development/frontend-components/',
    workspace: current + '/development/workspace/#核对工坊版本',
    core: current + '/guides/core/',
    course: current + '/development/course/',
    contributing: current + '/development/contributing/',
    workshop,
  };
}

export function workshopCards(workshops: Workshop[], docs: ReturnType<typeof docsLinks>) {
  const seen = new Set<string>();
  return workshops.map((workshop) => {
    const { slug, icon } = workshop;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || seen.has(slug)) {
      throw new Error('工坊 slug 无效或重复：' + slug);
    }
    seen.add(slug);
    if (!Object.hasOwn(icons, icon)) throw new Error('未知工坊图标：' + icon);
    return {
      ...workshop,
      Icon: icons[icon as keyof typeof icons],
      image: '/images/' + slug + '.webp',
      guide: docs.workshop(slug),
    };
  });
}
