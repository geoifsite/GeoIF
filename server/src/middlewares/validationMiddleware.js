const AppError = require('./AppError');
const { validarAmostra } = require('../validators/amostraValidator');

function validarCorpoAmostra(req, _res, next) {
  const { dados, erros, valido } = validarAmostra(req.body);
  if (!valido) return next(new AppError(400, 'Dados inválidos.', erros));
  req.dadosAmostra = dados;
  return next();
}

function validarId(req, _res, next) {
  if (!/^\d{1,9}$/.test(req.params.id)) return next(new AppError(400, 'Identificador inválido.'));
  req.params.id = Number(req.params.id);
  return next();
}

module.exports = { validarCorpoAmostra, validarId };
