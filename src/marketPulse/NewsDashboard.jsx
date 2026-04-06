import { useEffect, useMemo, useState } from 'react'
import { NEWS_CATEGORY_PILLS, computeNewsMetrics } from '../mock/newsArticles'
import { filterAndSortNews } from '../lib/newsFilter'
import { useNewsFeed } from '../hooks/useNewsFeed'
import FeaturedNewsCard from '../components/news/FeaturedNewsCard'
import NewsArticleCard from '../components/news/NewsArticleCard'

/** 주요 뉴스 그리드: 10건 초과 시 페이지 전환 */
const NEWS_LIST_PAGE_SIZE = 10

const POPULAR_KEYWORDS = [
  { rank: '1', kw: 'HBM4', chg: '↑ 342%', col: 'var(--green)', bar: 52 },
  { rank: '2', kw: '금리동결', chg: '↑ 127%', col: 'var(--green)', bar: 61 },
  { rank: '3', kw: '엔비디아', chg: '↑ 89%', col: 'var(--green)', bar: 44 },
  { rank: '4', kw: '환율', chg: '→ 12%', col: 'var(--text-secondary)', bar: 28 },
  { rank: '5', kw: '부동산PF', chg: '↓ 34%', col: 'var(--red)', bar: 35 },
  { rank: '6', kw: '이차전지', chg: '↓ 56%', col: 'var(--red)', bar: 48 },
]

function formatNowKo() {
  const d = new Date()
  const date = d.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' })
  const weekday = d.toLocaleDateString('ko-KR', { weekday: 'long' })
  const time = d.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })
  return { dateLine: `${date} · ${weekday}`, timeLine: time }
}

