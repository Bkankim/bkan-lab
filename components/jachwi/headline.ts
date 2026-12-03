// 02 UX 3.2 '머리 숫자': 태그라인·title·description·og 문구·목록 카드 alt의 숫자를 data에서 계산한다.
// 재조사 때 data/jachwi-2612.json만 바꾸면 여기 쓰는 곳이 모두 따라 바뀐다.
import type { JachwiData } from './types';

/** og.jpg(첫 화면 캡처)를 다시 찍을 때만 올린다. page.tsx와 목록 카드가 같이 쓴다 */
export const OG_VERSION = 4;

const md = (iso: string) => `${Number(iso.slice(5, 7))}월 ${Number(iso.slice(8, 10))}일`;

export function headline(d: Pick<JachwiData, 'asof' | 'funnel' | 'grades' | 'update'>) {
  // 모은 수: 마지막 수집의 월세 매물 수. 깔때기는 첫 조사 기록이라 재조사가 있으면 update.scanned를 쓴다
  const from = d.update?.scanned ?? d.funnel[0].n;
  const to = d.grades.find((g) => g.key === '○')?.count ?? 0;
  const asof = d.update?.asof ?? d.asof;
  const pool = d.update ? '월세 매물' : '월세·전세 매물';
  const head = `${from.toLocaleString('ko-KR')}개에서 ${to}개로`;
  return {
    from,
    to,
    asof,
    /** 첫 화면 h1 */
    tagline: `${head}.`,
    /** '모은 매물' 수치 칸의 이름 */
    fromLabel: d.update ? `${md(asof)} 모은 매물` : '모은 매물',
    title: `${head} - 매봉역 30분 자취방`,
    description: `매봉역 반경 약 3km ${pool} ${from.toLocaleString('ko-KR')}건(${md(asof)} 기준)을 반지하·전입 불가·근생·고시원·옥탑으로 걸러, 출퇴근 30분 안의 정상 주택 ${to}건과 실제 부담을 정리한 조사 리포트`,
    ogDescription: `반지하·전입 불가·근생·고시원·옥탑을 걸러 남긴 정상 주택 ${to}건과 실제 부담(${md(asof)} 기준)`,
    alt: `${head}라는 제목 아래 모은 매물·정상 주택·실부담·공과금 수치가 놓인 첫 화면`,
  };
}
