import { useState } from 'react'
import { useRecords } from '../../hooks/useRecords'
import { analyzePatterns } from '../../utils/analyzePatterns'
import styles from './Shelf.module.css'

const TYPE_META = {
  fail:    { emoji: '💥', label: '실패', color: '#C66B3D' },
  avoid:   { emoji: '🌀', label: '회피', color: '#7C9070' },
  success: { emoji: '✨', label: '성공', color: '#B08D57' },
}

function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

function PatternSection({ records }) {
  const { sortedTags, typeRatio, total } = analyzePatterns(records)

  if (total === 0) return null

  return (
    <section className={styles.patternSection}>
      <h2 className={styles.sectionTitle}>패턴 분석</h2>

      {/* 유형 비율 */}
      <div className={styles.typeCards}>
        {Object.entries(TYPE_META).map(([type, { emoji, label, color }]) => (
          <div key={type} className={styles.typeCard} style={{ '--type-color': color }}>
            <span className={styles.typeEmoji}>{emoji}</span>
            <span className={styles.typePercent}>{typeRatio[type]}%</span>
            <span className={styles.typeLabel}>{label}</span>
          </div>
        ))}
      </div>

      {/* 태그 빈도 */}
      {sortedTags.length > 0 && (
        <div className={styles.tagFreq}>
          <p className={styles.tagFreqTitle}>자주 나오는 태그</p>
          {sortedTags.slice(0, 7).map(({ tag, count }) => (
            <div key={tag} className={styles.tagRow}>
              <span className={styles.tagName}>{tag}</span>
              <div className={styles.tagBarWrap}>
                <div
                  className={styles.tagBar}
                  style={{ width: `${Math.round((count / sortedTags[0].count) * 100)}%` }}
                />
              </div>
              <span className={styles.tagCount}>{count}회</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function RecordCard({ record }) {
  const [expanded, setExpanded] = useState(false)
  const meta = TYPE_META[record.type] || TYPE_META.fail

  return (
    <div
      className={`${styles.card} ${expanded ? styles.cardExpanded : ''}`}
      style={{ '--type-color': meta.color }}
      onClick={() => setExpanded((v) => !v)}
    >
      <div className={styles.cardHeader}>
        <span className={styles.cardEmoji}>{meta.emoji}</span>
        <span className={styles.cardTitle}>{record.title}</span>
        <span className={styles.cardDate}>{formatDate(record.createdAt)}</span>
        <span className={styles.cardChevron}>{expanded ? '▲' : '▼'}</span>
      </div>

      {(record.tags ?? []).length > 0 && (
        <div className={styles.cardTags}>
          {record.tags.map((t) => (
            <span key={t} className={styles.cardTag}>{t}</span>
          ))}
        </div>
      )}

      {expanded && (
        <div className={styles.cardBody}>
          {record.context && (
            <div className={styles.bodyField}>
              <span className={styles.fieldKey}>상황</span>
              <p className={styles.fieldValue}>{record.context}</p>
            </div>
          )}
          {record.my_pattern && (
            <div className={styles.bodyField}>
              <span className={styles.fieldKey}>내 패턴</span>
              <p className={styles.fieldValue}>{record.my_pattern}</p>
            </div>
          )}
          {record.future_action && (
            <div className={`${styles.bodyField} ${styles.bodyFieldHighlight}`}>
              <span className={styles.fieldKey}>다음엔</span>
              <p className={styles.fieldValue}>"{record.future_action}"</p>
            </div>
          )}
          {record.reused_count > 0 && (
            <p className={styles.reusedBadge}>🏺 {record.reused_count}번 소환됨</p>
          )}
        </div>
      )}
    </div>
  )
}

export default function Shelf({ navigate }) {
  const { records } = useRecords()
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? records
    : records.filter((r) => r.type === filter)

  return (
    <div className={styles.page}>
      {/* 헤더 */}
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate('workshop')}>
          ← 공방으로
        </button>
        <h1 className={styles.title}>선반</h1>
        <button className={styles.addBtn} onClick={() => navigate('workbench')}>
          + 새 기록
        </button>
      </header>

      <div className={styles.content}>
        {records.length === 0 ? (
          /* 빈 상태 */
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🏺</span>
            <p className={styles.emptyText}>아직 기록이 없어.</p>
            <p className={styles.emptySubText}>작업대에서 첫 경험을 남겨봐.</p>
            <button className={styles.emptyBtn} onClick={() => navigate('workbench')}>
              첫 기록 남기기
            </button>
          </div>
        ) : (
          <>
            <PatternSection records={records} />

            {/* 필터 */}
            <div className={styles.filterRow}>
              {[
                { key: 'all', label: '전체' },
                { key: 'fail', label: '💥 실패' },
                { key: 'avoid', label: '🌀 회피' },
                { key: 'success', label: '✨ 성공' },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  className={`${styles.filterBtn} ${filter === key ? styles.filterBtnActive : ''}`}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* 기록 목록 */}
            <section className={styles.recordList}>
              <p className={styles.recordCount}>{filtered.length}개의 기록</p>
              {filtered.map((r) => (
                <RecordCard key={r.id} record={r} />
              ))}
            </section>
          </>
        )}
      </div>
    </div>
  )
}
