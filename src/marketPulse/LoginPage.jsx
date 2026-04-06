export default function LoginPage({ onNavigate }) {
  return (
    <div className="auth-page">
      <div className="auth-nav">
        <div className="logo-icon">
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M2 3h12v2H2zm0 4h8v2H2zm0 4h10v2H2z" fill="#0D1220" />
          </svg>
        </div>
        <span className="logo-text" style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700 }}>
          MarketPulse
        </span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>계정이 없으신가요?</span>
          <button type="button" className="btn-auth-nav" onClick={() => onNavigate('register')}>
            회원가입
          </button>
        </div>
      </div>
      <div className="auth-body">
        <div className="auth-left">
          <div className="auth-eyebrow">AI 기반 금융 인텔리전스</div>
          <div className="auth-headline">
            시장을 읽는 새로운
            <br />
            방법, <span>MarketPulse</span>
          </div>
          <div className="auth-desc">
            Amazon Bedrock AI가 수천 개의 뉴스와 주식 데이터를 실시간으로 분석하여 당신에게 가장 중요한 인사이트만 전달합니다.
          </div>
          <div className="feature-list">
            <div className="feature-item">
              <div className="feature-icon blue">
                <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                  <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.2l-3.7 2.1.7-4.1-3-2.9 4.2-.7z" />
                </svg>
              </div>
              <div>
                <div className="feature-text-title">AI 뉴스 요약</div>
                <div className="feature-text-desc">Bedrock AI가 주요 뉴스를 요약하고 시장 영향을 분석합니다</div>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon green">
                <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                  <path d="M2 12l3-5 3 2 3-6 3 3v6H2z" />
                </svg>
              </div>
              <div>
                <div className="feature-text-title">실시간 주식 데이터</div>
                <div className="feature-text-desc">KOSPI, KOSDAQ 전 종목 실시간 시세 및 차트 제공</div>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon amber">
                <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                  <path d="M8 2C4.7 2 2 4.7 2 8s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm1 8.5L5.5 8 7 6.5l1.3 1.3L11 5l1.5 1.5L9 10.5z" />
                </svg>
              </div>
              <div>
                <div className="feature-text-title">심화 분석</div>
                <div className="feature-text-desc">시장 흐름을 한눈에 파악할 수 있도록 핵심 지표를 정리합니다</div>
              </div>
            </div>
          </div>
        </div>
        <div className="auth-right">
          <div className="form-title">다시 만나서 반갑습니다</div>
          <div className="form-subtitle">계정에 로그인하여 시장 인사이트를 확인하세요</div>
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">
              이메일 주소
            </label>
            <input id="login-email" className="form-input" type="email" placeholder="your@email.com" autoComplete="email" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="login-password">
              비밀번호
            </label>
            <input id="login-password" className="form-input" type="password" placeholder="비밀번호를 입력하세요" autoComplete="current-password" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div className="form-check" style={{ marginBottom: 0 }}>
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">로그인 상태 유지</label>
            </div>
            <button type="button" style={{ fontSize: 13, color: 'var(--blue)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
              비밀번호 찾기
            </button>
          </div>
          <button type="button" className="btn-primary">
            로그인
          </button>
          <div className="auth-divider">
            <span>또는</span>
          </div>
          <button type="button" className="btn-social" aria-label="Google로 로그인">
            <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden>
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.3 6.3 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.1-.1-2.2-.4-3.5z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.3 6.3 29.4 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.3 0 10.1-2 13.7-5.2l-6.3-5.2C29.3 35.9 26.8 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.6 5.1C9.3 40.2 16.1 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1 3-3.1 5.3-5.9 6.9l6.3 5.2C39.9 36.3 44 30.8 44 24c0-1.1-.1-2.2-.4-3.5z"/>
            </svg>
            Google로 로그인
          </button>
          <div className="form-link">
            계정이 없으신가요?{' '}
            <button type="button" className="link" onClick={() => onNavigate('register')}>
              회원가입
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
