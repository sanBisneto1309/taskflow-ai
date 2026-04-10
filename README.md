# TaskFlow AI

Gerenciador de tarefas com priorização inteligente via Claude AI.  
Roda localmente com **SQLite** — sem Docker, sem PostgreSQL.

## Stack

| Camada   | Tecnologia                          |
|----------|-------------------------------------|
| Frontend | React 18 + Vite + Tailwind CSS      |
| Estado   | Zustand                             |
| Backend  | Node.js + Express + TypeScript      |
| ORM      | Prisma (SQLite)                     |
| Banco    | SQLite (arquivo local `dev.db`)     |
| IA       | Anthropic Claude API                |
| Auth     | JWT + bcrypt                        |

## Início rápido

### Pré-requisitos
- Node.js 18+
- Uma chave da [Anthropic API](https://console.anthropic.com/)

### 1. Configure o ambiente

```bash
cp .env.example backend/.env
# Abra backend/.env e preencha ANTHROPIC_API_KEY e JWT_SECRET
```

### 2. Backend

```bash
cd backend
npm install
npx prisma migrate dev --name init
npm run dev
# Servidor em http://localhost:3001
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
# App em http://localhost:5173
```

Pronto! O banco SQLite é criado automaticamente em `backend/prisma/dev.db`.

## Estrutura

```
taskflow-ai/
├── .env.example
├── backend/
│   ├── prisma/schema.prisma     # SQLite: User, Task, UserPattern
│   └── src/
│       ├── index.ts
│       ├── config/prisma.ts
│       ├── middlewares/auth.middleware.ts
│       ├── controllers/         # auth · task · ai
│       ├── services/ai.service.ts
│       └── routes/              # auth · task · ai
└── frontend/
    └── src/
        ├── App.tsx
        ├── pages/               # LoginPage · DashboardPage
        ├── components/          # TaskCard · TaskForm · AISuggestion · StatsBar
        ├── store/taskStore.ts   # Zustand
        ├── hooks/useAuth.ts
        └── services/api.ts      # Axios + interceptor JWT
```

## API

### Auth
| Método | Rota               | Descrição      |
|--------|--------------------|----------------|
| POST   | /api/auth/register | Criar conta    |
| POST   | /api/auth/login    | Login + token  |

### Tasks *(requer Bearer token)*
| Método | Rota           | Descrição        |
|--------|----------------|------------------|
| GET    | /api/tasks     | Listar tarefas   |
| POST   | /api/tasks     | Criar tarefa     |
| PATCH  | /api/tasks/:id | Atualizar tarefa |
| DELETE | /api/tasks/:id | Deletar tarefa   |

### AI *(requer Bearer token)*
| Método | Rota                | Descrição                          |
|--------|---------------------|------------------------------------|
| POST   | /api/ai/analyze     | Priorizar tarefas com Claude       |
| POST   | /api/ai/complete/:id| Concluir + atualizar padrão do user|

## Como a IA aprende

A cada tarefa concluída, o tempo de conclusão é registrado em `UserPattern`.  
Na próxima análise, esse histórico é enviado ao Claude como contexto extra, tornando as sugestões progressivamente mais personalizadas.
