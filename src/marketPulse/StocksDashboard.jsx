import { useEffect, useMemo, useState } from 'react'
import { loadStocksDashboard } from '../services/stocksApi'

function fmtMoneyKRW(n) {
  if (!Number.isFinite(n)) return '—'
  return new Intl.NumberFormat('ko-KR').format(n)
}

function fmtSigned(n, digits = 2) {
  if (!Number.isFinite(n)) return '—'
  const s = n > 0 ? '+' : ''
  return `${s}${n.toFixed(digits)}`
}

function fmtSignedPct(n, digits = 2) {
  if (!Number.isFinite(n)) return '—'
  const s = n > 0 ? '+' : ''
  return `${s}${n.toFixed(digits)}%`
}

function dirFromChange(n) {
  if (!Number.isFinite(n)) return 'flat'
  return n > 0 ? 'up' : n < 0 ? 'down' : 'flat'
}

function opStyle(op) {
  if (op === '강력매수') return { bg: 'rgba(52,211,153,0.12)', color: 'var(--green)' }
  if (op === '매수') return { bg: 'rgba(96,165,250,0.12)', color: 'var(--blue)' }
  return { bg: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }
}

function badgeStyle(badge) {
  if (badge === '신규') return { color: 'var(--amber)', border: 'rgba(251,191,36,0.3)' }
  if (badge === '유지') return { color: 'var(--text-muted)', border: 'var(--border)' }
  return { color: 'var(--red)', border: 'rgba(248,113,113,0.3)' }
}

function formatNowKo() {
  const d = new Date()
  const date = d.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' })
  const weekday = d.toLocaleDateString('ko-KR', { weekday: 'long' })
  const time = d.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })
  return { dateLine: `${date} · ${weekday}`, timeLine: time }
}

