import { newsSourceClassName } from './newsUtils'

export default function NewsArticleCard({ article, onClick }) {
  const handleActivate = () => {
    if (article.url) {
      window.open(article.url, '_blank', 'noopener,noreferrer')
    }
    onClick?.()
  }

  return (
    <article
      className="news-card"
      onClick={handleActivate}
      onKeyDown={(e) => e.key === 'Enter' && handleActivate()}
      role="button"
      tabIndex={0}
    >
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
    </article>
  )
}
