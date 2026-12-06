// Comparação segura da senha de cadastro (tempo constante).
const crypto = require('crypto');
const { senhaCadastro } = require('../config/env');

const sha256 = (v) => crypto.createHash('sha256').update(String(v)).digest();

// Ambos passam por SHA-256: buffers sempre de 32 bytes, sem vazar o tamanho da senha.
function senhaConfere(informada) {
  if (typeof informada !== 'string' || informada.length === 0 || informada.length > 200) return false;
  return crypto.timingSafeEqual(sha256(informada), sha256(senhaCadastro));
}

module.exports = { senhaConfere };
