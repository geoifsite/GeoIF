// Executa database/schema.sql no banco configurado no .env:  npm run db:init
const fs = require('fs');
const path = require('path');
const pool = require('../config/database');

(async () => {
  try {
    const sql = fs.readFileSync(path.join(__dirname, '../../database/schema.sql'), 'utf8');
    await pool.query(sql);
    console.log('Schema aplicado com sucesso (tabela amostras_minerais pronta).');
  } catch (e) {
    console.error('Falha ao aplicar o schema:', e.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
