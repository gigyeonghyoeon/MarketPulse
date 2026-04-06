/**
 * publishedAt: 정렬용 (같은 날 시뮬레이션)
 * categoryId: 필터 pill과 매칭
 * sourceType: CSS 클래스 (news-source variants)
 */
export const NEWS_CATEGORY_PILLS = [
  { id: 'all', label: '전체' },
  { id: 'economy', label: '경제' },
  { id: 'it', label: 'IT/테크' },
  { id: 'finance', label: '금융' },
  { id: 'semi', label: '반도체' },
  { id: 'realestate', label: '부동산' },
  { id: 'intl', label: '국제' },
  { id: 'esg', label: 'ESG' },
]

export const newsArticles = [
  {
    id: 'n-samsung-hbm',
    featured: true,
    categoryId: 'semi',
    sourceType: 'default',
    sourceLabel: 'IT/테크',
    time: '14:18',
    publishedAt: 14 * 60 + 18,
    title: '삼성전자, HBM4 양산 계획 발표…엔비디아 공급 계약 임박 전망',
    summary:
      '삼성전자가 2분기 내 HBM4 양산 돌입을 공식화하며 엔비디아와의 공급 협상이 마무리 단계에 접어들었다고 반도체 업계 소식통이 전했다. 시장에서는 이번 계약 체결 시 연 매출 15조원 이상의 추가 매출이 기대된다고 분석하고 있다.',
    tags: ['#삼성전자', '#HBM4', '#엔비디아', '#반도체'],
    hasAi: true,
    sentiment: 'positive',
    sentimentPct: 78,
    aiDetail:
      'HBM4는 전 세대 대비 50% 향상된 대역폭을 제공하며 차세대 AI 가속기 핵심 부품으로 주목받고 있습니다.',
    aiDetailHighlight: '50% 향상된 대역폭',
    relatedStocks: [
      { code: '005930', chg: '+1.23%' },
      { code: '000660', chg: '+2.47%' },
    ],
  },
  {
    id: 'n-bok-rate',
    featured: false,
    categoryId: 'economy',
    sourceType: 'economy',
    sourceLabel: '경제',
    time: '13:42',
    publishedAt: 13 * 60 + 42,
    title: '한국은행, 기준금리 동결…하반기 인하 가능성 열어둬',
    summary: '금융통화위원회는 4월 정기회의에서 기준금리를 현행 3.50%로 유지하기로 결정했다.',
    tags: ['#한국은행', '#기준금리', '#통화정책'],
    hasAi: false,
    sentiment: 'neutral',
    sentimentPct: 52,
  },
  {
    id: 'n-kospi-foreign',
    featured: false,
    categoryId: 'finance',
    sourceType: 'market',
    sourceLabel: '시장',
    time: '13:15',
    publishedAt: 13 * 60 + 15,
    title: '코스피 2,550선 돌파 시도…외국인 4거래일 연속 순매수',
    summary: '외국인 투자자들이 4일 연속 매수 우위를 유지하며 지수 상방 압력이 지속되고 있다.',
    tags: ['#코스피', '#외국인', '#순매수'],
    hasAi: true,
    sentiment: 'positive',
    sentimentPct: 65,
  },
  {
    id: 'n-us-cn',
    featured: false,
    categoryId: 'intl',
    sourceType: 'warning',
    sourceLabel: '리스크',
    time: '12:58',
    publishedAt: 12 * 60 + 58,
    title: '미·중 무역갈등 재점화…반도체 수출 규제 추가 확대 우려',
    summary: '미국 상무부가 중국향 반도체 장비 수출 규제 강화를 검토 중인 것으로 알려져 관련 종목 하락 압력이 예상된다.',
    tags: ['#미중갈등', '#수출규제', '#지정학'],
    hasAi: false,
    sentiment: 'negative',
    sentimentPct: 35,
  },
  {
    id: 'n-kakao-llm',
    featured: false,
    categoryId: 'it',
    sourceType: 'default',
    sourceLabel: 'IT/테크',
    time: '11:30',
    publishedAt: 11 * 60 + 30,
    title: '카카오, AI 신사업 본격화…LLM 기반 B2B 서비스 하반기 출시',
    summary: '카카오가 자체 개발 LLM을 기업 고객 대상 SaaS 형태로 공급하는 계획을 발표하며 AI 수익화에 박차를 가하고 있다.',
    tags: ['#카카오', '#AI', '#LLM'],
    hasAi: true,
    sentiment: 'positive',
    sentimentPct: 71,
  },
  {
    id: 'n-esg-battery',
    featured: false,
    categoryId: 'esg',
    sourceType: 'default',
    sourceLabel: 'ESG',
    time: '10:05',
    publishedAt: 10 * 60 + 5,
    title: '배터리 리사이클링 의무화 법안 국회 소위 통과…2차전지 업계 재편 신호',
    summary: '재활용 비율 단계적 상향과 생산자 책임 강화 조항이 포함되어 중소 배터리 업체 비용 부담이 커질 전망이다.',
    tags: ['#ESG', '#이차전지', '#리사이클링'],
    hasAi: false,
    sentiment: 'neutral',
    sentimentPct: 48,
  },
  {
    id: 'n-realestate-pf',
    featured: false,
    categoryId: 'realestate',
    sourceType: 'economy',
    sourceLabel: '경제',
    time: '09:40',
    publishedAt: 9 * 60 + 40,
    title: 'PF 우발채무 공시 강화…건설·금융 실사 매물 증가',
    summary: '금융당국이 부실 우려 프로젝트에 대한 정보 공개 범위를 넓히면서 시장 관망세가 이어지고 있다.',
    tags: ['#부동산PF', '#건설', '#리스크'],
    hasAi: false,
    sentiment: 'negative',
    sentimentPct: 42,
  },
]

export function computeNewsMetrics(articles) {
  const n = articles.length
  if (n === 0) {
    return {
      total: 0,
      positivePct: 0,
      negativePct: 0,
      aiDone: 0,
      aiDonePct: 0,
    }
  }
  const pos = articles.filter((a) => a.sentiment === 'positive').length
  const neg = articles.filter((a) => a.sentiment === 'negative').length
  const ai = articles.filter((a) => a.hasAi).length
  return {
    total: n,
    positivePct: Math.round((pos / n) * 1000) / 10,
    negativePct: Math.round((neg / n) * 1000) / 10,
    aiDone: ai,
    aiDonePct: Math.round((ai / n) * 1000) / 10,
  }
}
