# LiveOps AI

Plataforma inteligente de apoio à operação e monitoramento de sistemas, desenvolvida para transformar incidentes técnicos em informações acionáveis.

## Funcionalidades

- **Análise inteligente de incidentes:** utiliza a API Google Gemini para classificar incidentes, identificar prioridades, resumir ocorrências e sugerir ações.
- **Monitoramento de sistemas:** verifica a disponibilidade HTTP e o tempo de resposta de serviços publicados.
- **Painel operacional:** reúne informações de análise e monitoramento em uma interface centralizada.

## Tecnologias

### Frontend
- React
- TypeScript
- Vite
- CSS

### Backend
- Java
- Spring Boot
- Maven
- Google GenAI SDK

### Inteligência artificial
- Google Gemini API
- Modelo configurado: `gemini-3.8-flash`

## Estrutura do projeto

```text
LiveOpsAI/
├── backend/
│   └── src/
│       └── main/
│           ├── java/
│           └── resources/
└── frontend/
    ├── public/
    └── src/
```

## Pré-requisitos

- Java 25 ou compatível com a configuração do projeto.
- Node.js e npm.
- Acesso à API Google Gemini.

## Configuração

Configure a variável de ambiente `GEMINI_API_KEY` no ambiente de execução do backend.

A chave de API não deve ser adicionada ao repositório.

## Executar o backend

Na pasta `backend`:

```bash
./mvnw spring-boot:run
```

O backend utiliza a porta `8080`.

## Executar o frontend

Na pasta `frontend`:

```bash
npm install
npm run dev
```

O Vite disponibiliza a aplicação localmente, normalmente em:

```text
http://localhost:5173
```

## Compilação do frontend

```bash
npm run build
```

## Monitoramento

O módulo de monitoramento realiza verificações HTTP dos serviços configurados no backend, registrando disponibilidade e latência das respostas.

## Objetivo

Demonstrar como inteligência artificial e monitoramento podem apoiar equipes de operações, melhorando a triagem de incidentes e a visibilidade sobre serviços digitais.