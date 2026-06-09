import { useState } from 'react'
import Onboarding from './pages/Onboarding/Onboarding'
import Workshop from './pages/Workshop/Workshop'
import Workbench from './pages/Workbench/Workbench'
import Shelf from './pages/Shelf/Shelf'

// page: 'onboarding' | 'workshop' | 'workbench' | 'shelf'
export default function App() {
  const [page, setPage] = useState(
    localStorage.getItem('re-factory-visited') ? 'workshop' : 'onboarding'
  )

  const navigate = (target) => {
    if (target === 'workshop') localStorage.setItem('re-factory-visited', '1')
    setPage(target)
  }

  if (page === 'onboarding') return <Onboarding onFinish={() => navigate('workshop')} />
  if (page === 'workshop')   return <Workshop navigate={navigate} />
  if (page === 'workbench')  return <Workbench navigate={navigate} />
  if (page === 'shelf')      return <Shelf navigate={navigate} />

  return null
}
