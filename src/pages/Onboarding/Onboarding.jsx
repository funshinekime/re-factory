import { useState, useEffect } from 'react'
import DialogBox from '../../components/DialogBox/DialogBox'
import DoSaengnim from '../../components/DoSaengnim/DoSaengnim'
import styles from './Onboarding.module.css'

const SCRIPT = [
  { text: '어서 와.', mood: 'welcome' },
  { text: '여기는 네가 겪은 것들을 남겨두는 곳이야. 실패든 성공이든, 그냥 스쳐간 것들이든.', mood: 'welcome' },
  { text: '태그를 잘 달아둬. 나중에 비슷한 상황이 왔을 때 내가 꺼내줄게.', mood: 'summon' },
  { text: '작업대에서 기록하고, 선반에서 패턴 봐.', mood: 'listening' },
  { text: '자, 들어와.', mood: 'welcome' },
]

export default function Onboarding({ onFinish }) {
  const [doorOpen, setDoorOpen] = useState(false)
  const [showDialog, setShowDialog] = useState(false)
  const [scriptIdx, setScriptIdx] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setDoorOpen(true), 400)
    const t2 = setTimeout(() => setShowDialog(true), 1600)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const handleNext = () => {
    if (scriptIdx < SCRIPT.length - 1) {
      setScriptIdx((i) => i + 1)
    } else {
      onFinish()
    }
  }

  const current = SCRIPT[scriptIdx]

  return (
    <div className={styles.container}>
      {/* 공방 배경 */}
      <div className={styles.backdrop}>
        <p className={styles.backdropTitle}>Re:Factory</p>
        <p className={styles.backdropSub}>경험 재활용 공방</p>
      </div>

      {/* 문 — 양쪽으로 열림 */}
      <div className={`${styles.doorLeft} ${doorOpen ? styles.doorLeftOpen : ''}`}>
        <div className={styles.panelTop} />
        <div className={styles.panelBottom} />
        <div className={styles.knobLeft} />
      </div>
      <div className={`${styles.doorRight} ${doorOpen ? styles.doorRightOpen : ''}`}>
        <div className={styles.panelTop} />
        <div className={styles.panelBottom} />
        <div className={styles.knobRight} />
      </div>

      {/* 도 선생 + 대화박스 */}
      {showDialog && (
        <div className={styles.dialogArea}>
          <DoSaengnim mood={current.mood} size={110} />
          <DialogBox
            message={current.text}
            mood={current.mood}
            loading={false}
            onClose={handleNext}
          />
        </div>
      )}
    </div>
  )
}
