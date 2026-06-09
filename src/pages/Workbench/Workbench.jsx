import { useRecords } from '../../hooks/useRecords'
import WorkbenchForm from '../../components/WorkbenchForm/WorkbenchForm'
import styles from './Workbench.module.css'

export default function Workbench({ navigate }) {
  const { records, addRecord } = useRecords()

  const handleSave = (data) => {
    addRecord(data)
    navigate('workshop')
  }

  return (
    <div className={styles.container}>
      <WorkbenchForm
        records={records}
        onSave={handleSave}
        onCancel={() => navigate('workshop')}
      />
    </div>
  )
}
