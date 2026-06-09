import { useState, useEffect } from 'react'
import { matchRecords, pickQuote } from '../../utils/matchRecords'
import styles from './WorkbenchForm.module.css'

const TYPE_LABELS = {
  fail:    { label: '실패', emoji: '💥', desc: '결과가 안 좋았던 경험' },
  avoid:   { label: '회피', emoji: '🌀', desc: '피하거나 미뤄버린 경험' },
  success: { label: '성공', emoji: '✨', desc: '잘 됐던 경험' },
}

const FIELD_GUIDES = {
  context:       '언제, 어떤 상황이었어? 구체적일수록 나중에 더 잘 소환돼.',
  my_pattern:    '"이런 상황에서 나는 늘 ___하더라" 형태로 써봐. 패턴을 인식하는 게 핵심이야.',
  future_action: '미래의 나한테 편지 쓰듯이. "이 상황이 또 오면, 나는 ___할 거야." — 이 문장이 나중에 소환돼.',
  tags:          '이 경험을 나중에 떠올릴 키워드. 쉼표로 구분. (예: 발표, 준비부족, 팀프로젝트)',
}

function parseTags(raw) {
  return raw.split(',').map((t) => t.trim()).filter(Boolean)
}

export default function WorkbenchForm({ records, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    type: 'fail',
    context: '',
    my_pattern: '',
    future_action: '',
    tagsRaw: '',
  })
  const [matched, setMatched] = useState([])
  const [activeGuide, setActiveGuide] = useState(null)

  const tags = parseTags(form.tagsRaw)

  useEffect(() => {
    setMatched(matchRecords(tags, records))
  }, [form.tagsRaw])

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    onSave({
      title:         form.title.trim(),
      type:          form.type,
      context:       form.context.trim(),
      my_pattern:    form.my_pattern.trim(),
      future_action: form.future_action.trim(),
      tags,
      master_says:   '',
    })
  }

  return (
    <div className={styles.layout}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.heading}>새 경험 기록</h2>

        {/* 유형 선택 */}
        <div className={styles.typeRow}>
          {Object.entries(TYPE_LABELS).map(([val, { label, emoji, desc }]) => (
            <label key={val} className={`${styles.typeCard} ${form.type === val ? styles.typeCardActive : ''}`}>
              <input
                type="radio"
                name="type"
                value={val}
                checked={form.type === val}
                onChange={set('type')}
                className={styles.hidden}
              />
              <span className={styles.typeEmoji}>{emoji}</span>
              <span className={styles.typeLabel}>{label}</span>
              <span className={styles.typeDesc}>{desc}</span>
            </label>
          ))}
        </div>

        {/* 제목 */}
        <div className={styles.field}>
          <label className={styles.label}>한 줄 제목</label>
          <input
            className={styles.input}
            value={form.title}
            onChange={set('title')}
            placeholder="이 경험을 한 줄로 요약하면?"
            required
          />
        </div>

        {/* 태그 — 위로 올려서 매칭을 빨리 보여줌 */}
        <div className={styles.field}>
          <label className={styles.label}>
            태그
            <button type="button" className={styles.guideToggle} onClick={() => setActiveGuide(activeGuide === 'tags' ? null : 'tags')}>?</button>
          </label>
          {activeGuide === 'tags' && <p className={styles.guide}>{FIELD_GUIDES.tags}</p>}
          <input
            className={styles.input}
            value={form.tagsRaw}
            onChange={set('tagsRaw')}
            placeholder="발표, 준비부족, 팀프로젝트"
          />
          {tags.length > 0 && (
            <div className={styles.tagPreview}>
              {tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
            </div>
          )}
        </div>

        {/* 상황 */}
        <div className={styles.field}>
          <label className={styles.label}>
            상황
            <button type="button" className={styles.guideToggle} onClick={() => setActiveGuide(activeGuide === 'context' ? null : 'context')}>?</button>
          </label>
          {activeGuide === 'context' && <p className={styles.guide}>{FIELD_GUIDES.context}</p>}
          <textarea
            className={styles.textarea}
            value={form.context}
            onChange={set('context')}
            placeholder="언제, 어디서, 어떤 상황이었는지 구체적으로 써봐."
            rows={3}
          />
        </div>

        {/* 내 패턴 */}
        <div className={styles.field}>
          <label className={styles.label}>
            내 패턴
            <button type="button" className={styles.guideToggle} onClick={() => setActiveGuide(activeGuide === 'my_pattern' ? null : 'my_pattern')}>?</button>
          </label>
          {activeGuide === 'my_pattern' && <p className={styles.guide}>{FIELD_GUIDES.my_pattern}</p>}
          <textarea
            className={styles.textarea}
            value={form.my_pattern}
            onChange={set('my_pattern')}
            placeholder="이런 상황에서 나는 늘 ___ 하더라."
            rows={2}
          />
        </div>

        {/* 다음 행동 — 가장 중요 */}
        <div className={`${styles.field} ${styles.fieldHighlight}`}>
          <label className={styles.label}>
            다음엔
            <button type="button" className={styles.guideToggle} onClick={() => setActiveGuide(activeGuide === 'future_action' ? null : 'future_action')}>?</button>
          </label>
          {activeGuide === 'future_action' && <p className={styles.guide}>{FIELD_GUIDES.future_action}</p>}
          <textarea
            className={styles.textarea}
            value={form.future_action}
            onChange={set('future_action')}
            placeholder="이 상황이 또 오면, 나는 구체적으로 ___ 할 거야."
            rows={3}
          />
          <p className={styles.fieldHint}>나중에 비슷한 경험을 기록할 때 이 문장이 소환돼.</p>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={onCancel}>취소</button>
          <button type="submit" className={styles.saveBtn}>기록 저장</button>
        </div>
      </form>

      {/* 오른쪽: 소환 패널 */}
      <aside className={styles.recallPanel}>
        {matched.length === 0 ? (
          <div className={styles.recallEmpty}>
            <span className={styles.recallEmptyIcon}>🏺</span>
            <p>태그를 입력하면<br />비슷한 과거 기록을 소환할게.</p>
          </div>
        ) : (
          <>
            <p className={styles.recallTitle}>도 선생이 소환한 과거 기록</p>
            <div className={styles.recallList}>
              {matched.map((r) => {
                const quote = pickQuote(r)
                return (
                  <div key={r.id} className={styles.recallCard}>
                    <div className={styles.recallCardHeader}>
                      <span className={styles.recallType}>{TYPE_LABELS[r.type]?.emoji}</span>
                      <span className={styles.recallCardTitle}>{r.title}</span>
                      <span className={styles.recallScore}>태그 {r.matchScore}개 일치</span>
                    </div>
                    {quote && (
                      <blockquote className={styles.recallQuote}>
                        "{quote}"
                      </blockquote>
                    )}
                    <div className={styles.recallTags}>
                      {(r.tags ?? []).map((t) => <span key={t} className={styles.recallTag}>{t}</span>)}
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
