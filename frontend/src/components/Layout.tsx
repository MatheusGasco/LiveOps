
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'

const pageTitles: Record<string, string> = {
  '/': 'Visão geral',
  '/monitoring': 'Monitoramento',
  '/incidents': 'Novo incidente',
  '/analysis': 'Análise com IA',
  '/history': 'Histórico',
}

export default function Layout() {
  const location = useLocation()
  const pageTitle = pageTitles[location.pathname] || 'Central de operações'

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>LiveOps</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{pageTitle}</strong>
          </div>

          <div className="topbar-right">
            <span className="system-status">
              <span className="status-dot" />
              Sistema disponível
            </span>
            <div className="avatar">LO</div>
          </div>
        </header>

        <div className="page-content">
          <Outlet />

          <footer className="page-footer">
            <span>
              LIVEOPS AI <span className="green-dot">.</span>
            </span>
            <span>Inteligência para operações ao vivo</span>
            <span>GEMINI AI + DEMO SIMULADA</span>
          </footer>
        </div>
      </main>
    </div>
  )
}