export default function NewsDashboard({ onNavigate }) {
  const [query, setQuery] = useState('')
  const [categoryId, setCategoryId] = useState('all')
  const [sortBy, setSortBy] = useState('time-desc')
  const [sentimentFilter, setSentimentFilter] = useState('all')
  const [onlyAi, setOnlyAi] = useState(false)
  const [filterPanelOpen, setFilterPanelOpen] = useState(false)
  const [newsPage, setNewsPage] = useState(1)

  const { dateLine, timeLine } = useMemo(() => formatNowKo(), [])

  const { articles: apiArticles, totalResults, loading, error } = useNewsFeed(query, categoryId)

  const filtered = useMemo(
    () =>
      filterAndSortNews(apiArticles, {
        categoryId,
        query: '',
        sentiment: sentimentFilter,
        sortBy,
        onlyAi,
        skipTextSearch: true,
      }),
    [apiArticles, categoryId, sentimentFilter, sortBy, onlyAi],
  )

  const metrics = useMemo(() => computeNewsMetrics(filtered), [filtered])

  const totalNewsPages = useMemo(
    () => Math.max(1, Math.ceil(filtered.length / NEWS_LIST_PAGE_SIZE)),
    [filtered.length],
  )

  useEffect(() => {
    setNewsPage(1)
  }, [categoryId, sentimentFilter, sortBy, onlyAi, query])

  useEffect(() => {
    setNewsPage((p) => Math.min(p, totalNewsPages))
  }, [totalNewsPages])

  const { featuredInView, gridArticles, showNewsPager } = useMemo(() => {
    const len = filtered.length
    if (len === 0) {
      return { featuredInView: null, gridArticles: [], showNewsPager: false }
    }

    if (len <= NEWS_LIST_PAGE_SIZE) {
      const f = filtered.find((a) => a.featured)
      if (f) {
        return {
          featuredInView: f,
          gridArticles: filtered.filter((a) => a.id !== f.id),
          showNewsPager: false,
        }
      }
      return { featuredInView: null, gridArticles: filtered, showNewsPager: false }
    }

    const start = (newsPage - 1) * NEWS_LIST_PAGE_SIZE
    const slice = filtered.slice(start, start + NEWS_LIST_PAGE_SIZE)

    if (newsPage === 1) {
      const f = slice.find((a) => a.featured) ?? slice[0]
      return {
        featuredInView: f,
        gridArticles: slice.filter((a) => a.id !== f.id),
        showNewsPager: true,
      }
    }

    return { featuredInView: null, gridArticles: slice, showNewsPager: true }
  }, [filtered, newsPage])

  const onHeroSubmit = (e) => {
    e.preventDefault()
    setQuery((prev) => prev.trim())
  }

  const onKeywordClick = (kw) => {
    setQuery(kw)
    setCategoryId('all')
  }

  const scrollToSection = (id) => {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M2 3h12v2H2zm0 4h8v2H2zm0 4h10v2H2z" />
            </svg>
          </div>
          <div>
            <div className="logo-text">MarketPulse</div>
          </div>
        </div>
        <nav className="sidebar-nav" aria-label="뉴스 대시보드 섹션">
          <div className="nav-section-label">메인 메뉴</div>
          <button type="button" className="nav-item active" onClick={() => scrollToSection('mp-section-overview')}>
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M2 3h12v2H2zm0 4h8v2H2zm0 4h10v2H2z" />
            </svg>
            <span className="nav-item-label">뉴스 대시보드</span>
          </button>
          <button type="button" className="nav-item" onClick={() => onNavigate('stocks')}>
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M2 12l3-5 3 2 3-6 3 3v6H2z" />
            </svg>
            <span className="nav-item-label">주식 대시보드</span>
          </button>
          <div className="nav-section-label">뉴스</div>
          <button
            type="button"
            className="nav-item"
            onClick={() => {
              setCategoryId('all')
              setQuery('')
              scrollToSection('mp-section-overview')
            }}
          >
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <rect x="2" y="2" width="12" height="12" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 6h6M5 9h4" />
            </svg>
            <span className="nav-item-label">오늘의 뉴스</span>
          </button>
          <button
            type="button"
            className="nav-item"
            onClick={() => scrollToSection('mp-section-news')}
          >
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M8 2l1.5 3 3.5.5-2.5 2.5.6 3.5L8 10l-3.1 1.5.6-3.5L3 5.5l3.5-.5z" />
            </svg>
            <span className="nav-item-label">주요 뉴스</span>
          </button>
          <button type="button" className="nav-item" onClick={() => scrollToSection('mp-section-keywords')}>
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M3 3h10v2H3zm0 4h8v2H3zm0 4h6v2H3z" />
            </svg>
            <span className="nav-item-label">인기 키워드</span>
            <span className="nav-badge">{POPULAR_KEYWORDS.length}</span>
          </button>
        </nav>
        <div className="sidebar-footer">
          <div className="user-card">
            <div className="user-avatar">김</div>
            <div>
              <div className="user-name">김민준</div>
              <div className="user-plan">Pro 플랜</div>
            </div>
          </div>
        </div>
      </aside>

      <div className="main">
        <div className="topbar">
          <span className="topbar-title">뉴스 대시보드</span>
          <span className="topbar-sep" />
          <span className="breadcrumb">
            {dateLine} · {timeLine}
          </span>
          <div className="search-bar">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <circle cx="6.5" cy="6.5" r="4" />
              <path d="M11 11l2.5 2.5" />
            </svg>
            <input
              type="search"
              placeholder="뉴스 검색... (예: 삼성전자, 금리, AI)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="뉴스 검색"
            />
          </div>
          <div className="topbar-actions">
            <button type="button" className="icon-btn" aria-label="계정" onClick={() => onNavigate('me')}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <circle cx="8" cy="6" r="3" />
                <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="content">
          <div className="page-header" id="mp-section-overview">
            <div>
              <div className="page-title">오늘의 뉴스</div>
              <div className="page-subtitle">
                최근 업데이트: {timeLine} · 표시 {filtered.length}건
                {totalResults > 0 && ` · API 검색 결과 약 ${totalResults.toLocaleString('ko-KR')}건`}
                {loading && ' · 불러오는 중…'}
                {categoryId !== 'all' && ` · ${NEWS_CATEGORY_PILLS.find((p) => p.id === categoryId)?.label}`}
              </div>
            </div>
            <div className="page-header-actions">
              <button
                type="button"
                className="btn-ghost"
                style={filterPanelOpen ? { borderColor: 'var(--blue)', color: 'var(--blue)' } : undefined}
                onClick={() => setFilterPanelOpen((v) => !v)}
              >
                필터
                {(onlyAi || sentimentFilter !== 'all') && ' ·'}
                {onlyAi && ' AI'}
                {sentimentFilter !== 'all' && ' 감성'}
              </button>
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <select
                  className="btn-ghost news-dashboard-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="정렬"
                  style={{
                    appearance: 'none',
                    paddingRight: 22,
                    cursor: 'pointer',
                  }}
                >
                  <option value="time-desc">최신순</option>
                  <option value="time-asc">오래된순</option>
                  <option value="title">제목순</option>
                </select>
              </div>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              style={{
                marginBottom: 16,
                padding: '14px 18px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(248,113,113,0.4)',
                background: 'rgba(248,113,113,0.08)',
                color: 'var(--red)',
                fontSize: 13,
                lineHeight: 1.5,
              }}
            >
              <strong>NewsAPI</strong> {error}
              <div style={{ marginTop: 8, color: 'var(--text-secondary)', fontSize: 12 }}>
                프로젝트 루트에 <code style={{ color: 'var(--text-primary)' }}>.env</code> 파일을 만들고{' '}
                <code style={{ color: 'var(--text-primary)' }}>NEWSAPI_KEY=여기에_키</code> 를 넣은 뒤{' '}
                <code style={{ color: 'var(--text-primary)' }}>npm run dev</code> 를 다시 실행하세요. 키는{' '}
                <a href="https://newsapi.org/register" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)' }}>
                  newsapi.org
                </a>
                에서 발급합니다.
              </div>
            </div>
          )}

          {filterPanelOpen && (
            <div
              className="card"
              style={{ marginBottom: 16, padding: '14px 18px' }}
            >
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 10 }}>감성 필터</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                {[
                  { id: 'all', label: '전체' },
                  { id: 'positive', label: '긍정' },
                  { id: 'neutral', label: '중립' },
                  { id: 'negative', label: '부정' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`filter-pill${sentimentFilter === s.id ? ' active' : ''}`}
                    onClick={() => setSentimentFilter(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 13, color: 'var(--text-secondary)' }}>
                <input type="checkbox" checked={onlyAi} onChange={(e) => setOnlyAi(e.target.checked)} style={{ accentColor: 'var(--blue)' }} />
                AI 요약이 있는 기사만
              </label>
            </div>
          )}

          <div className="metrics-row" id="mp-section-metrics">
            <div className="metric-card blue">
              <div className="metric-label">불러온 기사</div>
              <div className="metric-value">{apiArticles.length}</div>
              <div className="metric-sub neutral">· 최근 7일 게재(KST) · 이번 응답</div>
            </div>
            <div className="metric-card green">
              <div className="metric-label">긍정 기사 비율</div>
              <div className="metric-value">{metrics.positivePct}%</div>
              <div className="metric-sub up">· 감성 태그 기준</div>
            </div>
            <div className="metric-card red">
              <div className="metric-label">부정 기사 비율</div>
              <div className="metric-value">{metrics.negativePct}%</div>
              <div className="metric-sub down">· 감성 태그 기준</div>
            </div>
            <div className="metric-card amber">
              <div className="metric-label">긴 요약 본문</div>
              <div className="metric-value">{metrics.aiDone}</div>
              <div className="metric-sub neutral">· 요약 80자↑ (NewsAPI)</div>
            </div>
          </div>

          <form className="search-hero" id="mp-section-search" onSubmit={onHeroSubmit}>
            <div className="search-hero-title">뉴스 검색 및 분석</div>
            <div className="search-hero-sub">키워드, 종목명, 카테고리로 뉴스를 검색하고 AI 요약을 받아보세요</div>
            <div className="search-input-wrap">
              <input
                className="search-big"
                type="search"
                placeholder="검색어를 입력하세요..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="뉴스 검색어"
              />
              <button type="submit" className="btn-search">
                검색
              </button>
            </div>
            <div className="filter-pills">
              {NEWS_CATEGORY_PILLS.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  className={`filter-pill${categoryId === pill.id ? ' active' : ''}`}
                  onClick={() => setCategoryId(pill.id)}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </form>

          <div className="ai-summary" id="mp-section-ai">
            <div className="ai-summary-header">
              <div className="ai-icon">
                <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                  <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.2l-3.7 2.1.7-4.1-3-2.9 4.2-.7z" />
                </svg>
              </div>
              <div className="ai-summary-title">Bedrock AI 오늘의 시장 요약</div>
            </div>
            <div className="ai-summary-text">
              아래 목록은 <strong>NewsAPI</strong>에서 한국어 기사를 실시간으로 가져옵니다. 검색어와 카테고리는 API 요청에 반영되며, 감성 필터는 제목·요약 키워드로 추정합니다. Bedrock 등 생성 AI 요약을 붙이려면 별도 백엔드에서 본문을 가공하면 됩니다.
            </div>
            <div className="ai-keywords">
              {['반도체', '금리동결', 'HBM4', '외국인매수', '환율', '차익실현'].map((k) => (
                <button
                  key={k}
                  type="button"
                  className="ai-keyword"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onKeywordClick(k)}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <div
            id="mp-section-news"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}
          >
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>주요 뉴스</span>
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>NewsAPI · 카드 클릭 시 원문</span>
          </div>

          <div className="news-grid">
            {featuredInView && <FeaturedNewsCard article={featuredInView} />}

            {gridArticles.length === 0 && !featuredInView && (
              <div className="card" style={{ gridColumn: '1 / -1', padding: 40, textAlign: 'center' }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>조건에 맞는 뉴스가 없습니다.</p>
                <button type="button" className="btn-accent" onClick={() => { setQuery(''); setCategoryId('all'); setSentimentFilter('all'); setOnlyAi(false) }}>
                  필터 초기화
                </button>
              </div>
            )}

            {gridArticles.map((article) => (
              <NewsArticleCard key={article.id} article={article} />
            ))}
          </div>

          {showNewsPager && (
            <div className="news-pagination">
              <button
                type="button"
                className="news-pagination-btn"
                disabled={newsPage <= 1}
                onClick={() => setNewsPage((p) => Math.max(1, p - 1))}
              >
                이전
              </button>
              <span className="news-pagination-status">
                {newsPage} / {totalNewsPages}
              </span>
              <button
                type="button"
                className="news-pagination-btn"
                disabled={newsPage >= totalNewsPages}
                onClick={() => setNewsPage((p) => Math.min(totalNewsPages, p + 1))}
              >
                다음
              </button>
            </div>
          )}

          <div className="card" id="mp-section-keywords" style={{ marginTop: 4 }}>
              <div className="card-header">
                <span className="card-title">
                  <span className="card-title-icon" />
                  인기 키워드
                </span>
              </div>
              <p className="mp-demo-hint" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                키워드를 누르면 상단 검색에 반영됩니다. 순위·증감률은 참고용 목업입니다.
              </p>
              <div className="card-body" style={{ padding: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {POPULAR_KEYWORDS.map((row) => (
                    <button
                      key={row.rank}
                      type="button"
                      onClick={() => onKeywordClick(row.kw)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '8px 0',
                        borderBottom: '1px solid var(--border)',
                        background: 'none',
                        borderLeft: 'none',
                        borderRight: 'none',
                        borderTop: 'none',
                        width: '100%',
                        cursor: 'pointer',
                        textAlign: 'left',
                        font: 'inherit',
                        color: 'inherit',
                      }}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', width: 14 }}>{row.rank}</span>
                      <span style={{ flex: 1, fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{row.kw}</span>
                      <div style={{ flex: 1, height: 3, background: 'var(--border)', borderRadius: 2 }}>
                        <div style={{ height: '100%', background: row.col, width: `${row.bar}%`, borderRadius: 2 }} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: row.col, width: 60, textAlign: 'right' }}>{row.chg}</span>
                    </button>
                  ))}
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  )
}
