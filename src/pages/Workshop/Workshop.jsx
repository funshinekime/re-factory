import { useState } from 'react'
import { useRecords } from '../../hooks/useRecords'
import { useDoSaengnim } from '../../hooks/useDoSaengnim'
import WorkshopScene from '../../components/WorkshopScene/WorkshopScene'
import DialogBox from '../../components/DialogBox/DialogBox'
import styles from './Workshop.module.css'

export default function Workshop({ navigate }) {
  const { records } = useRecords()
  const { message, mood, loading } = useDoSaengnim(records)
  const [dialogOpen, setDialogOpen] = useState(true)

  const handleCharacterClick = () => setDialogOpen(true)

  return (
    <div className={styles.container}>
      <WorkshopScene
        onWorkbench={() => navigate('workbench')}
        onShelf={() => navigate('shelf')}
        onCharacter={handleCharacterClick}
        mood={mood}
      />

      {dialogOpen && (
        <div className={styles.dialogAnchor}>
          <DialogBox
            message={message}
            mood={mood}
            loading={loading}
            onClose={() => setDialogOpen(false)}
          />
        </div>
      )}
    </div>
  )
}
