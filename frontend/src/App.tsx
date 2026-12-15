
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'

import { LiveOpsProvider } from './context/LiveOpsContext'
import Layout from './components/Layout'

import Dashboard from './pages/Dashboard'
import Monitoring from './pages/Monitoring'
import Incidents from './pages/Incidents'
import Analysis from './pages/Analysis'
import History from './pages/History'

function App() {
  return (
    <LiveOpsProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="incidents" element={<Incidents />} />
          <Route path="analysis" element={<Analysis />} />
          <Route path="history" element={<History />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </LiveOpsProvider>
  )
}

export default App
