
import { useState, type FormEvent } from 'react'
import './App.css'
import { demoAnalyses } from './demoAnalyses'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

type AnalysisMode = 'ai' | 'demo'

type IncidentAnalysis = {
  category: string
  priority: 'CRITICO' | 'CRÍTICO' | 'ALTO' | 'MEDIO' | 'MÉDIO' | 'BAIXO'
  summary: string
  impact: string
  responsibleTeam: string
  initialAction: string
  missingInformation: string[]
}

type SystemCheck = {
  system: string
  component: string
  url: string
  status: 'ONLINE' | 'OFFLINE' | string
  httpStatus: number
  responseTimeMs: number
  message: string
  checkedAt: string
}

type IncidentScenario = {
  id: string
  title: string
  description: string
  affectedService: string
  usersAffected: string
  label: string
  details: string
}

const incidentScenarios: IncidentScenario[] = [
  {
    id: 'cdn',
    title: 'Degradação na distribuição CDN',
    description:
      'Durante uma transmissão ao vivo, espectadores de diferentes regiões relatam buffering frequente, demora no carregamento do vídeo e oscilações na qualidade da imagem. O problema foi identificado em aproximadamente 300 usuários.',
    affectedService: 'Distribuição CDN',
    usersAffected: '300',
    label: 'CDN',
    details: 'Instabilidade na entrega do conteúdo aos espectadores.',
  },
  {
    id: 'encoder',
    title: 'Perda de sinal na origem',
    description:
      'O monitoramento identificou interrupções no fluxo de vídeo enviado pelo encoder. A transmissão apresenta congelamentos e períodos sem imagem. A equipe ainda não confirmou se a falha está no encoder ou no sinal de origem.',
    affectedService: 'Encoder / Ingestão de vídeo',
    usersAffected: '1200',
    label: 'INGESTÃO',
    details: 'Possível interrupção no fluxo de origem da transmissão.',
  },
  {
    id: 'transcoding',
    title: 'Falha no processamento de vídeo',
    description:
      'Durante a transmissão, foram observadas falhas na geração de versões alternativas de qualidade do vídeo. Alguns espectadores relatam baixa resolução e dificuldade na adaptação automática da qualidade.',
    affectedService: 'Transcoding',
    usersAffected: '800',
    label: 'TRANSCODING',
    details: 'Possível comprometimento das versões adaptativas do vídeo.',
  },
  {
    id: 'player',
    title: 'Indisponibilidade do player',
    description:
      'Parte dos espectadores não consegue iniciar a reprodução da transmissão. A página carrega normalmente, mas o player apresenta erro ao tentar reproduzir o conteúdo.',
    affectedService: 'Player de vídeo',
    usersAffected: '2500',
    label: 'PLAYER',
    details: 'Falha na inicialização ou reprodução do conteúdo.',
  },
  {
    id: 'auth',
    title: 'Falha na autenticação',
    description:
      'Durante o evento ao vivo, usuários relatam falhas ao realizar login e acessar a transmissão. Algumas tentativas retornam erro de autenticação, enquanto outras ficam carregando sem concluir o acesso.',
    affectedService: 'Autenticação',
    usersAffected: '600',
    label: 'ACESSO',
    details: 'Possível indisponibilidade do serviço de autenticação.',
  },
]

