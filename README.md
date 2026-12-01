# 🌱 EcoAlerta - Monitoramento Ambiental Inteligente

Aplicação web desenvolvida para o Exame de **Application Development** (2º Ano de Ciência da Computação - FIAP, 2026), voltada ao registro, consulta e acompanhamento de ocorrências ambientais comunitárias.

---

## 1. Introdução, Justificativa e Objetivos

### Problema
Comunidades urbanas frequentemente enfrentam problemas ambientais cotidianos — como descarte irregular de resíduos sólidos, vazamentos de água, poluição sonora ou contaminação de córregos — que demoram a ser mapeados e priorizados por falta de um canal simples e centralizado de registro.

### Público Beneficiado
Moradores de bairros e comunidades locais, associações de bairro, lideranças comunitárias e agentes públicos ou voluntários responsáveis pela zeladoria urbana e ambiental.

### Justificativa da Solução
A centralização das ocorrências em uma plataforma web acessível permite transformar relatos dispersos em indicadores objetivos. Ao classificar cada ocorrência por nível de prioridade (Baixa, Média ou Alta), a comunidade consegue identificar rapidamente situações críticas que exigem ação imediata.

### Objetivos
* **Geral:** Disponibilizar uma aplicação web full-stack para registro, persistência e monitoramento de ocorrências ambientais comunitárias.
* **Específicos:**
  * Permitir o cadastro validado de ocorrências com local, categoria, descrição e nível de prioridade.
  * Armazenar os registros de forma persistente em banco de dados NoSQL (MongoDB).
  * Exibir indicadores em tempo real (total de ocorrências e total de prioridade alta) e permitir a filtragem visual por criticidade.

### Alinhamento aos Objetivos de Desenvolvimento Sustentável (ODS - ONU)
* **ODS 11 (Cidades e Comunidades Sustentáveis):** Apoia a gestão participativa e a redução do impacto ambiental negativo per capita das cidades, especialmente no que diz respeito à gestão de resíduos.
* **ODS 6 (Água Potável e Saneamento):** Contribui para a identificação rápida de desperdícios de água e poluição de recursos hídricos locais.

---

## 2. Tecnologias Utilizadas
* **Front-end:** HTML5 semântico, CSS3 (Flexbox e Media Queries) e JavaScript (ES6+, Fetch API e manipulação do DOM).
* **Back-end:** Node.js e Express.
* **Banco de Dados:** MongoDB Atlas com Mongoose.

---
## 3. Instalação e execução

Pré-requisitos: Node.js 18+ e uma conta no MongoDB Atlas.

1. Clone o repositório e acesse a pasta:
   `git clone <url> && cd EcoAlerta-monitoramento-ambiental`
2. Instale as dependências: `npm install`
3. Copie `.env.example` para `.env` e preencha a `MONGO_URI`
   com a string de conexão do seu cluster no MongoDB Atlas.
4. Inicie o servidor: `npm start`
5. Acesse http://localhost:3000

O banco `monitoramento` e a coleção `ocorrencias` são criados
automaticamente no primeiro cadastro. Os dados persistem após
reiniciar o servidor, pois ficam no Atlas e não na memória.

---
## 4. Estrutura do Projeto

```text
monitoramento-ambiental/
├── config/
│   └── db.js                 # Configuração da conexão com o MongoDB
├── models/
│   └── Ocorrencia.js         # Schema e Model Mongoose das ocorrências
├── routes/
│   └── ocorrencias.js        # Rotas GET e POST da aplicação
├── public/
│   ├── index.html            # Interface principal (Dashboard, Cadastro e Consulta)
│   ├── 404.html              # Página de erro para rotas inexistentes
│   ├── style.css             # Estilização responsiva
│   └── script.js             # Validações, consumo da API e filtros dinâmicos
├── .env.example              # Exemplo de variáveis de ambiente
├── package.json              # Dependências do projeto
├── README.md                 # Documentação do projeto
└── server.js                 # Servidor principal Express


