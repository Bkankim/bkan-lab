import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import data from '@/data/jachwi-2612.json';
import { JachwiPage } from '@/components/jachwi/JachwiPage';
import type { JachwiData } from '@/components/jachwi/types';
import { headline, OG_VERSION } from '@/components/jachwi/headline';
import { SITE } from '@/lib/site';

const h = headline(data as unknown as JachwiData);

// 숫자는 data에서 계산한다(02 UX 3.2 '머리 숫자').
// BK 개인용 조사 리포트. 공개 주소지만 검색엔진에 내보내지 않고 목록 카드·sitemap에도 넣지 않는다.
export const metadata: Metadata = {
  title: h.title,
  description: h.description,
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE}/frontend/jachwi-2612/` },
  openGraph: {
    type: 'article',
    title: h.title,
    description: h.ogDescription,
    images: [{ url: `${SITE}/frontend/jachwi-2612/og.jpg?v=${OG_VERSION}`, alt: h.alt }],
    url: `${SITE}/frontend/jachwi-2612/`,
  },
};

export default function Page() {
  return (
    <AppRouterCacheProvider options={{ key: 'jw' }}>
      <JachwiPage d={data as unknown as JachwiData} />
    </AppRouterCacheProvider>
  );
}
