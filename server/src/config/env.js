// Carrega e valida as variáveis de ambiente. Falha cedo se algo essencial faltar.
require('dotenv').config();

const exigidas = ['SENHA_CADASTRO', 'TOKEN_SECRET'];
const faltando = exigidas.filter((nome) => !process.env[nome]);
if (faltando.length) {
  console.error(`Variáveis de ambiente ausentes: ${faltando.join(', ')}. Veja backend/.env.example`);
  process.exit(1);
}

const isProduction = process.env.NODE_ENV === 'production';

if (isProduction && process.env.TOKEN_SECRET.length < 32) {
  console.error('TOKEN_SECRET deve ter ao menos 32 caracteres em produção.');
  process.exit(1);
}

module.exports = {
  isProduction,
  port: Number(process.env.PORT) || 3001,
  trustProxy: process.env.TRUST_PROXY === 'true',
  corsOrigins: (process.env.CORS_ORIGINS || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  senhaCadastro: process.env.SENHA_CADASTRO,
  tokenSecret: process.env.TOKEN_SECRET,
  tokenTtlMs: (Number(process.env.TOKEN_TTL_MINUTES) || 15) * 60 * 1000,
  db: {
    connectionString: process.env.DATABASE_URL || undefined,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
  },
};
