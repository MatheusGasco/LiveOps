
import { useLiveOps } from '../context/LiveOpsContext'

export default function Incidents() {
  const {
    title,
    setTitle,
    description,
    setDescription,
    affectedService,
    setAffectedService,
    usersAffected,
    setUsersAffected,
    selectedScenario,
    setSelectedScenario,
    analysisMode,
    setAnalysisMode,
    analysis,
    loading,
    error,
    incidentScenarios,
    applyScenario,
    handleAnalyze,
    resetForm,
  } = useLiveOps()

  return (
    <article className="panel incident-panel">
      <div className="panel-heading">
        <div>
          <div className="section-kicker">CENTRAL DE INCIDENTES</div>
          <h2>Novo incidente</h2>
          <p>
            Descreva a ocorrência para iniciar a análise inteligente.
          </p>
        </div>
        <div className="panel-number">01</div>
      </div>

      <div className="scenario-section">
        <div className="scenario-heading">
          <div>
            <div className="section-kicker">MODO DE ANÁLISE</div>
            <h3>Escolha como analisar</h3>
            <p>
              Utilize a integração real com Gemini ou os resultados
              previamente preparados para demonstração.
            </p>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className={
              analysisMode === 'ai'
                ? 'button-primary'
                : 'button-secondary'
            }
            aria-pressed={analysisMode === 'ai'}
            onClick={() => setAnalysisMode('ai')}
          >
            IA real (Gemini)
          </button>

          <button
            type="button"
            className={
              analysisMode === 'demo'
                ? 'button-primary'
                : 'button-secondary'
            }
            aria-pressed={analysisMode === 'demo'}
            onClick={() => setAnalysisMode('demo')}
          >
            Modo Demonstração
          </button>
        </div>

        <p className="form-disclaimer">
          <span>✳</span>
          {analysisMode === 'ai'
            ? 'A análise será enviada ao backend e processada pela API do Gemini.'
            : 'Os resultados são simulados e previamente configurados. Nenhuma chamada à API será realizada.'}
        </p>
      </div>

      <div className="scenario-section">
        <div className="scenario-heading">
          <div>
            <div className="section-kicker">
              AMBIENTE DE DEMONSTRAÇÃO
            </div>
            <h3>Cenários simulados</h3>
            <p>
              Selecione uma ocorrência fictícia para preencher
              automaticamente o formulário.
            </p>
          </div>
          <span className="simulation-tag">SIMULAÇÃO</span>
        </div>

        <div className="scenario-grid">
          {incidentScenarios.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              className={`scenario-card ${
                selectedScenario === scenario.id ? 'selected' : ''
              }`}
              onClick={() => applyScenario(scenario)}
              aria-pressed={selectedScenario === scenario.id}
            >
              <span className="scenario-label">{scenario.label}</span>
              <strong>{scenario.title}</strong>
              <span className="scenario-details">
                {scenario.details}
              </span>
              <span className="scenario-action">
                {selectedScenario === scenario.id
                  ? 'Cenário selecionado ✓'
                  : 'Carregar cenário →'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleAnalyze}>
        <div className="form-field">
          <label htmlFor="title">
            Título do incidente <span>*</span>
          </label>

          <input
            id="title"
            value={title}
            onChange={(event) => {
              setSelectedScenario('')
              setTitle(event.target.value)
            }}
            placeholder="Ex.: Instabilidade na transmissão ao vivo"
            maxLength={150}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="description">
            Descrição da ocorrência <span>*</span>
          </label>

          <textarea
            id="description"
            value={description}
            onChange={(event) => {
              setSelectedScenario('')
              setDescription(event.target.value)
            }}
            placeholder="Descreva os sintomas, quando começou, serviços afetados e evidências observadas..."
            rows={6}
            maxLength={3000}
            required
          />

          <div className="field-hint">
            {description.length}/3000 caracteres
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="service">Serviço afetado</label>

            <input
              id="service"
              value={affectedService}
              onChange={(event) => {
                setSelectedScenario('')
                setAffectedService(event.target.value)
              }}
              placeholder="Ex.: Streaming / CDN"
              maxLength={150}
            />
          </div>

          <div className="form-field">
            <label htmlFor="users">Usuários impactados</label>

            <input
              id="users"
              type="number"
              min="0"
              value={usersAffected}
              onChange={(event) => {
                setSelectedScenario('')
                setUsersAffected(event.target.value)
              }}
              placeholder="Ex.: 300"
            />
          </div>
        </div>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <div className="form-actions">
          <button
            className="button-secondary"
            type="button"
            onClick={resetForm}
          >
            Limpar
          </button>

          <button
            className="button-primary"
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Analisando incidente...'
              : analysisMode === 'demo'
                ? 'Executar demonstração'
                : 'Analisar com IA'}
            {!loading && <span aria-hidden="true"> →</span>}
          </button>
        </div>

        <p className="form-disclaimer">
          <span>✳</span>
          {analysisMode === 'demo'
            ? 'Resultado simulado para fins de demonstração. Os dados não representam incidentes reais.'
            : 'A análise é gerada pelo Gemini e deve ser validada pela equipe responsável.'}
        </p>
      
      </form>

      {analysis && (
        <section className="result-panel">
          <div className="panel-heading">
            <div>
              <div className="section-kicker">
                DIAGNÓSTICO INTELIGENTE
              </div>
              <h2>Resultado da análise</h2>
              <p>
                Diagnóstico gerado a partir das informações do incidente.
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
            <span className="metric-label">
              PRIORIDADE IDENTIFICADA
            </span>
            <strong>{analysis.priority}</strong>
          </div>

          <div className="result-section">
            <span className="metric-label">CATEGORIA</span>
            <h3>{analysis.category}</h3>
          </div>

          <div className="result-section">
            <span className="metric-label">
              RESUMO DO DIAGNÓSTICO
            </span>
            <p>{analysis.summary}</p>
          </div>

          <div className="result-section">
            <span className="metric-label">
              IMPACTO OPERACIONAL
            </span>
            <p>{analysis.impact}</p>
          </div>

          <div className="result-section">
            <span className="metric-label">
              EQUIPE RESPONSÁVEL
            </span>
            <p>{analysis.responsibleTeam}</p>
          </div>

          <div className="result-section">
            <span className="metric-label">
              AÇÃO INICIAL RECOMENDADA
            </span>
            <p>{analysis.initialAction}</p>
          </div>

          <div className="result-section">
            <span className="metric-label">
              INFORMAÇÕES ADICIONAIS NECESSÁRIAS
            </span>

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
        </section>
      )}
    </article>
  )
}
