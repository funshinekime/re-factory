import { useState, useEffect } from 'react'
import { analyzePatterns } from '../utils/analyzePatterns'

const LAST_VISIT_KEY = 're-factory-last-visit'
const SESSION_MSG_KEY = 're-factory-session-msg'

function getDaysSinceLastVisit() {
  const last = localStorage.getItem(LAST_VISIT_KEY)
  if (!last) return null
  return Math.floor((Date.now() - new Date(last).getTime()) / 86400000)
}

const FALLBACKS = [
  { message: '왔어. 뭔가 기록할 게 생겼구나.', mood: 'welcome' },
  { message: '어, 또 왔네.', mood: 'welcome' },
  { message: '흙처럼 쌓여야 뭔가 되지.', mood: 'listening' },
  { message: '오랜만이야. 그동안 뭔 일 있었어?', mood: 'welcome' },
  { message: '기록이 쌓일수록 패턴이 보여. 계속 써.', mood: 'praise' },
]

export function useDoSaengnim(records) {
  const [message, setMessage] = useState('')
  const [mood, setMood] = useState('welcome')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 같은 세션이면 재호출 없이 캐시 사용
    const cached = sessionStorage.getItem(SESSION_MSG_KEY)
    if (cached) {
      const parsed = JSON.parse(cached)
      setMessage(parsed.message)
      setMood(parsed.mood)
      setLoading(false)
      return
    }

    const generate = async () => {
      const { sortedTags, typeRatio, total } = analyzePatterns(records)
      const topTags = sortedTags.slice(0, 3).map((t) => t.tag)
      const days = getDaysSinceLastVisit()

      localStorage.setItem(LAST_VISIT_KEY, new Date().toISOString())

      const context = [
        `총 기록: ${total}개`,
        total > 0 ? `자주 쓰는 태그: ${topTags.join(', ') || '없음'}` : null,
        total > 0 ? `유형 — 실패 ${typeRatio.fail}% / 회피 ${typeRatio.avoid}% / 성공 ${typeRatio.success}%` : null,
        days === null ? '첫 방문' : days === 0 ? '오늘 이미 방문함' : `마지막 방문: ${days}일 전`,
      ].filter(Boolean).join('\n')

      try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-allow-browser': 'true',
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            model: 'claude-haiku-4-5-20251001',
            max_tokens: 120,
            system: `너는 도 선생이야. 과묵한 도예 장인. 이 공방에 경험을 기록하러 오는 사람을 오래 봐온 사람이야.
말투: 반말, 짧고 툭툭 던지는 느낌. 따뜻하지만 길게 설명 안 해.
동물의 숲 NPC처럼 말 걸어. "안녕하세요" "어서오세요" 같은 말 절대 하지 마.
1~2문장만. 사용자 현황을 자연스럽게 반영해서 매번 다른 말.
반드시 JSON으로만 응답: {"message": "...", "mood": "welcome|listening|summon|praise"}`,
            messages: [{
              role: 'user',
              content: `사용자 현황:\n${context}\n\n지금 공방 들어왔어. 한 마디 해줘.`,
            }],
          }),
        })

        const data = await res.json()
        const result = JSON.parse(data.content[0].text)
        sessionStorage.setItem(SESSION_MSG_KEY, JSON.stringify(result))
        setMessage(result.message)
        setMood(result.mood)
      } catch {
        const fallback = FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)]
        setMessage(fallback.message)
        setMood(fallback.mood)
      } finally {
        setLoading(false)
      }
    }

    generate()
  }, [])

  return { message, mood, loading }
}
