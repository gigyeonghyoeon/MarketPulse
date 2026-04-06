import { useMemo } from 'react'

function formatNowKo() {
  const d = new Date()
  const date = d.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' })
  const weekday = d.toLocaleDateString('ko-KR', { weekday: 'long' })
  const time = d.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })
  return { dateLine: `${date} · ${weekday}`, timeLine: time }
}

const DEFAULT_PROFILE = {
  name: '김민준',
  email: 'minjun.kim@example.com',
  joinedAt: '2026-04-06',
}

export default function MyPage({ onNavigate }) {
  const { dateLine, timeLine } = useMemo(() => formatNowKo(), [])

  const scrollToSection = (id) => {
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const profile = DEFAULT_PROFILE

  return (
    <div className="app">
      <div className="main">
        <div className="topbar">
          <span className="topbar-title">마이페이지</span>
          <span className="topbar-sep" />
          <span className="breadcrumb">
            {dateLine} · {timeLine}
          </span>
          <div className="topbar-actions">
            <button type="button" className="btn-ghost" onClick={() => onNavigate('news')}>
              대시보드로
            </button>
          </div>
        </div>

        <div className="content">
          <div className="page-header" id="mp-me-overview">
            <div>
              <div className="page-title">프로필</div>
              <div className="page-subtitle">계정 정보와 개인화 설정을 관리합니다</div>
            </div>
            <div className="page-header-actions">
              <button type="button" className="btn-ghost">
                로그아웃
              </button>
            </div>
          </div>

          <div className="metrics-row">
            <div className="metric-card blue">
              <div className="metric-label">관심 종목</div>
              <div className="metric-value">6</div>
              <div className="metric-sub neutral">· 더미 데이터</div>
            </div>
            <div className="metric-card green">
              <div className="metric-label">최근 접속</div>
              <div className="metric-value">오늘</div>
              <div className="metric-sub neutral">· {timeLine} 기준</div>
            </div>
            <div className="metric-card amber">
              <div className="metric-label">가입일</div>
              <div className="metric-value">{profile.joinedAt}</div>
              <div className="metric-sub neutral">· 더미 데이터</div>
            </div>
            <div className="metric-card red">
              <div className="metric-label">상태</div>
              <div className="metric-value">정상</div>
              <div className="metric-sub neutral">· 더미 데이터</div>
            </div>
          </div>

          <div className="two-col" style={{ marginBottom: 20 }}>
            <div className="card">
              <div className="card-header">
                <span className="card-title">
                  <span className="card-title-icon" />
                  기본 정보
                </span>
                <span className="card-action">편집</span>
              </div>
              <div className="card-body">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 6 }}>이름</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{profile.name}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 6 }}>이메일</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{profile.email}</div>
                  </div>
                </div>
                {/* 기본 정보 하단 옵션 태그 제거 */}
              </div>
            </div>
          </div>

          <div className="card" id="mp-me-watchlist" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <span className="card-title">
                <span className="card-title-icon" />
                관심 종목
              </span>
              <span className="card-action">+ 추가</span>
            </div>
            <div className="card-body">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                {['반도체', '2차전지', '금융', '바이오'].map((g) => (
                  <button key={g} type="button" className="filter-pill">
                    {g}
                  </button>
                ))}
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="stock-table">
                  <thead>
                    <tr>
                      <th>종목</th>
                      <th>메모</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['005930', '삼성전자', '장기'],
                      ['000660', 'SK하이닉스', '분할매수'],
                      ['035420', 'NAVER', '실적 확인'],
                    ].map(([code, name, memo]) => (
                      <tr key={code}>
                        <td>
                          <div className="stock-symbol">{code}</div>
                          <div className="stock-name">{name}</div>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <span className="stock-vol">{memo}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

