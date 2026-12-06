const { isProduction } = require('../config/env');
const AppError = require('./AppError');

function naoEncontrado(_req, _res, next) {
  next(new AppError(404, 'Recurso não encontrado.'));
}

// Tratamento centralizado: nunca expõe stack trace nem detalhes internos em produção.
// eslint-disable-next-line no-unused-vars
function tratarErros(err, _req, res, _next) {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ erro: 'JSON inválido.' });
  if (err.type === 'entity.too.large') return res.status(413).json({ erro: 'Requisição grande demais.' });
  if (err.message === 'Origem não permitida pelo CORS') return res.status(403).json({ erro: 'Origem não permitida.' });

  if (err.operacional) {
    return res.status(err.status).json({ erro: err.message, ...(err.detalhes ? { detalhes: err.detalhes } : {}) });
  }

  console.error('Erro interno:', isProduction ? err.message : err);
  return res.status(500).json({ erro: 'Erro interno do servidor.' });
}

module.exports = { naoEncontrado, tratarErros };