function App() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [affectedService, setAffectedService] = useState('')
  const [usersAffected, setUsersAffected] = useState('')
  const [selectedScenario, setSelectedScenario] = useState('')
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('ai')

  const [analysis, setAnalysis] = useState<IncidentAnalysis | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [monitorChecks, setMonitorChecks] = useState<SystemCheck[]>([])
  const [monitoring, setMonitoring] = useState(false)
  const [monitoringError, setMonitoringError] = useState('')
  const [lastScan, setLastScan] = useState<Date | null>(null)

  function applyScenario(scenario: IncidentScenario) {
    setTitle(scenario.title)
    setDescription(scenario.description)
    setAffectedService(scenario.affectedService)
    setUsersAffected(scenario.usersAffected)
    setSelectedScenario(scenario.id)
    setAnalysis(null)
    setError('')
  }

  async function handleAnalyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setAnalysis(null)

    try {
      if (analysisMode === 'demo') {
        const simulatedAnalysis = demoAnalyses[selectedScenario]

        if (!simulatedAnalysis) {
          throw new Error(
            'Selecione um dos cenários disponíveis para executar a demonstração.',
          )
        }

        setAnalysis(simulatedAnalysis)
        return
      }

      const response = await fetch(
        `${API_BASE_URL}/api/incidents/analyze`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title,
            description,
            affectedService,
            usersAffected: usersAffected || null,
          }),
        },
      )

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)

        const errorMessages: Record<string, string> = {
          AI_QUOTA_EXCEEDED:
            'O limite diário de análises por IA foi atingido. Tente novamente após a renovação da cota.',
          AI_RATE_LIMITED:
            'O limite de requisições da inteligência artificial foi atingido. Aguarde um pouco e tente novamente.',
          AI_SERVICE_UNAVAILABLE:
            'O Gemini está temporariamente indisponível ou sobrecarregado. Tente novamente mais tarde.',
          AI_API_ERROR:
            'O serviço de inteligência artificial retornou um erro. Tente novamente mais tarde.',
          TIMEOUT:
            'A análise excedeu o tempo limite. Tente novamente.',
          ANALYSIS_ERROR:
            'Não foi possível concluir a análise do incidente.',
        }

        const errorCode = errorData?.error

        throw new Error(
          errorMessages[errorCode] ||
            errorData?.message ||
            `Erro ao analisar incidente (${response.status}).`,
        )
      }

      const result: IncidentAnalysis = await response.json()
      setAnalysis(result)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível analisar o incidente. Verifique se o backend está ativo.',
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleMonitoring() {
    setMonitoring(true)
    setMonitoringError('')

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/monitoring/scan`,
        {
          method: 'POST',
        },
      )

      if (!response.ok) {
        throw new Error(`Falha no monitoramento: HTTP ${response.status}`)
      }

      const result: SystemCheck[] = await response.json()

      setMonitorChecks(result)
      setLastScan(new Date())
    } catch (err) {
      setMonitoringError(
        err instanceof Error
          ? err.message
          : 'Não foi possível executar o monitoramento.',
      )
    } finally {
      setMonitoring(false)
    }
  }

  function resetForm() {
    setTitle('')
    setDescription('')
    setAffectedService('')
    setUsersAffected('')
    setSelectedScenario('')
    setAnalysis(null)
    setError('')
  }

  const onlineCount = monitorChecks.filter(
    (check) => check.status === 'ONLINE',
  ).length

  const offlineCount = monitorChecks.filter(
    (check) => check.status === 'OFFLINE',
  ).length

  const averageResponse = monitorChecks.length
    ? Math.round(
        monitorChecks.reduce(
          (total, check) => total + check.responseTimeMs,
          0,
        ) / monitorChecks.length,
      )
    : 0

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">LO AI</div>
          <div className="brand-copy">
            <strong>LIVEOPS AI</strong>
          </div>
        </div>

        <div className="sidebar-label">OPERAÇÃO</div>

        <nav className="navigation">
          <a className="nav-item active" href="#dashboard">
            <span className="nav-icon">▦</span>
            Visão geral
          </a>

          <a className="nav-item" href="#monitoring">
            <span className="nav-icon">◉</span>
            Monitoramento
          </a>

          <a className="nav-item" href="#new-incident">
            <span className="nav-icon">＋</span>
            Novo incidente
          </a>

          <a className="nav-item" href="#analysis">
            <span className="nav-icon">✳</span>
            Análise com IA
          </a>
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

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div className="breadcrumb">
            <span>LiveOps</span>
            <span className="breadcrumb-separator">/</span>
            <strong>Central de operações</strong>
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
              <span className="metric-note">Monitoramento do FinanTrack</span>
            </article>
          </section>

          <section className="panel monitoring-panel" id="monitoring">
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

          <section className="workspace-grid">
            <article className="panel incident-panel" id="new-incident">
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
                    onClick={() => {
                      setAnalysisMode('ai')
                      setAnalysis(null)
                      setError('')
                    }}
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
                    onClick={() => {
                      setAnalysisMode('demo')
                      setAnalysis(null)
                      setError('')
                    }}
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
                      setTitle(event.target.value)
                      setSelectedScenario('')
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
                      setDescription(event.target.value)
                      setSelectedScenario('')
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
                        setAffectedService(event.target.value)
                        setSelectedScenario('')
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
                        setUsersAffected(event.target.value)
                        setSelectedScenario('')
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
            </article>

            <article className="panel result-panel" id="analysis">
              <div className="panel-heading">
                <div>
                  <div className="section-kicker">INTELIGÊNCIA ARTIFICIAL</div>
                  <h2>Resultado da análise</h2>
                  <p>Diagnóstico e direcionamento operacional.</p>
                </div>

                <div className="ai-symbol">✳</div>
              </div>

              {!analysis && !loading && (
                <div className="empty-state">
                  <div className="empty-graphic">
                    <span className="empty-orbit orbit-one" />
                    <span className="empty-orbit orbit-two" />
                    <span className="empty-star">✳</span>
                  </div>

                  <h3>Aguardando incidente</h3>

                  <p>
                    Preencha os dados ao lado e solicite uma análise para
                    visualizar o diagnóstico da IA.
                  </p>

                  <div className="empty-caption">
                    <span className="status-dot" />
                    {analysisMode === 'demo'
                      ? 'DEMO ANALYSIS ENGINE'
                      : 'GEMINI AI ENGINE'}
                  </div>
                </div>
              )}

              {loading && (
                <div className="loading-state">
                  <div className="loader" />
                  <h3>Analisando ocorrência</h3>
                  <p>
                    A inteligência artificial está avaliando o contexto,
                    o impacto e a prioridade.
                  </p>
                </div>
              )}

              {analysis && (
                <div className="analysis-result">
                  <div className="result-priority-row">
                    <span className="result-label">
                      PRIORIDADE IDENTIFICADA
                    </span>

                    <span
                      className={`priority-badge priority-${analysis.priority.toLowerCase()}`}
                    >
                      {analysis.priority}
                    </span>
                  </div>

                  <div className="result-block">
                    <span className="result-label">CATEGORIA</span>
                    <h3>{analysis.category}</h3>
                  </div>

                  <div className="result-block">
                    <span className="result-label">RESUMO EXECUTIVO</span>
                    <p>{analysis.summary}</p>
                  </div>

                  <div className="result-block">
                    <span className="result-label">IMPACTO IDENTIFICADO</span>
                    <p>{analysis.impact}</p>
                  </div>

                  <div className="result-block">
                    <span className="result-label">EQUIPE RESPONSÁVEL</span>
                    <p>{analysis.responsibleTeam}</p>
                  </div>

                  <div className="result-block action-block">
                    <span className="result-label">
                      AÇÃO INICIAL RECOMENDADA
                    </span>
                    <p>{analysis.initialAction}</p>
                  </div>

                  <div className="result-block">
                    <span className="result-label">
                      INFORMAÇÕES PENDENTES
                    </span>
                    {analysis.missingInformation?.length > 0 ? (
                      <ul>
                        {analysis.missingInformation.map((info, index) => (
                          <li key={index}>{info}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>Nenhuma informação pendente identificada.</p>
                    )}
                  </div>

                  <div className="result-footnote">
                    <span className="status-dot" />
                    {analysisMode === 'demo'
                      ? 'DEMONSTRAÇÃO — RESULTADO SIMULADO'
                      : 'ANÁLISE CONCLUÍDA PELO GEMINI'}
                  </div>
                </div>
              )}
            </article>
          </section>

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

export default App
