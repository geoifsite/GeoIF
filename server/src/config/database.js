// Conexão centralizada com o PostgreSQL (pool único).
const { Pool } = require('pg');
const { db } = require('./env');

const pool = new Pool({
  ...db,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

pool.on('error', (err) => {
  console.error('Erro inesperado no pool do PostgreSQL:', err.message);
});

module.exports = pool;
