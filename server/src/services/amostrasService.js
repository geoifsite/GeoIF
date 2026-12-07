// Todo o acesso ao banco de dados fica aqui. Apenas consultas parametrizadas.
const pool = require('../config/database');

// Lista branca de colunas de ordenação: o valor do usuário nunca vai direto ao SQL.
// "recentes" usa o id (maior id = amostra cadastrada mais recentemente).
const ORDENACAO = {
  nome: 'LOWER(nome_amostra)',
  familia: 'LOWER(familia)',
  dureza: 'dureza',
  recentes: 'id',
};

const COLUNAS = [
  'nome_amostra', 'familia', 'nome_popular', 'cor', 'brilho', 'transparencia',
  'habito_cristalino', 'textura', 'clivagem', 'dureza', 'magnetismo',
  'fluorecencia', 'composicao', 'descricao',
];

const escaparLike = (t) => t.replace(/[\\%_]/g, '\\$&');

async function listar({ busca, familia, ordenar, ordem, pagina, limite }) {
  const condicoes = [];
  const params = [];

  if (busca) {
    params.push(`%${escaparLike(busca)}%`);
    condicoes.push(`nome_amostra ILIKE $${params.length}`);
  }
  if (familia) {
    params.push(familia);
    condicoes.push(`familia = $${params.length}`);
  }
  const where = condicoes.length ? `WHERE ${condicoes.join(' AND ')}` : '';

  const coluna = ORDENACAO[ordenar] || ORDENACAO.recentes;
  const direcao = ordem === 'asc' ? 'ASC' : 'DESC';

  const { rows: contagem } = await pool.query(`SELECT COUNT(*)::int AS total FROM amostras_minerais ${where}`, params);
  const total = contagem[0].total;

  const offset = (pagina - 1) * limite;
  const { rows } = await pool.query(
    `SELECT * FROM amostras_minerais ${where}
     ORDER BY ${coluna} ${direcao} NULLS LAST, id DESC
     LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
    [...params, limite, offset],
  );

  return { dados: rows, total, pagina, totalPaginas: Math.max(1, Math.ceil(total / limite)) };
}

async function buscarPorId(id) {
  const { rows } = await pool.query('SELECT * FROM amostras_minerais WHERE id = $1', [id]);
  return rows[0] || null;
}

async function listarFamilias() {
  const { rows } = await pool.query(
    `SELECT familia, COUNT(*)::int AS quantidade FROM amostras_minerais
     WHERE familia IS NOT NULL AND familia <> '' GROUP BY familia ORDER BY LOWER(familia)`,
  );
  return rows;
}

async function estatisticas() {
  const { rows } = await pool.query(
    `SELECT COUNT(*)::int AS total_amostras,
            COUNT(DISTINCT familia)::int AS total_familias
     FROM amostras_minerais`,
  );
  return rows[0];
}

async function criar(dados) {
  const valores = COLUNAS.map((c) => dados[c]);
  const marcadores = COLUNAS.map((_, i) => `$${i + 1}`).join(', ');
  const { rows } = await pool.query(
    `INSERT INTO amostras_minerais (${COLUNAS.join(', ')}) VALUES (${marcadores}) RETURNING *`,
    valores,
  );
  return rows[0];
}

async function atualizar(id, dados) {
  const sets = COLUNAS.map((c, i) => `${c} = $${i + 1}`).join(', ');
  const { rows } = await pool.query(
    `UPDATE amostras_minerais SET ${sets} WHERE id = $${COLUNAS.length + 1} RETURNING *`,
    [...COLUNAS.map((c) => dados[c]), id],
  );
  return rows[0] || null;
}

module.exports = { listar, buscarPorId, listarFamilias, estatisticas, criar, atualizar };
