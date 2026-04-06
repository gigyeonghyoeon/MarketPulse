/**
 * NewsAPI everything의 from/to에 넣을 날짜(YYYY-MM-DD), 한국(Asia/Seoul) 달력 기준.
 */
export function kstTodayDateString() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

export function kstTodayFromTo() {
  const d = kstTodayDateString()
  return { from: d, to: d }
}

const kstYmdFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/**
 * NewsAPI from/to: 한국 달력 기준 오늘 포함 이전 6일 → 총 7일 구간.
 */
export function kstLast7DaysFromTo() {
  const to = kstYmdFmt.format(new Date())
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const y = Number(parts.find((p) => p.type === 'year').value)
  const mo = Number(parts.find((p) => p.type === 'month').value)
  const da = Number(parts.find((p) => p.type === 'day').value)
  const anchor = new Date(
    `${y}-${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}T12:00:00+09:00`,
  )
  const fromMs = anchor.getTime() - 6 * 24 * 60 * 60 * 1000
  const from = kstYmdFmt.format(new Date(fromMs))
  return { from, to }
}
