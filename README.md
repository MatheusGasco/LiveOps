

\# LiveOps AI



\### Inteligência artificial aplicada ao monitoramento e à análise de incidentes em operações de transmissão ao vivo.



O \*\*LiveOps AI\*\* é um protótipo funcional que utiliza inteligência artificial para apoiar equipes de operações na identificação, análise e priorização de incidentes técnicos em ambientes de transmissão ao vivo.



A proposta é transformar informações sobre problemas operacionais em análises estruturadas, oferecendo contexto e sugestões de ações para auxiliar a tomada de decisão dos profissionais responsáveis.



\## 🎯 Problema e oportunidade



Operações de transmissão ao vivo dependem de diversos componentes, como encoders, transcoding, CDN, players e serviços de autenticação.



Quando ocorre uma falha, identificar sua origem, compreender seu impacto e definir as primeiras ações pode exigir análise de diferentes informações sob pressão de tempo.



O LiveOps AI explora o uso de inteligência artificial para tornar essa análise inicial mais organizada e objetiva.



\## 💡 Funcionalidades



\- \*\*Análise de incidentes com IA:\*\* integração com a API Google Gemini.

\- \*\*Classificação de incidentes:\*\* identificação de categorias técnicas.

\- \*\*Priorização:\*\* estimativa do nível de prioridade do incidente.

\- \*\*Análise de impacto:\*\* resumo dos possíveis efeitos na operação.

\- \*\*Sugestões de ações:\*\* recomendações de verificações técnicas.

\- \*\*Modo demonstração:\*\* cenários simulados para testar a aplicação sem depender da disponibilidade da API de IA.

\- \*\*Monitoramento de disponibilidade:\*\* verificações HTTP de serviços configurados, com controle de tempo de resposta.

\- \*\*Interface responsiva:\*\* experiência adaptada a diferentes tamanhos de tela.



\## 🧠 Como funciona



1\. O operador descreve o incidente identificado.

2\. O backend recebe e valida as informações.

3\. A aplicação prepara o contexto para análise.

4\. O serviço de IA utiliza o Google Gemini para interpretar o incidente.

5\. O resultado é apresentado de forma estruturada, com categoria, prioridade, resumo, impacto e ações sugeridas.

6\. O profissional avalia as informações e decide como proceder.



A inteligência artificial atua como ferramenta de apoio, não como substituta da análise e da decisão humana.



\## 🏗️ Arquitetura e tecnologias



\### Frontend

\- React

\- TypeScript

\- Vite

\- CSS



\### Backend

\- Java 25

\- Spring Boot

\- API REST

\- Maven



\### Inteligência artificial

\- Google Gemini API

\- Google GenAI SDK



\### Ferramentas

\- Git e GitHub

\- Docker

\- Render

\- Vercel



\## 📁 Estrutura do projeto



```text

LiveOpsAI/

├── backend/

│   ├── src/

│   ├── .mvn/

│   ├── Dockerfile

│   └── pom.xml

│

├── frontend/

│   ├── src/

│   ├── public/

│   ├── package.json

│   └── README.md

│

└── README.md

```



\## ⚙️ Como executar localmente



\### Pré-requisitos



\- Java 25

\- Node.js e npm

\- Git

\- Chave de API do Google Gemini para utilizar a análise real com IA.



\### 1. Clonar o repositório



```bash

git clone https://github.com/MatheusGasco/LiveOps.git

cd LiveOps

```



\### 2. Configurar o backend



Acesse a pasta:



```bash

cd backend

```



Configure a variável de ambiente `GEMINI\_API\_KEY` com sua própria chave da API do Google Gemini.



Execute os testes:



```bash

./mvnw clean test

```



Inicie o backend:



```bash

./mvnw spring-boot:run

```



\### 3. Configurar o frontend



Em outro terminal:



```bash

cd frontend

npm install

```



Configure a variável de ambiente `VITE\_API\_URL` apontando para o endereço do backend. Em ambiente local, o padrão utilizado pela aplicação é:



```env

VITE\_API\_URL=http://localhost:8080

```



Inicie o frontend:



```bash

npm run dev

```



Acesse o endereço local apresentado pelo Vite no terminal.



\## 📊 Monitoramento e demonstração



O protótipo possui uma funcionalidade de monitoramento baseada em requisições HTTP, permitindo verificar a disponibilidade e o tempo de resposta dos endereços configurados.



Na configuração atual de demonstração, os alvos de monitoramento utilizam serviços públicos do projeto FinanTrack.



\*\*Importante:\*\* essa configuração demonstra o mecanismo de monitoramento, mas não representa integração com a infraestrutura interna da LiveMode ou validação de uma transmissão real.



A aplicação também disponibiliza cenários simulados para demonstrar a análise de incidentes sem depender da disponibilidade da API Gemini.



\## 🧪 Validação técnica



Na etapa de desenvolvimento, foram realizados:



\- Build de produção do frontend.

\- Execução de testes automatizados do backend.

\- Verificação do endpoint de saúde da aplicação.

\- Testes dos cenários de demonstração.

\- Tratamento de erros relacionados à indisponibilidade e aos limites de utilização da API de IA.



\## 🔭 Evoluções futuras



\- Integração com plataformas reais de observabilidade.

\- Análise de logs e métricas operacionais.

\- Histórico e correlação de incidentes.

\- Autenticação e controle de acesso por perfil.

\- Testes ponta a ponta.

\- Expansão das capacidades de análise com IA.



\## ⚠️ Limitações e responsabilidade



O LiveOps AI é um protótipo desenvolvido para demonstrar uma oportunidade de aplicação de inteligência artificial em operações de transmissão ao vivo.



A análise gerada pela IA deve ser considerada uma recomendação inicial, sujeita à validação por profissionais responsáveis.



O projeto não possui integração com sistemas internos da LiveMode nem acesso a dados reais de transmissões.



\---



\*\*LiveOps AI — Mais clareza para entender. Mais contexto para decidir.\*\*



