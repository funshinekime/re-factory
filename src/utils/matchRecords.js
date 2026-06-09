/**
 * 입력 태그와 기존 records를 매칭해서 유사 과거 기록 반환
 * excludeId: 현재 편집 중인 기록은 결과에서 제외
 */
export function matchRecords(inputTags, records, excludeId = null) {
  if (!inputTags || inputTags.length === 0) return []

  return records
    .filter((r) => r.id !== excludeId)
    .map((r) => {
      const overlap = (r.tags ?? []).filter((t) => inputTags.includes(t)).length
      return { ...r, matchScore: overlap }
    })
    .filter((r) => r.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3)
}

/**
 * matchRecords 결과에서 도 선생 말풍선에 쓸 인용구 추출
 * my_pattern → future_action 순으로 우선
 */
export function pickQuote(record) {
  if (record.future_action?.trim()) return record.future_action
  if (record.my_pattern?.trim()) return record.my_pattern
  return null
}
