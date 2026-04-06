/**
 * 브라우저에 API 키를 노출하지 않기 위해 Vite dev 서버 프록시(`/newsapi`)를 사용합니다.
 * @see https://newsapi.org/docs/endpoints/everything
 */

import { guessNewsSentiment } from '../lib/guessNewsSentiment'

/** 로컬: Vite 프록시 `/newsapi`. AWS: `.env.production`의 VITE_NEWS_API_BASE=API Gateway URL(슬래시 없음). */
const envBase = import.meta.env.VITE_NEWS_API_BASE
const API_PREFIX =
  typeof envBase === 'string' && envBase.trim() !== ''
    ? `${envBase.trim().replace(/\/$/, '')}/v2`
    : '/newsapi/v2'

export const CATEGORY_SEARCH_QUERY = {
  all: '(한국 OR Korea OR KOSPI OR 경제 OR 주식)',
  economy: '(경제 OR 금리 OR 한국은행 OR 물가 OR 연준)',
  it: '(IT OR AI OR 반도체 OR 기술 OR 삼성전자 OR 네이버)',
  finance: '(금융 OR 은행 OR 증권 OR 투자 OR 코스피)',
  semi: '(반도체 OR HBM OR 파운드리 OR 메모리)',
  realestate: '(부동산 OR 아파트 OR PF OR 전세)',
  intl: '(국제 OR 미국 OR 중국 OR 무역 OR 외교)',
  esg: '(ESG OR 환경 OR 탄소 OR 재생에너지)',
}

/**
 * 사용자 검색어와 카테고리를 NewsAPI `q` 파라미터로 합칩니다.
 */
export function buildNewsApiQuery(userQuery, categoryId) {
  const cat = CATEGORY_SEARCH_QUERY[categoryId] || CATEGORY_SEARCH_QUERY.all
  const trimmed = userQuery.trim()
  if (!trimmed) return cat
  return `(${trimmed}) AND ${cat}`
}

export async function fetchNewsEverything({
  q,
  page = 1,
  pageSize = 100,
  signal,
  categoryId = 'all',
  from,
  to,
}) {
  const params = new URLSearchParams({
    q,
    language: 'ko',
    sortBy: 'publishedAt',
    pageSize: String(pageSize),
    page: String(page),
  })
  if (from) params.set('from', from)
  if (to) params.set('to', to)

  const res = await fetch(`${API_PREFIX}/everything?${params.toString()}`, {
    signal,
    headers: { Accept: 'application/json' },
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(data.message || data.code || `HTTP ${res.status}`)
  }

  if (data.status === 'error') {
    throw new Error(data.message || 'NewsAPI 오류')
  }

  const articles = (data.articles || []).map((raw, index) => mapRawToArticle(raw, index, categoryId))

  return {
    articles,
    totalResults: data.totalResults ?? articles.length,
  }
}

function mapRawToArticle(raw, index, categoryId) {
  const title = (raw.title || '').replace(/\s*\[.*Removed.*\]\s*/i, '').trim() || '제목 없음'
  const description = (raw.description || '').trim()
  const contentSnippet = (raw.content || '').slice(0, 400)
  const summary = description || contentSnippet || '요약 없음'

  const published = raw.publishedAt ? new Date(raw.publishedAt) : new Date()
  const publishedMs = published.getTime()
  const hours = published.getHours()
  const minutes = published.getMinutes()

  const { sentiment, sentimentPct } = guessNewsSentiment(title, summary)

  const src = raw.source?.name || '출처 미상'
  const tags = [`#${src.replace(/\s+/g, '').slice(0, 12) || 'News'}`]

  return {
    id: raw.url || `newsapi-${publishedMs}-${index}`,
    featured: index === 0,
    categoryId,
    sourceType: 'default',
    sourceLabel: src.length > 24 ? `${src.slice(0, 22)}…` : src,
    time: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
    publishedAt: publishedMs,
    title,
    summary,
    tags,
    hasAi: summary.length > 80,
    sentiment,
    sentimentPct,
    aiDetail: summary,
    aiDetailHighlight: null,
    relatedStocks: [],
    url: raw.url,
    imageUrl: raw.urlToImage || null,
    fromApi: true,
  }
}
