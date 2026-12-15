
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type FormEvent,
} from 'react'
import { demoAnalyses } from '../demoAnalyses'
import type {
  AnalysisMode,
  IncidentAnalysis,
  IncidentHistoryItem,
  IncidentScenario,
  SystemCheck,
} from '../types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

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

type LiveOpsContextValue = {
  title: string
  setTitle: (value: string) => void
  description: string
  setDescription: (value: string) => void
  affectedService: string
  setAffectedService: (value: string) => void
  usersAffected: string
  setUsersAffected: (value: string) => void
  selectedScenario: string
  setSelectedScenario: (value: string) => void
  analysisMode: AnalysisMode
  setAnalysisMode: (value: AnalysisMode) => void
  analysis: IncidentAnalysis | null
  loading: boolean
  error: string
  monitorChecks: SystemCheck[]
  monitoring: boolean
  monitoringError: string
  lastScan: Date | null
  onlineCount: number
  offlineCount: number
  averageResponse: number
  history: IncidentHistoryItem[]
  incidentScenarios: IncidentScenario[]
  applyScenario: (scenario: IncidentScenario) => void
  handleAnalyze: (event: FormEvent<HTMLFormElement>) => Promise<void>
  handleMonitoring: () => Promise<void>
  resetForm: () => void
}

const LiveOpsContext = createContext<LiveOpsContextValue | null>(null)

export function LiveOpsProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [affectedService, setAffectedService] = useState('')
  const [usersAffected, setUsersAffected] = useState('')
  const [selectedScenario, setSelectedScenario] = useState('')
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('ai')

  const [analysis, setAnalysis] = useState<IncidentAnalysis | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function changeAnalysisMode(value: AnalysisMode) {
    setAnalysisMode(value)
    setAnalysis(null)
    setError('')
  }

  const [monitorChecks, setMonitorChecks] = useState<SystemCheck[]>([])
  const [monitoring, setMonitoring] = useState(false)
  const [monitoringError, setMonitoringError] = useState('')
  const [lastScan, setLastScan] = useState<Date | null>(null)
  const [history, setHistory] = useState<IncidentHistoryItem[]>([])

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
      let result: IncidentAnalysis

      if (analysisMode === 'demo') {
        const simulatedAnalysis = demoAnalyses[selectedScenario]

        if (!simulatedAnalysis) {
          throw new Error(
            'Selecione um dos cenários disponíveis para executar a demonstração.',
          )
        }

        result = simulatedAnalysis
      } else {
        const response = await fetch(`${API_BASE_URL}/api/incidents/analyze`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title,
            description,
            affectedService,
            usersAffected: usersAffected || null,
          }),
        })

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
            TIMEOUT: 'A análise excedeu o tempo limite. Tente novamente.',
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

        result = await response.json()
      }

      setAnalysis(result)

      const historyItem: IncidentHistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title,
        affectedService: affectedService || 'Não informado',
        usersAffected: usersAffected || 'Não informado',
        analysisMode,
        analysis: result,
        createdAt: new Date().toISOString(),
      }

      setHistory((previous) => [historyItem, ...previous])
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
      const response = await fetch(`${API_BASE_URL}/api/monitoring/scan`, {
        method: 'POST',
      })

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

  const value: LiveOpsContextValue = {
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
    setAnalysisMode: changeAnalysisMode,
    analysis,
    loading,
    error,
    monitorChecks,
    monitoring,
    monitoringError,
    lastScan,
    onlineCount,
    offlineCount,
    averageResponse,
    history,
    incidentScenarios,
    applyScenario,
    handleAnalyze,
    handleMonitoring,
    resetForm,
  }

  return (
    <LiveOpsContext.Provider value={value}>
      {children}
    </LiveOpsContext.Provider>
  )
}

export function useLiveOps() {
  const context = useContext(LiveOpsContext)

  if (!context) {
    throw new Error('useLiveOps deve ser usado dentro de LiveOpsProvider.')
  }

  return context
}