export default function StocksDashboard({ onNavigate }) {
  const { dateLine, timeLine } = useMemo(() => formatNowKo(), [])
  const [data, setData] = useState(null)

  useEffect(() => {
    let alive = true
    loadStocksDashboard()
      .then((d) => {
        if (alive) setData(d)
      })
      .catch(() => {
        if (alive) setData(null)
      })
    return () => {
      alive = false
    }
  }, [])

  const quotesBySymbol = data?.quotesBySymbol || {}
  const usdKrw = data?.usdKrw ?? null

  const scrollToSection = (id) => {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const sectorCells = data?.sectorCells || []
  const sectorHeatmapCount = data?.sectorHeatmapCount ?? sectorCells.length
  const watchlist = data?.watchlist || []
  const tickers = data?.tickers || []
  const indexStrip = data?.indexStrip || []
  const aiRecs = data?.aiRecs || []

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M2 12l3-5 3 2 3-6 3 3v6H2z" />
            </svg>
          </div>
          <div>
            <div className="logo-text">MarketPulse</div>
          </div>
        </div>
        <nav className="sidebar-nav" aria-label="주식 대시보드 섹션">
          <div className="nav-section-label">메인 메뉴</div>
          <button type="button" className="nav-item" onClick={() => onNavigate('news')}>
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M2 3h12v2H2zm0 4h8v2H2zm0 4h10v2H2z" />
            </svg>
            <span className="nav-item-label">뉴스 대시보드</span>
          </button>
          <button type="button" className="nav-item active" onClick={() => scrollToSection('mp-stock-overview')}>
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M2 12l3-5 3 2 3-6 3 3v6H2z" />
            </svg>
            <span className="nav-item-label">주식 대시보드</span>
          </button>
          <div className="nav-section-label">주식</div>
          <button type="button" className="nav-item" onClick={() => scrollToSection('mp-stock-overview')}>
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M2 12l3-5 3 2 3-6 3 3v6H2z" />
            </svg>
            <span className="nav-item-label">오늘의 시장</span>
          </button>
          <button type="button" className="nav-item" onClick={() => scrollToSection('mp-stock-main')}>
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <path d="M2 4h12v2H2zM2 7h12v2H2zM2 10h12v2H2z" />
            </svg>
            <span className="nav-item-label">주요 종목</span>
          </button>
          <button type="button" className="nav-item" onClick={() => scrollToSection('mp-stock-keywords')}>
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <rect x="2" y="8" width="3" height="6" />
              <rect x="6.5" y="5" width="3" height="9" />
              <rect x="11" y="2" width="3" height="12" />
            </svg>
            <span className="nav-item-label">섹터 히트맵</span>
            <span className="nav-badge">{sectorHeatmapCount}</span>
          </button>
          <button type="button" className="nav-item" onClick={() => scrollToSection('mp-stock-ai-recs')}>
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
              <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 8h6M8 5v6" />
            </svg>
            <span className="nav-item-label">AI 종목 추천</span>
            <span className="nav-badge">{aiRecs.length}</span>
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
        <div className="ticker-bar">
          {[
            ...tickers,
            ['USD/KRW', usdKrw ? usdKrw.toFixed(1) : '—', usdKrw ? 'LIVE' : '—', usdKrw ? 'up' : 'down'],
          ].map(([sym, prc, chg, dir]) => (
            <div key={sym} className="ticker-item">
              <span className="ticker-sym">{sym}</span>
              <span className="ticker-prc">{prc}</span>
              <span className={`ticker-chg ${dir}`}>{chg}</span>
            </div>
          ))}
        </div>

        <div className="topbar">
          <span className="topbar-title">주식 대시보드</span>
          <span className="topbar-sep" />
          <span className="breadcrumb">
            {dateLine} · {timeLine}
          </span>
          <div className="search-bar">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <circle cx="6.5" cy="6.5" r="4" />
              <path d="M11 11l2.5 2.5" />
            </svg>
            <input type="search" placeholder="종목명 또는 코드 검색..." />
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
          <div id="mp-stock-overview">
          <div className="page-header">
            <div>
              <div className="page-title">오늘의 시장</div>
              <div className="page-subtitle">지수·환율·시장 동향 · {timeLine} 기준</div>
            </div>
            <div className="page-header-actions">
              <button type="button" className="btn-ghost">
              내보내기
              </button>
              <button type="button" className="btn-accent">
                + 관심 종목 추가
              </button>
            </div>
          </div>

          {/* 더미 데이터 모드: 외부 API 호출 없음 */}

          <div className="metrics-row">
            <div className="metric-card green">
              <div className="metric-label">KOSPI</div>
              <div className="metric-value">2,548</div>
              <div className="metric-sub up">↑ +0.65% (+16.42)</div>
            </div>
            <div className="metric-card red">
              <div className="metric-label">KOSDAQ</div>
              <div className="metric-value">715.48</div>
              <div className="metric-sub down">↓ -0.24% (-1.72)</div>
            </div>
            <div className="metric-card green">
              <div className="metric-label">거래대금</div>
              <div className="metric-value">12.4조</div>
              <div className="metric-sub up">↑ 14% 평균 대비</div>
            </div>
            <div className="metric-card blue">
              <div className="metric-label">외국인 순매수</div>
              <div className="metric-value">+3,420억</div>
              <div className="metric-sub neutral">· 4거래일 연속</div>
            </div>
          </div>

          <div className="index-strip">
            {indexStrip.map(([name, val, chg, dir]) => (
              <div key={name} className="index-card">
                <div className="index-name">{name}</div>
                <div className="index-val">{val}</div>
                <div className={`index-chg ${dir}`}>{chg}</div>
              </div>
            ))}
          </div>
          </div>

          <div id="mp-stock-main">
          <div className="two-col">
            <div className="chart-area">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>
                      삼성전자{' '}
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>005930</span>
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 700, color: 'var(--text-primary)' }}>
                      {fmtMoneyKRW(quotesBySymbol['005930']?.price)}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 14,
                        color: dirFromChange(quotesBySymbol['005930']?.change) === 'down' ? 'var(--red)' : 'var(--green)',
                      }}
                    >
                      {dirFromChange(quotesBySymbol['005930']?.change) === 'down' ? '▼' : '▲'}{' '}
                      {fmtSigned(quotesBySymbol['005930']?.change, 0)} ({fmtSignedPct(quotesBySymbol['005930']?.changePct)})
                    </span>
                  </div>
                </div>
                <div className="chart-controls">
                  {['1일', '1주', '1달', '3달', '1년'].map((p, i) => (
                    <button key={p} type="button" className={`chart-period${i === 1 ? ' active' : ''}`}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="chart-placeholder">
                <svg className="chart-svg" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden>
                  <line x1="0" y1="50" x2="600" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  <defs>
                    <linearGradient id="chartGradMp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,140 C30,135 60,145 90,130 C120,115 150,120 180,100 C210,80 240,90 270,75 C300,60 330,80 360,70 C390,60 420,65 450,50 C480,35 510,55 540,45 C570,35 590,40 600,38 L600,200 L0,200 Z"
                    fill="url(#chartGradMp)"
                  />
                  <path
                    d="M0,140 C30,135 60,145 90,130 C120,115 150,120 180,100 C210,80 240,90 270,75 C300,60 330,80 360,70 C390,60 420,65 450,50 C480,35 510,55 540,45 C570,35 590,40 600,38"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="2"
                  />
                  <circle cx="600" cy="38" r="4" fill="#60A5FA" />
                  <circle cx="600" cy="38" r="8" fill="#60A5FA" opacity="0.2" />
                  <text x="6" y="48" fill="#3E5068" fontFamily="JetBrains Mono" fontSize="9">
                    76,000
                  </text>
                  <text x="6" y="98" fill="#3E5068" fontFamily="JetBrains Mono" fontSize="9">
                    74,500
                  </text>
                  <text x="6" y="148" fill="#3E5068" fontFamily="JetBrains Mono" fontSize="9">
                    73,000
                  </text>
                </svg>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'var(--text-muted)',
                  marginTop: 8,
                }}
              >
                {['03.31', '04.01', '04.02', '04.03', '04.04', '04.05'].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>

            <div id="mp-stock-watchlist" className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="card-header">
                <span className="card-title">
                  <span className="card-title-icon" />
                  관심 종목
                </span>
                <span className="card-action">편집</span>
              </div>
              <div style={{ flex: 1, overflowY: 'auto' }}>
                {watchlist.map((w) => {
                  const q = quotesBySymbol[w.symbol]
                  const dir = dirFromChange(q?.change)
                  const chgTxt =
                    q?.changePct == null ? '—' : `${dir === 'down' ? '▼' : '▲'} ${fmtSignedPct(q.changePct)}`
                  return (
                  <div key={w.symbol} className="watchlist-item">
                    <div>
                      <div className="watchlist-sym">{w.symbol}</div>
                      <div className="watchlist-name-text">{w.name}</div>
                    </div>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                      <div className="watchlist-price-col">
                        <span className="watchlist-price">{q?.price == null ? '—' : fmtMoneyKRW(q.price)}</span>
                        <div className={`watchlist-chg ${dir === 'down' ? 'down' : 'up'}`}>{chgTxt}</div>
                      </div>
                    </div>
                  </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">
                <span className="card-title-icon" />
                시장 주요 종목
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="card-action">KOSPI</span>
                <span className="card-action" style={{ borderColor: 'rgba(96,165,250,0.3)', color: 'var(--blue)', background: 'var(--blue-dim)' }}>
                  KOSDAQ
                </span>
                <span className="card-action">전체</span>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="stock-table">
                <thead>
                  <tr>
                    <th>종목</th>
                    <th>현재가</th>
                    <th>등락률</th>
                    <th>거래량</th>
                    <th>시가총액</th>
                    <th>52주 고가</th>
                    <th>추이</th>
                  </tr>
                </thead>
                <tbody>
                  {watchlist.map((w) => {
                    const q = quotesBySymbol[w.symbol]
                    const dir = dirFromChange(q?.change)
                    const chg = q?.change == null ? null : q.change
                    const pct = q?.changePct == null ? null : q.changePct
                    const bars = q?.bars || [10, 14, 12, 16, 13, 15, 11]
                    return (
                    <tr key={w.symbol}>
                      <td>
                        <div className="stock-symbol">{w.symbol}</div>
                        <div className="stock-name">{w.name}</div>
                      </td>
                      <td>
                        <span className="stock-price">{q?.price == null ? '—' : fmtMoneyKRW(q.price)}</span>
                      </td>
                      <td>
                        <div className={`stock-change ${dir === 'down' ? 'down' : 'up'}`}>
                          {dir === 'down' ? '▼' : '▲'} {chg == null ? '—' : fmtSigned(chg, 0)} ({pct == null ? '—' : fmtSignedPct(pct)})
                        </div>
                      </td>
                      <td>
                        <span className="stock-vol">{q?.volume == null ? '—' : q.volume.toLocaleString('ko-KR')}</span>
                      </td>
                      <td>
                        <span className="stock-vol">{q?.cap || '—'}</span>
                      </td>
                      <td>
                        <span className="stock-vol">{q?.high52 == null ? '—' : fmtMoneyKRW(q.high52)}</span>
                      </td>
                      <td>
                        <div className="mini-chart">
                          {bars.map((h, i) => (
                            <div
                              key={i}
                              className="mini-bar"
                              style={{
                                height: h,
                                background: dir === 'down' ? 'var(--red)' : 'var(--green)',
                              }}
                            />
                          ))}
                        </div>
                      </td>
                    </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
          </div>

          <div id="mp-stock-keywords" className="two-col" style={{ marginTop: 20, marginBottom: 20 }}>
            <div className="card">
              <div className="card-header">
                <span className="card-title">
                  <span className="card-title-icon" style={{ background: 'var(--amber)' }} />
                  섹터 히트맵
                </span>
                <span className="card-action">전체 섹터</span>
              </div>
              <div className="card-body">
                <div className="heatmap-grid">
                  {sectorCells.map(([cls, label, val]) => (
                    <div key={label} className={`heatmap-cell ${cls}`}>
                      <div className="heatmap-name">{label}</div>
                      <div className="heatmap-val">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div id="mp-stock-ai-recs" className="card">
              <div className="card-header">
                <span className="card-title">
                  <span className="card-title-icon" style={{ background: 'var(--green)' }} />
                  AI 종목 추천
                </span>
                <span className="card-action">전체 보기</span>
              </div>
              <div className="card-body" style={{ padding: '14px 18px' }}>
                <div
                  style={{
                    background: 'rgba(167,139,250,0.06)',
                    border: '1px solid rgba(167,139,250,0.15)',
                    borderRadius: 'var(--radius-md)',
                    padding: 12,
                    marginBottom: 14,
                  }}
                >
                  <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#A78BFA', marginBottom: 6, letterSpacing: '0.06em' }}>AI INSIGHT</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    현재 시장 상황에서 <strong style={{ color: 'var(--text-primary)' }}>반도체·AI 관련주</strong>의 모멘텀이 강합니다. 단기 조정 시 분할 매수 전략 고려.
                  </div>
                </div>
                {aiRecs.map((r) => {
                  const os = opStyle(r.op)
                  const bs = badgeStyle(r.badge)
                  return (
                    <div key={r.code} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{r.name}</div>
                        <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{r.code}</div>
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          fontFamily: 'var(--font-mono)',
                          padding: '3px 8px',
                          borderRadius: 3,
                          background: os.bg,
                          color: os.color,
                        }}
                      >
                        {r.op}
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: r.dir === 'up' ? 'var(--green)' : 'var(--red)' }}>{r.chg}</div>
                      <div
                        style={{
                          fontSize: 10,
                          fontFamily: 'var(--font-mono)',
                          color: bs.color,
                          border: `1px solid ${bs.border}`,
                          padding: '2px 6px',
                          borderRadius: 3,
                        }}
                      >
                        {r.badge}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
