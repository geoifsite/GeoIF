const AppError = require('./AppError');
const { verificar } = require('../services/tokenService');

// Exige "Authorization: Bearer <token>" válido, não expirado e do mesmo cliente.
function exigirAutorizacao(req, _res, next) {
  const cabecalho = req.get('authorization') || '';
  const [tipo, token] = cabecalho.split(' ');
  const valido = tipo === 'Bearer' && verificar(token, { ip: req.ip, userAgent: req.get('user-agent') });
  if (!valido) return next(new AppError(401, 'Não autorizado.'));
  return next();
}

module.exports = { exigirAutorizacao };
