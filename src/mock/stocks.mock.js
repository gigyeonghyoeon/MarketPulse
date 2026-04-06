export const SECTOR_HEATMAP_COUNT = 8

export const DEMO_WATCHLIST = [
  { symbol: '005930', name: '삼성전자' },
  { symbol: '000660', name: 'SK하이닉스' },
  { symbol: '035420', name: 'NAVER' },
  { symbol: '035720', name: '카카오' },
  { symbol: '051910', name: 'LG화학' },
  { symbol: '068270', name: '셀트리온' },
]

// 더미 시세 (API 미사용) — 한국 주식 스타일(원화/거래량/시총/52주 고가)
export const DUMMY_QUOTES = {
  '005930': { symbol: '005930', price: 74200, change: 900, changePct: 1.23, volume: 29_200_000, cap: '443.5조', high52: 88800, bars: [12, 18, 10, 22, 16, 20, 14] },
  '000660': { symbol: '000660', price: 182400, change: 4400, changePct: 2.47, volume: 13_200_000, cap: '132.8조', high52: 198400, bars: [14, 20, 16, 22, 18, 24, 20] },
  '035420': { symbol: '035420', price: 215500, change: -1500, changePct: -0.69, volume: 1_800_000, cap: '35.3조', high52: 248000, bars: [20, 18, 16, 14, 12, 10, 8] },
  '035720': { symbol: '035720', price: 45850, change: -550, changePct: -1.19, volume: 3_700_000, cap: '20.4조', high52: 66300, bars: [16, 14, 12, 10, 9, 8, 7] },
  '051910': { symbol: '051910', price: 378500, change: 1500, changePct: 0.40, volume: 482_000, cap: '26.8조', high52: 624000, bars: [10, 12, 11, 14, 13, 15, 12] },
  '068270': { symbol: '068270', price: 185200, change: 2500, changePct: 1.37, volume: 1_200_000, cap: '24.6조', high52: 198200, bars: [11, 14, 13, 16, 15, 17, 14] },
}

export const DUMMY_USDKRW = 1342.5

export const DUMMY_TICKERS = [
  ['KOSPI', '2,548.32', '+16.42 (+0.65%)', 'up'],
  ['KOSDAQ', '715.48', '-1.72 (-0.24%)', 'down'],
  ['S&P500', '5,204.34', '+22.10 (+0.43%)', 'up'],
  ['NASDAQ', '16,248.52', '+98.30 (+0.61%)', 'up'],
  ['NIKKEI', '39,712', '-84 (-0.21%)', 'down'],
  ['USD/KRW', '1,342.5', '-2.0', 'down'],
]

export const DUMMY_INDEX_STRIP = [
  ['KOSPI', '2,548.32', '▲ 0.65%', 'up'],
  ['KOSDAQ', '715.48', '▼ 0.24%', 'down'],
  ['NASDAQ', '16,248', '▲ 0.61%', 'up'],
  ['USD/KRW', '1,342.5', '▼ 0.15%', 'down'],
  ['WTI 원유', '$78.24', '▲ 0.31%', 'up'],
  ['금 (Gold)', '$2,389', '▲ 0.55%', 'up'],
  ['항셍지수', '16,524.90', '▲ 0.12%', 'up'],
  ['상해종합', '3,047.82', '▼ 0.43%', 'down'],
]

export const DUMMY_SECTOR_CELLS = [
  ['up-strong', '반도체', '+2.14%'],
  ['up-mid', 'IT서비스', '+0.87%'],
  ['up-mid', '금융', '+0.62%'],
  ['flat', '에너지', '+0.04%'],
  ['down-mid', '이차전지', '-1.23%'],
  ['up-mid', '바이오', '+0.91%'],
  ['down-mid', '자동차', '-0.45%'],
  ['down-strong', '화학', '-1.87%'],
]

export const AI_RECS = [
  { name: 'SK하이닉스', code: '000660', op: '강력매수', chg: '▲ 2.47%', dir: 'up', badge: '신규' },
  { name: '한미반도체', code: '042700', op: '매수', chg: '▲ 1.82%', dir: 'up', badge: '유지' },
  { name: 'NAVER', code: '035420', op: '중립', chg: '▼ 0.69%', dir: 'down', badge: '하향' },
]

