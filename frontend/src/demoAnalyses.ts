
type DemoIncidentAnalysis = {
  category: string
  priority: 'CRITICO' | 'CRÍTICO' | 'ALTO' | 'MEDIO' | 'MÉDIO' | 'BAIXO'
  summary: string
  impact: string
  responsibleTeam: string
  initialAction: string
  missingInformation: string[]
}

export const demoAnalyses: Record<string, DemoIncidentAnalysis> = {
  cdn: {
    category: 'Distribuição de Conteúdo (CDN)',
    priority: 'ALTO',
    summary:
      'Degradação na distribuição via CDN, causando buffering, lentidão no carregamento e oscilações na qualidade da transmissão para aproximadamente 300 espectadores.',
    impact:
      'Impacto informado de aproximadamente 300 usuários. A extensão total do problema e o percentual da audiência afetada ainda precisam ser confirmados.',
    responsibleTeam: 'Engenharia de Vídeo / Distribuição CDN',
    initialAction:
      'Verificar métricas de latência, erros HTTP, cache e comunicação com a origem. Identificar os pontos de distribuição afetados e reunir evidências antes de realizar alterações de roteamento.',
    missingInformation: [
      'Total de espectadores da transmissão.',
      'Regiões e provedores de internet afetados.',
      'Métricas de latência, erros HTTP e cache da CDN.',
      'Condição atual do servidor de origem.',
    ],
  },

  encoder: {
    category: 'Ingestão de Vídeo',
    priority: 'CRITICO',
    summary:
      'Interrupções no fluxo de vídeo enviado pelo encoder estão provocando congelamentos e períodos sem imagem. A causa ainda não foi confirmada e pode estar relacionada ao equipamento de codificação ou ao sinal de origem.',
    impact:
      'Aproximadamente 1.200 usuários foram identificados como potencialmente impactados. A continuidade da transmissão está sob risco enquanto o fluxo de origem permanecer instável.',
    responsibleTeam: 'Broadcast / Engenharia de Ingestão',
    initialAction:
      'Verificar o sinal recebido na origem e a saída do encoder. Comparar as métricas de entrada e saída, consultar os registros de eventos e verificar a disponibilidade de uma fonte alternativa, caso exista.',
    missingInformation: [
      'Estado atual do sinal de origem.',
      'Logs e métricas do encoder.',
      'Condição da conexão de rede utilizada na ingestão.',
      'Disponibilidade de uma fonte de transmissão alternativa.',
      'Total de espectadores da transmissão.',
    ],
  },

  transcoding: {
    category: 'Transcoding',
    priority: 'ALTO',
    summary:
      'Falhas no processamento de vídeo estão comprometendo a geração de versões alternativas de qualidade. O cenário pode prejudicar a adaptação automática da resolução durante a reprodução.',
    impact:
      'Aproximadamente 800 usuários foram identificados como impactados, com relatos de baixa resolução e dificuldades na adaptação da qualidade do vídeo.',
    responsibleTeam: 'Engenharia de Vídeo / Transcoding',
    initialAction:
      'Inspecionar o estado dos processos de transcoding, os registros de falhas e os perfis de saída. Verificar também a disponibilidade de recursos computacionais antes de considerar qualquer reinicialização.',
    missingInformation: [
      'Quais perfis de qualidade estão apresentando falhas.',
      'Mensagens de erro dos processos de transcoding.',
      'Métricas de utilização dos recursos computacionais.',
      'Quantidade total de espectadores da transmissão.',
    ],
  },

  player: {
    category: 'Player de Vídeo',
    priority: 'ALTO',
    summary:
      'Falhas na inicialização da reprodução estão impedindo parte dos espectadores de assistir à transmissão. A página carrega normalmente, mas o player apresenta erros ao iniciar o vídeo.',
    impact:
      'Aproximadamente 2.500 usuários foram identificados como potencialmente impactados pela dificuldade de iniciar a reprodução.',
    responsibleTeam: 'Engenharia de Player / Frontend de Vídeo',
    initialAction:
      'Coletar os erros apresentados pelo player e verificar as etapas de inicialização da reprodução. Investigar o carregamento do manifesto, a obtenção de autorização e eventuais dependências de DRM, quando aplicáveis.',
    missingInformation: [
      'Código e mensagem de erro apresentados pelo player.',
      'Navegadores, dispositivos e plataformas afetados.',
      'Métricas de inicialização e falhas de reprodução.',
      'Condição dos serviços responsáveis pelo fornecimento do conteúdo.',
      'Total de espectadores da transmissão.',
    ],
  },

  auth: {
    category: 'Autenticação / Gestão de Acesso',
    priority: 'CRITICO',
    summary:
      'Falhas no processo de autenticação estão impedindo usuários de realizar login e acessar a transmissão. O comportamento relatado indica possível comprometimento de um serviço essencial para a liberação de acesso.',
    impact:
      'Aproximadamente 600 usuários foram identificados como potencialmente impactados. A falha pode impedir o acesso à transmissão enquanto o processo de autenticação permanecer comprometido.',
    responsibleTeam: 'Backend / Identidade e Gestão de Acesso',
    initialAction:
      'Verificar a disponibilidade do serviço de autenticação, os códigos de erro retornados, a latência das requisições e possíveis alterações recentes. Investigar também as dependências de identidade e acesso antes de realizar mudanças.',
    missingInformation: [
      'Códigos HTTP e mensagens de erro retornados.',
      'Taxa de falhas e latência das requisições de autenticação.',
      'Total de usuários que tentaram acessar a transmissão.',
      'Estado dos serviços externos de identidade, caso existam.',
      'Alterações recentes no ambiente de autenticação.',
    ],
  },
}
