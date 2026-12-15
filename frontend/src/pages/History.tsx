
import { Link } from 'react-router-dom'
import { useLiveOps } from '../context/LiveOpsContext'

export default function History() {
  const { history } = useLiveOps()

  return (
    <section className="panel history-panel">
      <div className="panel-heading">
        <div>
          <div className="section-kicker">REGISTRO OPERACIONAL</div>
          <h2>Histórico de incidentes</h2>
          <p>
            Consulte os incidentes processados e seus respectivos
            diagnósticos.
          </p>
        </div>

        <div className="ai-symbol">◷</div>
      </div>

      <div className="history-summary">
        <div className="monitor-summary-card">
          <span className="metric-label">TOTAL DE ANÁLISES</span>
          <strong className="metric-value">{history.length}</strong>
          <span className="metric-note">Registros nesta sessão</span>
        </div>

        <div className="monitor-summary-card">
          <span className="metric-label">ANÁLISES COM IA</span>
          <strong className="metric-value">
            {history.filter((item) => item.analysisMode === 'ai').length}
          </strong>
          <span className="metric-note">Processadas pelo Gemini</span>
        </div>

        <div className="monitor-summary-card">
          <span className="metric-label">DEMONSTRAÇÕES</span>
          <strong className="metric-value">
            {history.filter((item) => item.analysisMode === 'demo').length}
          </strong>
          <span className="metric-note">Resultados simulados</span>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="monitoring-empty">
          <div className="empty-graphic">
            <span className="empty-orbit orbit-one" />
            <span className="empty-orbit orbit-two" />
            <span className="empty-star">◷</span>
          </div>

          <h3>Nenhum incidente registrado</h3>
          <p>
            Quando uma análise for concluída, o incidente aparecerá
            automaticamente nesta página.
          </p>

          <Link to="/incidents" className="button-primary">
            Registrar incidente →
          </Link>
        </div>
      ) : (
        <div className="history-list">
          {history.map((item) => (
            <article className="history-card" key={item.id}>
              <div className="history-card-header">
                <div>
                  <span className="metric-label">
                    {new Date(item.createdAt).toLocaleString('pt-BR')}
                  </span>

                  <h3>{item.title}</h3>
                </div>

                <span
                  className={`history-priority priority-${item.analysis.priority
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')}`}
                >
                  {item.analysis.priority}
                </span>
              </div>

              <div className="history-metadata">
                <span>
                  <strong>Serviço:</strong> {item.affectedService}
                </span>

                <span>
                  <strong>Usuários:</strong> {item.usersAffected}
                </span>

                <span>
                  <strong>Modo:</strong>{' '}
                  {item.analysisMode === 'ai' ? 'Gemini AI' : 'Demonstração'}
                </span>
              </div>

              <div className="history-diagnosis">
                <span className="metric-label">
                  RESUMO DO DIAGNÓSTICO
                </span>
                <p>{item.analysis.summary}</p>
              </div>

              <div className="history-category">
                <span className="metric-label">CATEGORIA</span>
                <span>{item.analysis.category}</span>
              </div>
            </article>
          ))}
        </div>
      )}

      <p className="result-footnote">
        O histórico é mantido em memória durante a sessão atual.
        Ao atualizar a página, os registros serão reiniciados.
      </p>
    </section>
  )
}
