const REGISTER_PERKS = [
  { text: 'AI 뉴스 요약 및 감성 분석', col: 'green' },
  { text: '주식 대시보드 주요 지표', col: 'blue' },
  { text: '관심 종목 기반 모니터링', col: 'blue' },
  { text: '섹터/시장 흐름 한눈에 보기', col: 'amber' },
]

function perkDotColor(col) {
  if (col === 'green') return { bg: 'var(--green-dim)', fill: 'var(--green)' }
  if (col === 'blue') return { bg: 'var(--blue-dim)', fill: 'var(--blue)' }
  return { bg: 'var(--amber-dim)', fill: 'var(--amber)' }
}

export default function RegisterPage({ onNavigate }) {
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
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>이미 계정이 있으신가요?</span>
          <button type="button" className="btn-auth-nav" onClick={() => onNavigate('login')}>
            로그인
          </button>
        </div>
      </div>
      <div className="auth-body">
        <div className="auth-left">
          <div className="auth-eyebrow">지금 시작하기</div>
          <div className="auth-headline">
            30초만에
            <br />
            <span>시작</span>해보세요
          </div>
          <div className="auth-desc">몇 가지 정보만 입력하면 바로 대시보드를 사용할 수 있습니다.</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
            {REGISTER_PERKS.map((p) => {
              const c = perkDotColor(p.col)
              return (
                <div key={p.text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      background: c.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill={c.fill} aria-hidden>
                      <path d="M1.5 5l2.5 2.5 5-5" />
                    </svg>
                  </div>
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{p.text}</span>
                </div>
              )
            })}
          </div>
          {/* 리뷰/후기 영역 제거 */}
        </div>
        <div className="auth-right">
          <div className="form-title">계정 만들기</div>
          <div className="form-subtitle">필수 정보를 입력해 계정을 생성하세요</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-first">
                이름
              </label>
              <input id="reg-first" className="form-input" type="text" placeholder="홍" autoComplete="given-name" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-last">
                성
              </label>
              <input id="reg-last" className="form-input" type="text" placeholder="길동" autoComplete="family-name" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">
              이메일 주소
            </label>
            <input id="reg-email" className="form-input" type="email" placeholder="your@email.com" autoComplete="email" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="reg-password">
              비밀번호
            </label>
            <input id="reg-password" className="form-input" type="password" placeholder="8자 이상, 영문+숫자 포함" autoComplete="new-password" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="reg-password2">
              비밀번호 확인
            </label>
            <input id="reg-password2" className="form-input" type="password" placeholder="비밀번호를 다시 입력하세요" autoComplete="new-password" />
          </div>
          <div className="form-check">
            <input type="checkbox" id="agree" />
            <label htmlFor="agree" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              <button type="button" style={{ color: 'var(--blue)', background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit' }}>
                이용약관
              </button>{' '}
              및{' '}
              <button type="button" style={{ color: 'var(--blue)', background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit' }}>
                개인정보처리방침
              </button>
              에 동의합니다
            </label>
          </div>
          <button type="button" className="btn-primary">
            계정 만들기
          </button>
          <div className="form-link">
            이미 계정이 있으신가요?{' '}
            <button type="button" className="link" onClick={() => onNavigate('login')}>
              로그인
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
