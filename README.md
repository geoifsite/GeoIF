# GeoIF — Acervo Digital de Geociências do IFPR

Acervo digital público de rochas e minerais do projeto de Geociências do Instituto Federal do Paraná, com cadastro e edição protegidos por senha de autorização (sem login tradicional).

## Tecnologias
- **Front-end:** React 18 (Vite), JavaScript, React Router DOM (`useNavigate`), TailwindCSS, Lucide React, react-helmet-async
- **Back-end:** Node.js, Express, PostgreSQL (`pg`), Cors, Dotenv, Helmet, express-rate-limit

## Estrutura
```
GEOIF/
├── backend/
│   ├── database/schema.sql          # tabela amostras_minerais (schema exato)
│   ├── src/
│   │   ├── config/ (env.js, database.js)
│   │   ├── routes/ controllers/ services/ validators/ middlewares/
│   │   ├── scripts/initDb.js        # aplica o schema (npm run db:init)
│   │   ├── app.js  server.js
│   ├── .env  .env.example  package.json
└── frontend/
    ├── public/ (favicon.svg, robots.txt, sitemap.xml, images/)
    ├── scripts/gerar-sitemap.mjs
    ├── src/ (components, pages, context, hooks, services, utils, data)
    └── .env  .env.example  package.json
```

## Instalação (terminal do VS Code)

Requisitos: Node.js 18+ e PostgreSQL 14+.

### 1. Banco de dados
```bash
# Linux/macOS: psql -U postgres   |  Windows: abra o "SQL Shell (psql)"
psql -U postgres -c "CREATE DATABASE geoif;"
```

### 2. Back-end
```bash
cd backend
npm install
```
Abra `backend/.env` e preencha **DB_PASSWORD** (e demais dados do banco). Depois:
```bash
npm run db:init        # cria a tabela amostras_minerais
npm run dev            # API em http://localhost:3001
```
Teste a conexão: abra `http://localhost:3001/api/saude` → `{"status":"ok","banco":"conectado"}`.

### 3. Front-end (outro terminal)
```bash
cd frontend
npm install
npm run dev            # site em http://localhost:5173
```

## Variáveis de ambiente (todas os segredos ficam em `backend/.env`)
| Variável | Para quê |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_SSL` | Conexão com o PostgreSQL (ou use `DATABASE_URL`) |
| `SENHA_CADASTRO` | Senha para cadastrar/editar amostras |
| `TOKEN_SECRET` | Chave que assina os tokens temporários (mín. 32 caracteres em produção) |
| `TOKEN_TTL_MINUTES` | Validade do token (padrão 15) |
| `CORS_ORIGINS` | Origens do front-end permitidas, separadas por vírgula |
| `TRUST_PROXY` | `true` em hospedagens com proxy reverso |

O front-end (`frontend/.env`) tem apenas valores públicos: `VITE_API_URL` e `VITE_SITE_URL`.

Na hospedagem, cadastre estas mesmas variáveis no painel do serviço; **não envie o `.env` ao Git** (já está no `.gitignore`).

## API
| Método | Rota | Acesso |
|---|---|---|
| GET | `/api/amostras?busca=&familia=&ordenar=&ordem=&pagina=&limite=` | Público |
| GET | `/api/amostras/familias` | Público |
| GET | `/api/amostras/estatisticas` | Público |
| GET | `/api/amostras/:id` | Público |
| POST | `/api/auth/autorizar` (`{ "senha": "..." }`) | Público, limitado a 5 falhas/15 min por IP |
| POST | `/api/amostras` | Token (`Authorization: Bearer …`) |
| PUT | `/api/amostras/:id` | Token |
| GET | `/api/saude` | Público |

`ordenar`: `recentes`, `nome`, `familia`, `dureza` · `ordem`: `asc`/`desc` · `limite`: até 48.

Teste rápido por terminal:
```bash
TOKEN=$(curl -s -X POST localhost:3001/api/auth/autorizar -H "Content-Type: application/json" -d '{"senha":"SUA_SENHA"}' | node -pe "JSON.parse(require('fs').readFileSync(0)).token")
curl -X POST localhost:3001/api/amostras -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome_amostra":"Quartzo","familia":"Silicatos","dureza":7}'
```

## Segurança
- A senha é validada só no servidor (`crypto.timingSafeEqual` sobre hashes SHA-256) e **nunca** é devolvida ao navegador.
- O servidor devolve um token HMAC-SHA256 de 15 min, vinculado ao IP e ao User-Agent. No React ele fica **só em memória** (sem localStorage/sessionStorage/cookies); recarregar a página exige a senha de novo.
- Helmet, CORS com lista de origens, rate limit geral/escrita/autorização, corpo JSON limitado a 50 KB, SQL 100% parametrizado, ordenação por lista branca, validação e sanitização, erros genéricos sem stack trace.
- **Troque `SENHA_CADASTRO` (Geoifdb2026 é só de desenvolvimento) e use HTTPS em produção.** Como a senha foi compartilhada em texto durante o desenvolvimento, considere-a exposta.

## Imagens das amostras
O schema não tem coluna de imagem. Para uma amostra ter foto, salve `frontend/public/images/amostras/{id}.webp`. Sem o arquivo, aparece uma composição cristalina padrão.

## Conteúdo futuro
- Membros: edite `frontend/src/data/membros.js`.
- Resultados e Eventos: edite `frontend/src/data/resultados.js`.
- O Projeto: substitua os `<PlaceholderSection />` em `frontend/src/pages/Projeto.jsx`.

## Produção e SEO
```bash
cd frontend && npm run build   # gera sitemap/robots com VITE_SITE_URL e inclui as amostras da API
```
Defina `VITE_API_URL` e `VITE_SITE_URL` reais antes do build e configure o servidor para devolver `index.html` em rotas desconhecidas (SPA fallback). Páginas de SPA dependem de o Google executar JavaScript; para indexação mais robusta, considere pré-renderização no build (ex.: `react-snap` ou `vite-plugin-prerender`), que não altera a stack. **Esta versão não inclui pré-renderização.**
