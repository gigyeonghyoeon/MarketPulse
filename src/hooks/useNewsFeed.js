import { useCallback, useEffect, useRef, useState } from 'react'
import { kstLast7DaysFromTo } from '../lib/kstNewsDateRange'
import { buildNewsApiQuery, fetchNewsEverything } from '../services/newsApi'

const DEBOUNCE_MS = 450
/** NewsAPI everything: pageSize 최대 100. `.env`에 VITE_NEWS_PAGE_SIZE=50 처럼 1~100으로 조절. */
const NEWSAPI_PAGE_SIZE_MAX = 100

function resolvedNewsPageSize() {
  const raw = import.meta.env.VITE_NEWS_PAGE_SIZE
  const n = raw === undefined || raw === '' ? NaN : Number(raw)
  if (!Number.isFinite(n) || n < 1) return NEWSAPI_PAGE_SIZE_MAX
  return Math.min(NEWSAPI_PAGE_SIZE_MAX, Math.floor(n))
}

export function useNewsFeed(query, categoryId) {
  const [articles, setArticles] = useState([])
  const [totalResults, setTotalResults] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const firstRun = useRef(true)

  const runFetch = useCallback(async (signal) => {
    const apiQuery = buildNewsApiQuery(query, categoryId)
    const { from, to } = kstLast7DaysFromTo()
    const { articles: next, totalResults: tr } = await fetchNewsEverything({
      q: apiQuery,
      categoryId,
      pageSize: resolvedNewsPageSize(),
      page: 1,
      signal,
      from,
      to,
    })
    setArticles(next)
    setTotalResults(tr)
  }, [query, categoryId])

  useEffect(() => {
    const ac = new AbortController()
    const delay = firstRun.current ? 0 : DEBOUNCE_MS
    firstRun.current = false

    const t = setTimeout(async () => {
      setLoading(true)
      setError(null)
      try {
        await runFetch(ac.signal)
      } catch (e) {
        if (e.name === 'AbortError') return
        setError(e.message || String(e))
        setArticles([])
        setTotalResults(0)
      } finally {
        setLoading(false)
      }
    }, delay)

    return () => {
      clearTimeout(t)
      ac.abort()
    }
  }, [runFetch])

  return { articles, totalResults, loading, error }
}
