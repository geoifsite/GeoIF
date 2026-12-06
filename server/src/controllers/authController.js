const { senhaConfere } = require('../services/senhaService');
const { emitir } = require('../services/tokenService');
const AppError = require('../middlewares/AppError');

// Valida a senha no servidor e devolve apenas um token temporário (nunca a senha).
async function autorizar(req, res) {
  if (!senhaConfere(req.body && req.body.senha)) throw new AppError(401, 'Não autorizado.');
  const { token, expiraEm } = emitir({ ip: req.ip, userAgent: req.get('user-agent') });
  res.set('Cache-Control', 'no-store');
  res.json({ token, expiraEm });
}

module.exports = { autorizar };
