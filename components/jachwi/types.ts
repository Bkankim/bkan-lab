// 02 UX 설계 3절 데이터 모델. data/jachwi-2612.json의 모양이다.
import type { UseKey } from './theme';

export type Grade = '○' | '△' | '?' | '⚠' | '✕';

export type Floor = { n: number; use: UseKey; label: string };
export type Building = {
  main: string;
  ground: number;
  under: number;
  households: number;
  approved: string;
  floors: Floor[];
} | null;

export type Listing = {
  src: 'naver' | 'zigbang' | 'dabang' | 'peterpan';
  url: string;
  dong: string;
  jibun: string | null;
  deposit: number;
  rent: number;
  fee: number;
  real: number;
  m2: number | null;
  floor: string;
  grade: Grade;
  note: string;
  text: string;
  built: string;
  commute: number | null;
  building: Building;
  /** 중개사무소 상호·대표번호(○·△ 후보만). 개인 휴대폰은 싣지 않는다 */
  broker: { name: string | null; phone: string | null } | null;
  /** 네이버 지도 길찾기용 좌표. approx면 지번이 없어 플랫폼이 흐린 좌표 */
  coord: { lat: number; lon: number; approx: boolean } | null;
  /** 상세 설명에 '전입 가능'이 적힌 경우만 '가능'. null은 언급 없음(문의 필요) */
  junip: '가능' | null;
  /** 재조사 상태(02 UX 3절). kept: 이전 조사부터 있던 매물(가격은 새 값), new: 재조사에서 새로 나온 매물 */
  status?: 'kept' | 'new';
};

export type Trap = {
  key: string;
  title: string;
  price: string;
  looks: string;
  real: string;
  evidence: string;
  building: Building;
  at: number;
  url: string;
};

export type MarketRow = { dong: string; kinds: { kind: string; n: number; p25: number; median: number; p75: number }[] };

export type JachwiData = {
  asof: string;
  origin: { address: string; station: string; walk: string; lat: number; lon: number };
  funnel: { label: string; n: number; why: string }[];
  market: MarketRow[];
  asking: { band: string; villa: number; officetel: number }[];
  fee: {
    villa: { median: number; p25: number; p75: number };
    officetel: { median: number; p25: number; p75: number };
    utilities: { summer: [number, number]; winter: [number, number] };
  };
  traps: Trap[];
  grades: { key: Grade; count: number; label: string }[];
  listings: Listing[];
  /** 마지막 재조사 요약(02 UX 3절 update) */
  update?: {
    prev: string;
    asof: string;
    /** 이 판을 만든 스냅샷 폴더(update_rerun.py가 두 번 돌지 않게 확인) */
    snap?: string;
    scanned: number;
    fresh: number;
    /** 이전 후보 중 같은 방이 새 매물 번호로 다시 올라와 이어 붙인 건수 */
    relisted: number;
    fresh_judged: number;
    kept: { '○': number; '△': number; '○_prev': number; '△_prev': number };
    new: Record<Grade, number>;
    removed: Pick<Listing, 'src' | 'url' | 'dong' | 'jibun' | 'deposit' | 'rent' | 'fee' | 'real' | 'floor' | 'grade'>[];
  };
};

export const SRC_LABEL: Record<Listing['src'], string> = { naver: '네이버', zigbang: '직방', dabang: '다방', peterpan: '피터팬' };
