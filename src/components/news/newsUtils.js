export function newsSourceClassName(sourceType) {
  if (sourceType === 'default') return 'news-source'
  return `news-source ${sourceType}`
}
