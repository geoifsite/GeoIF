import { testarConexao } from '../config/database.js';

/** GET /api/saude — confirma que a API e o banco estão respondendo. */
export async function saude(_req, res) {
  try {
    await testarConexao();
    res.json({ status: 'ok', banco: 'conectado' });
  } catch (erro) {
    console.error('[saude] Falha ao consultar o banco:', erro.message);
    res.status(503).json({ status: 'indisponivel', banco: 'sem conexao' });
  }
}
