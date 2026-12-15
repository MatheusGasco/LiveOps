
export type AnalysisMode = 'ai' | 'demo'

export type IncidentAnalysis = {
  category: string
  priority:
    | 'CRITICO'
    | 'CRÍTICO'
    | 'ALTO'
    | 'MEDIO'
    | 'MÉDIO'
    | 'BAIXO'
  summary: string
  impact: string
  responsibleTeam: string
  initialAction: string
  missingInformation: string[]
}

export type SystemCheck = {
  system: string
  component: string
  url: string
  status: 'ONLINE' | 'OFFLINE' | string
  httpStatus: number
  responseTimeMs: number
  message: string
  checkedAt: string
}

export type IncidentScenario = {
  id: string
  title: string
  description: string
  affectedService: string
  usersAffected: string
  label: string
  details: string
}

export type IncidentHistoryItem = {
  id: string
  title: string
  affectedService: string
  usersAffected: string
  analysisMode: AnalysisMode
  analysis: IncidentAnalysis
  createdAt: string
}
