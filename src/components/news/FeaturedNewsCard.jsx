import { newsSourceClassName } from './newsUtils'

export default function FeaturedNewsCard({ article }) {
  const pct = article.sentimentPct ?? 50
  const sentimentColor =
    article.sentiment === 'negative' ? 'var(--red)' : article.sentiment === 'neutral' ? 'var(--text-secondary)' : 'var(--green)'

  return (
    <div className="news-card featured">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="news-meta">
          <span className={newsSourceClassName(article.sourceType)}>{article.sourceLabel}</span>
          <span className="news-time">{article.time}</span>
        </div>
        <h3 className="news-title">{article.title}</h3>
        <p className="news-summary">{article.summary}</p>
        <div className="news-tags">
          {article.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="news-sentiment">
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: sentimentColor }}>
              {article.sentiment === 'negative' ? '부정' : article.sentiment === 'neutral' ? '중립' : '긍정'}
            </span>
            <div className="sentiment-bar" style={{ width: 80 }}>
              <div className="sentiment-fill" style={{ width: `${pct}%`, background: sentimentColor }} />
            </div>
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{pct}%</span>
          </div>
        </div>
      </div>
      <div
        style={{
          background: 'var(--bg-surface)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border)',
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
          기사 요약
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          {article.aiDetail ? (
            (() => {
              const t = article.aiDetail
              const h = article.aiDetailHighlight
              if (h && t.includes(h)) {
                const [a, ...rest] = t.split(h)
                const b = rest.join(h)
                return (
                  <>
                    {a}
                    <strong style={{ color: 'var(--text-primary)' }}>{h}</strong>
                    {b}
                  </>
                )
              }
              return t
            })()
          ) : (
            article.summary
          )}
        </div>
        {article.relatedStocks?.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 4 }}>
            {article.relatedStocks.map((s) => (
              <div
                key={s.code}
                style={{
                  background: 'var(--bg-card)',
                  borderRadius: 'var(--radius-sm)',
                  padding: 10,
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 4 }}>관련 종목</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{s.code}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--green)' }}>{s.chg}</div>
              </div>
            ))}
          </div>
        )}
        {article.url && (
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 12,
              fontFamily: 'var(--font-mono)',
              color: 'var(--blue)',
              marginTop: 4,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            원문 기사 보기 →
          </a>
        )}
      </div>
    </div>
  )
}
