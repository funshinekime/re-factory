/**
 * records 배열에서 태그 빈도 + 유형 비율 계산
 */
export function analyzePatterns(records) {
  const tagCount = {}
  const typeCount = { fail: 0, avoid: 0, success: 0 }

  for (const record of records) {
    if (record.type in typeCount) typeCount[record.type]++
    for (const tag of record.tags ?? []) {
      tagCount[tag] = (tagCount[tag] ?? 0) + 1
    }
  }

  const sortedTags = Object.entries(tagCount)
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count]) => ({ tag, count }))

  const total = records.length || 1
  const typeRatio = {
    fail: Math.round((typeCount.fail / total) * 100),
    avoid: Math.round((typeCount.avoid / total) * 100),
    success: Math.round((typeCount.success / total) * 100),
  }

  return { sortedTags, typeRatio, total: records.length }
}
