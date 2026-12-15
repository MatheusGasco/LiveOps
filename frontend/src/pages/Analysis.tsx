
import { Link } from 'react-router-dom'
import { useLiveOps } from '../context/LiveOpsContext'

export default function Analysis() {
  const { analysis, loading, error, analysisMode } = useLiveOps()

  if (loading) {
    return (
      <section className="panel result-panel">
        <div className="panel-heading">
          <div>
            <div className="section-kicker">INTELIGÊNCIA ARTIFICIAL</div>
            <h2>Analisando incidente</h2>
            <p>Aguarde enquanto processamos as informações.</p>
          </div>
          <div className="ai-symbol">✳</div>
        </div>

        <div className="monitoring-loading">
          <div className="loader" />
          <p>
            {analysisMode === 'demo'
              ? 'Preparando análise demonstrativa...'
              : 'O Gemini está processando o incidente...'}
          </p>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="panel result-panel">
        <div className="section-kicker">ANÁLISE DO INCIDENTE</div>
        <h2>Não foi possível concluir a análise</h2>

        <div className="error-message" role="alert">
          {error}
        </div>

        <Link to="/incidents" className="button-primary">
          Voltar ao incidente
        </Link>
      </section>
    )
  }

  if (!analysis) {
    return (
      <section className="panel result-panel">
        <div className="panel-heading">
          <div>
            <div className="section-kicker">INTELIGÊNCIA ARTIFICIAL</div>
            <h2>Nenhuma análise disponível</h2>
            <p>
              Registre um incidente e execute a análise para visualizar
              o diagnóstico nesta página.
            </p>
          </div>
          <div className="ai-symbol">✳</div>
        </div>

        <div className="monitoring-empty">
          <div className="empty-graphic">
            <span className="empty-orbit orbit-one" />
            <span className="empty-orbit orbit-two" />
            <span className="empty-star">✳</span>
          </div>

          <h3>Aguardando análise</h3>
          <p>
            Os resultados gerados pelo Gemini ou pelo modo demonstração
            aparecerão aqui.
          </p>

          <Link to="/incidents" className="button-primary">
            Criar novo incidente →
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="panel result-panel">
      <div className="panel-heading">
        <div>
          <div className="section-kicker">DIAGNÓSTICO INTELIGENTE</div>
          <h2>Resultado da análise</h2>
          <p>
            Recomendações geradas a partir das informações do incidente.
          </p>
        </div>

        <div className="ai-symbol">✳</div>
      </div>

      <div className="result-mode">
        <span className="status-dot" />
        {analysisMode === 'demo'
          ? 'ANÁLISE DEMONSTRATIVA'
          : 'ANÁLISE COM GEMINI AI'}
      </div>

      <div className="result-priority">
        <span className="metric-label">PRIORIDADE IDENTIFICADA</span>
        <strong>{analysis.priority}</strong>
      </div>

      <div className="result-section">
        <span className="metric-label">CATEGORIA</span>
        <h3>{analysis.category}</h3>
      </div>

      <div className="result-section">
        <span className="metric-label">RESUMO DO DIAGNÓSTICO</span>
        <p>{analysis.summary}</p>
      </div>

      <div className="result-section">
        <span className="metric-label">IMPACTO OPERACIONAL</span>
        <p>{analysis.impact}</p>
      </div>

      <div className="result-section">
        <span className="metric-label">EQUIPE RESPONSÁVEL</span>
        <p>{analysis.responsibleTeam}</p>
      </div>

      <div className="result-section">
        <span className="metric-label">AÇÃO INICIAL RECOMENDADA</span>
        <p>{analysis.initialAction}</p>
      </div>

      <div className="result-section">
        <span className="metric-label">INFORMAÇÕES ADICIONAIS NECESSÁRIAS</span>

        {analysis.missingInformation.length > 0 ? (
          <ul className="missing-information">
            {analysis.missingInformation.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>Nenhuma informação adicional necessária.</p>
        )}
      </div>

      <p className="result-footnote">
        A análise é um apoio à tomada de decisão e deve ser validada
        pela equipe responsável pela operação.
      </p>

      <div className="form-actions">
        <Link to="/incidents" className="button-secondary">
          Novo incidente
        </Link>

        <Link to="/history" className="button-primary">
          Ver histórico →
        </Link>
      </div>
    </section>
  )
}
