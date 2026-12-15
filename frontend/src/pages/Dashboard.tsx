
import { Link } from 'react-router-dom'
import { useLiveOps } from '../context/LiveOpsContext'

export default function Dashboard() {
  const { analysisMode, monitorChecks, onlineCount } = useLiveOps()

  return (
    <>
      <section className="welcome-section">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" />
            INTELLIGENT OPERATIONS
          </div>

          <h1>
            Central de <span>operações.</span>
          </h1>

          <p className="welcome-description">
            Inteligência artificial para análise e priorização de incidentes
            em operações ao vivo.
          </p>
        </div>

        <div className="live-indicator">
          <span className="status-dot" />
          LIVE OPERATIONS
        </div>
      </section>

      <section className="metrics-grid" aria-label="Indicadores">
        <article className="metric-card">
          <span className="metric-label">PLATAFORMA</span>
          <strong className="metric-value">
            LIVE<span className="green-dot">.</span>
          </strong>
          <span className="metric-note">Ambiente de análise</span>
        </article>

        <article className="metric-card">
          <span className="metric-label">MOTOR DE IA</span>
          <strong className="metric-value metric-online">
            {analysisMode === 'demo' ? 'Demo + IA' : 'Gemini'}
          </strong>
          <span className="metric-note">
            <span className="status-dot" />
            {analysisMode === 'demo'
              ? 'Resultados simulados disponíveis'
              : 'Integração com API'}
          </span>
        </article>

        <article className="metric-card">
          <span className="metric-label">SERVIÇOS ONLINE</span>
          <strong className="metric-value metric-online">
            {monitorChecks.length
              ? `${onlineCount}/${monitorChecks.length}`
              : '--'}
          </strong>
          <span className="metric-note">
            Monitoramento do FinanTrack
          </span>
        </article>
      </section>

      <section className="panel" style={{ marginTop: 25 }}>
        <div className="panel-heading">
          <div>
            <div className="section-kicker">CENTRAL DE OPERAÇÕES</div>
            <h2>Ambiente de controle</h2>
            <p>
              Acesse os módulos para acompanhar serviços e analisar ocorrências.
            </p>
          </div>
          <div className="ai-symbol">✳</div>
        </div>

        <div className="form-actions">
          <Link className="button-primary" to="/monitoring">
            Monitoramento →
          </Link>

          <Link className="button-secondary" to="/incidents">
            Registrar incidente
          </Link>

          <Link className="button-secondary" to="/history">
            Consultar histórico
          </Link>
        </div>
      </section>
    </>
  )
}
