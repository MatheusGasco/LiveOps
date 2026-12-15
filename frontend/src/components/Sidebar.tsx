
import { NavLink } from 'react-router-dom'

const navigationItems = [
  { to: '/', icon: '▦', label: 'Visão geral', end: true },
  { to: '/monitoring', icon: '◉', label: 'Monitoramento' },
  { to: '/incidents', icon: '＋', label: 'Novo incidente' },
  { to: '/history', icon: '◷', label: 'Histórico' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">LO AI</div>
        <div className="brand-copy">
          <strong>LIVEOPS AI</strong>
        </div>
      </div>

      <div className="sidebar-label">OPERAÇÃO</div>

      <nav className="navigation" aria-label="Navegação principal">
        {navigationItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `nav-item${isActive ? ' active' : ''}`
            }
          >
            <span className="nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="ai-status">
          <span className="status-dot" />
          <div>
            <strong>IA operacional</strong>
            <span>Gemini + demonstração</span>
          </div>
        </div>

        <div className="sidebar-footer">
          LIVEOPS AI <span>v1.0</span>
        </div>
      </div>
    </aside>
  )
}
