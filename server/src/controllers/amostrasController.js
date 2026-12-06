const service = require('../services/amostrasService');
const AppError = require('../middlewares/AppError');

const inteiro = (v, padrao, min, max) => {
  const n = parseInt(v, 10);
  if (!Number.isFinite(n)) return padrao;
  return Math.min(Math.max(n, min), max);
};
const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

async function listar(req, res) {
  const resultado = await service.listar({
    busca: texto(req.query.busca, 150),
    familia: texto(req.query.familia, 100),
    ordenar: texto(req.query.ordenar, 20),
    ordem: texto(req.query.ordem, 4).toLowerCase(),
    pagina: inteiro(req.query.pagina, 1, 1, 100000),
    limite: inteiro(req.query.limite, 12, 1, 48),
  });
  res.json(resultado);
}

async function buscar(req, res) {
  const amostra = await service.buscarPorId(req.params.id);
  if (!amostra) throw new AppError(404, 'Amostra não encontrada.');
  res.json(amostra);
}

async function familias(_req, res) {
  res.json(await service.listarFamilias());
}

async function estatisticas(_req, res) {
  res.json(await service.estatisticas());
}

async function criar(req, res) {
  const amostra = await service.criar(req.dadosAmostra);
  res.status(201).json(amostra);
}

async function atualizar(req, res) {
  const amostra = await service.atualizar(req.params.id, req.dadosAmostra);
  if (!amostra) throw new AppError(404, 'Amostra não encontrada.');
  res.json(amostra);
}

module.exports = { listar, buscar, familias, estatisticas, criar, atualizar };
