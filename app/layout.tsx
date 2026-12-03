import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4321'),
  title: '未来道具研究所 · Future Props Lab',
  description: '从一个想法出发，把文字、画面与声音做成作品。六个独立创作工坊，共享模型、智能体与素材能力。',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: '未来道具研究所', description: '让想法，成为作品。', locale: 'zh_CN', type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
