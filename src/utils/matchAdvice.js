/**
 * 태그 배열과 조언 JSON을 매칭해서 가장 관련 있는 조언 반환
 * advice: { id, tags, mood, text }[]
 */
export function matchAdvice(inputTags, adviceList) {
  if (!inputTags || inputTags.length === 0) return null

  const scored = adviceList.map((advice) => {
    const overlap = advice.tags.filter((t) => inputTags.includes(t)).length
    return { ...advice, score: overlap }
  })

  const best = scored
    .filter((a) => a.score > 0)
    .sort((a, b) => b.score - a.score)

  return best.length > 0 ? best[0] : null
}
