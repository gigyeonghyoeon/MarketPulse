/**
 * NewsAPI에는 감성 태그가 없어 제목·요약 키워드로 대략 분류합니다.
 */
export function guessNewsSentiment(title, description) {
  const t = `${title} ${description}`

  const neg = /하락|악화|우려|불안|리스크|폭락|침체|규제|제재|충돌|갈등|적자|부실/i
  const pos = /상승|호재|긍정|확대|성장|강세|최고|돌파|확대|투자|수주|계약|인상/i

  if (neg.test(t) && !pos.test(t)) {
    return { sentiment: 'negative', sentimentPct: 38 }
  }
  if (pos.test(t) && !neg.test(t)) {
    return { sentiment: 'positive', sentimentPct: 72 }
  }
  return { sentiment: 'neutral', sentimentPct: 52 }
}
