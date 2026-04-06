function matchesQuery(article, q) {
  if (!q.trim()) return true
  const needle = q.trim().toLowerCase()
  const hay = [article.title, article.summary, ...(article.tags || [])].join(' ').toLowerCase()
  return hay.includes(needle)
}

function matchesSentiment(article, sentiment) {
  if (sentiment === 'all') return true
  return article.sentiment === sentiment
}

export function filterAndSortNews(articles, { categoryId, query, sentiment, sortBy, onlyAi, skipTextSearch = false }) {
  let list = articles.filter((a) => {
    if (categoryId !== 'all' && a.categoryId !== categoryId) return false
    if (!skipTextSearch && !matchesQuery(a, query)) return false
    if (!matchesSentiment(a, sentiment)) return false
    if (onlyAi && !a.hasAi) return false
    return true
  })

  list = [...list].sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title, 'ko')
    if (sortBy === 'time-asc') return a.publishedAt - b.publishedAt
    return b.publishedAt - a.publishedAt
  })

  return list
}
