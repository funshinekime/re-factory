import { useState, useEffect } from 'react'

const STORAGE_KEY = 're-factory-records'

export function useRecords() {
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  }, [records])

  const addRecord = (record) => {
    const newRecord = {
      ...record,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      reused_count: 0,
    }
    setRecords((prev) => [newRecord, ...prev])
    return newRecord
  }

  const updateRecord = (id, updates) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    )
  }

  const deleteRecord = (id) => {
    setRecords((prev) => prev.filter((r) => r.id !== id))
  }

  return { records, addRecord, updateRecord, deleteRecord }
}
