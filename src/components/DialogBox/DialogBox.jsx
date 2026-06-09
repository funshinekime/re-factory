import { useState, useEffect } from 'react'
import styles from './DialogBox.module.css'

export default function DialogBox({ message, mood, loading, onClose }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  // 타이핑 효과
  useEffect(() => {
    if (!message) return
    setDisplayed('')
    setDone(false)
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(message.slice(0, i))
      if (i >= message.length) {
        clearInterval(interval)
        setDone(true)
      }
    }, 40)
    return () => clearInterval(interval)
  }, [message])

  const handleClick = () => {
    if (!done) {
      // 타이핑 중 클릭하면 전체 텍스트 즉시 표시
      setDisplayed(message)
      setDone(true)
    } else {
      onClose?.()
    }
  }

  return (
    <div className={`${styles.box} ${styles[mood] ?? ''}`} onClick={handleClick}>
      <div className={styles.speaker}>도 선생</div>
      <p className={styles.text}>
        {loading ? '...' : displayed}
        {!loading && !done && <span className={styles.cursor}>▎</span>}
      </p>
      {done && (
        <span className={styles.next}>▼</span>
      )}
    </div>
  )
}
