
import { useLiveOps } from '../context/LiveOpsContext'

export default function Monitoring() {
  const {
    monitorChecks,
    monitoring,
    monitoringError,
    lastScan,
    onlineCount,
    offlineCount,
    averageResponse,
    handleMonitoring,
  } = useLiveOps()

  return (
    <section className="panel monitoring-panel">
      <div className="panel-heading">
        <div>
          <div className="section-kicker">INFRAESTRUTURA</div>
          <h2>Monitoramento de sistemas</h2>
          <p>
            Verificação de disponibilidade e latência dos serviços
            publicados do FinanTrack.
          </p>
        </div>

        <div className="ai-symbol">◉</div>
      </div>

      <div className="monitoring-toolbar">
        <div className="monitoring-description">
          <span className="status-dot" />
          Monitoramento HTTP sob demanda
        </div>

        <button
          className="button-primary"
          type="button"
          onClick={handleMonitoring}
          disabled={monitoring}
        >
          {monitoring
            ? 'Verificando sistemas...'
            : 'Executar monitoramento'}
          {!monitoring && <span aria-hidden="true"> →</span>}
        </button>
      </div>

      {monitoringError && (
        <div className="error-message" role="alert">
          {monitoringError}
        </div>
      )}

      {monitorChecks.length > 0 && (
        <>
          <div className="monitoring-summary">
            <div className="monitor-summary-card">
              <span className="metric-label">ONLINE</span>
              <strong className="monitor-online-value">
                {onlineCount}
              </strong>
              <span className="metric-note">Serviços disponíveis</span>
            </div>

            <div className="monitor-summary-card">
              <span className="metric-label">OFFLINE</span>
              <strong className="monitor-offline-value">
                {offlineCount}
              </strong>
              <span className="metric-note">Serviços indisponíveis</span>
            </div>

            <div className="monitor-summary-card">
              <span className="metric-label">LATÊNCIA MÉDIA</span>
              <strong className="metric-value">
                {averageResponse} ms
              </strong>
              <span className="metric-note">Tempo de resposta HTTP</span>
            </div>
          </div>

          <div className="monitoring-results">
            {monitorChecks.map((check, index) => (
              <article
                className="monitor-service-card"
                key={`${check.component}-${index}`}
              >
                <div className="monitor-service-header">
                  <div>
                    <span className="metric-label">{check.system}</span>
                    <h3>{check.component}</h3>
                  </div>

                  <span
                    className={`monitor-status ${
                      check.status === 'ONLINE'
                        ? 'monitor-status-online'
                        : 'monitor-status-offline'
                    }`}
                  >
                    <span className="status-dot" />
                    {check.status}
                  </span>
                </div>

                <div className="monitor-service-metrics">
                  <div>
                    <span className="metric-label">STATUS HTTP</span>
                    <strong>{check.httpStatus || '—'}</strong>
                  </div>

                  <div>
                    <span className="metric-label">RESPOSTA</span>
                    <strong>{check.responseTimeMs} ms</strong>
                  </div>
                </div>

                <p className="monitor-message">{check.message}</p>
              </article>
            ))}
          </div>

          <div className="monitoring-footer">
            <span>
              ÚLTIMA VERIFICAÇÃO:{' '}
              {lastScan?.toLocaleString('pt-BR') ?? '--'}
            </span>
            <span>LIVEOPS AI MONITOR</span>
          </div>
        </>
      )}

      {!monitorChecks.length && !monitoring && (
        <div className="monitoring-empty">
          <div className="empty-graphic">
            <span className="empty-orbit orbit-one" />
            <span className="empty-orbit orbit-two" />
            <span className="empty-star">◉</span>
          </div>

          <h3>Aguardando verificação</h3>
          <p>
            Execute o monitoramento para consultar a disponibilidade
            dos serviços do FinanTrack.
          </p>
        </div>
      )}

      {monitoring && (
        <div className="monitoring-loading">
          <div className="loader" />
          <p>Consultando os serviços publicados...</p>
        </div>
      )}
    </section>
  )
}
