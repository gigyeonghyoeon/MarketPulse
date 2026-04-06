const TABS = [
  { id: 'news', label: '뉴스 대시보드' },
  { id: 'stocks', label: '주식 대시보드' },
  { id: 'me', label: '마이페이지' },
  { id: 'login', label: '로그인' },
  { id: 'register', label: '회원가입' },
]

export default function DemoNav({ activePage, onSelect }) {
  return (
    <nav className="demo-nav" aria-label="데모 페이지 전환">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`demo-tab${activePage === tab.id ? ' active' : ''}`}
          onClick={() => onSelect(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
