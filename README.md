# 🚀 Inbazz Dashboard - TikTok Shop Integration Platform

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-2.86.2-3ECF8E?logo=supabase&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-API-000000?logo=flask&logoColor=white)

## 📋 Descrição

**Inbazz Dashboard** é uma plataforma completa de gestão e integração com o **TikTok Shop**, desenvolvida para influenciadores digitais, marcas e vendedores que utilizam a plataforma TikTok para vender produtos. O sistema oferece uma visão 360° do negócio, desde o gerenciamento de pedidos e produtos até análises financeiras e rastreamento de criadores de conteúdo.

### ✨ Principais Funcionalidades

- **📊 Dashboard de Creators**: Visualização completa de métricas de desempenho de influenciadores
- **🛍️ TikTok Shop Manager**: Gerenciamento integrado de pedidos, produtos e finanças do TikTok Shop
- **👥 Minha Comunidade**: Gestão da comunidade de criadores e afiliados
- **📢 Campanhas**: Criação e monitoramento de campanhas de marketing
- **👂 Social Listening**: Análise de menções e sentimento de marca nas redes sociais
- **📦 Trackings**: Rastreamento de pedidos e logística
- **🌱 Seeding**: Gestão de produtos enviados para influenciadores (product seeding)
- **💰 Financeiro**: Análise detalhada de settlements e receitas
- **🔔 Notificações**: Central de notificações em tempo real

## 🏗️ Arquitetura do Projeto

### Frontend
```
src/
├── components/           # Componentes React
│   ├── DashboardCreators.tsx
│   ├── TikTokShopManager.tsx
│   ├── MinhaComunidade.tsx
│   ├── Campanhas.tsx
│   ├── SocialListening.tsx
│   ├── Trackings.tsx
│   ├── Seeding.tsx
│   ├── Financeiro.tsx
│   ├── Notificacoes.tsx
│   └── Sidebar.tsx
├── lib/                 # Serviços e utilitários
│   ├── supabase.ts      # Cliente Supabase
│   ├── tiktokService.ts # API TikTok Shop
│   ├── tiktokSupabaseService.ts
│   └── utils.ts
└── scripts/             # Scripts de utilidades
    ├── seedTikTokData.ts
    └── testSupabase.ts
```

### Backend
```
tiktok-shop/
├── mockapinova.py       # API Mock Flask (TikTok Shop)
├── bot_integracao.py    # Bot de integração
└── ecosystem.config.cjs # Configuração PM2
```

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19.2** - Biblioteca JavaScript para interfaces
- **TypeScript** - Superset JavaScript com tipagem estática
- **Vite** - Build tool ultrarrápido
- **TailwindCSS 4.x** - Framework CSS utility-first
- **Recharts** - Biblioteca de gráficos para React
- **Lucide React** - Ícones modernos
- **Supabase** - Backend as a Service (BaaS) para persistência de dados

### Backend
- **Python 3.x** - Linguagem de programação
- **Flask** - Framework web minimalista
- **Flask-CORS** - Suporte a CORS
- **PM2** - Gerenciador de processos para produção

### Infraestrutura
- **Supabase (PostgreSQL)** - Banco de dados e autenticação
- **PM2** - Gerenciamento de processos persistentes

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ 
- Python 3.x
- npm ou yarn
- PM2 (opcional, para produção)

### Passo 1: Clone o Repositório
```bash
git clone <url-do-repositorio>
cd "Novo Inbazz"
```

### Passo 2: Instalar Dependências Frontend
```bash
npm install
```

### Passo 3: Configurar Ambiente Python
```bash
python3 -m venv .venv
source .venv/bin/activate  # No Windows: .venv\Scripts\activate
pip install flask flask-cors requests
```

### Passo 4: Configurar Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto:
```env
VITE_SUPABASE_URL=sua_url_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_supabase
```

### Passo 5: Configurar Banco de Dados
Execute os scripts SQL no Supabase:
```bash
# Execute no Supabase SQL Editor:
# 1. supabase_schema.sql
# 2. tiktok_shop_schema.sql
# 3. disable_rls.sql (opcional, apenas para desenvolvimento)
```

## 🚀 Executando o Projeto

### Modo Desenvolvimento

#### Frontend (React + Vite)
```bash
npm run dev
```
Acesse: `http://localhost:5173`

#### Backend (Mock API Flask)
```bash
cd tiktok-shop
source ../.venv/bin/activate
python mockapinova.py
```
API disponível em: `http://localhost:5001`

#### Bot de Integração
```bash
cd tiktok-shop
source ../.venv/bin/activate
python bot_integracao.py
```

### Modo Produção (PM2)

```bash
# Instalar PM2 globalmente
npm install -g pm2

# Iniciar serviços
cd tiktok-shop
pm2 start ecosystem.config.cjs

# Verificar status
pm2 status

# Ver logs
pm2 logs
```

## 📚 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Gera build de produção |
| `npm run preview` | Preview do build de produção |
| `npm run lint` | Executa linter ESLint |
| `npm run seed:tiktok` | Popula banco de dados com dados do TikTok |

## 🔌 API Endpoints (Mock API)

A Mock API simula a estrutura completa da TikTok Shop API:

### Produtos
```http
GET /api/products/details?product_id={id}
```
Retorna detalhes do produto com estrutura de preços dual e informações de compliance.

### Pedidos
```http
GET /api/orders/detail?order_ids={id}
```
Retorna detalhes do pedido incluindo informação do creator/afiliado.

### Financeiro
```http
GET /api/finance/settlements
```
Retorna relatório de settlements com decomposição granular de receitas.

### Webhooks
```http
POST /webhook/simulate?type=ORDER_STATUS_UPDATE
```
Simula disparo de webhook para testes.

## 🗃️ Estrutura do Banco de Dados

### Tabelas Principais

#### `tiktok_orders`
Armazena todos os pedidos do TikTok Shop com informações detalhadas de compradores, criadores e status de fulfillment.

#### `tiktok_settlements`
Registros financeiros de settlements incluindo comissões, taxas e valores líquidos.

#### `tiktok_products`
Catálogo de produtos com SKUs, preços e informações de compliance.

## 🔐 Segurança

- Arquivo `.env` **NÃO** é versionado (está no `.gitignore`)
- Credenciais sensíveis devem ser armazenadas em variáveis de ambiente
- RLS (Row Level Security) configurável no Supabase
- CORS habilitado apenas para origens confiáveis em produção

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

## 📝 Licença

Este projeto é proprietário e confidencial.

## 📧 Contato

Para mais informações, entre em contato com a equipe de desenvolvimento.

---

**Desenvolvido com ❤️ pela equipe Inbazz**
