# Consultório - Frontend

Frontend Next.js para sistema de consultório médico.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Zustand (state management)
- js-cookie (gerenciamento de tokens)
- Lucide React (ícones)

## Setup

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
npm start
```

## Configuração

Crie um arquivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

## Estrutura

```
src/
├── app/
│   ├── dashboard/
│   │   └── page.tsx       # Dashboard pós-login
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout raiz
│   └── page.tsx           # Página de login
├── components/
│   ├── Button.tsx         # Botão customizado
│   └── Input.tsx          # Input customizado
├── lib/
│   ├── api.ts             # Cliente HTTP
│   └── auth-store.ts      # Store de autenticação
├── types/
│   └── auth.ts            # Tipos TypeScript
└── middleware.ts          # Proteção de rotas
```

## Funcionalidades

- ✅ Login com email ou username
- ✅ Armazenamento seguro de tokens
- ✅ Refresh token automático
- ✅ Proteção de rotas
- ✅ Logout
- ✅ Dashboard com dados do usuário
- ✅ Design responsivo
- ✅ Animações e micro-interações

## API Endpoints Esperados

```
POST /api/auth/login          # Login
POST /api/auth/refresh        # Refresh token
POST /api/auth/logout         # Logout
GET  /api/users/me            # Dados do usuário logado
```
