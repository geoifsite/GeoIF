// Tokens temporários de autorização, assinados com HMAC-SHA256 (somente módulo crypto).
// Formato: base64url(payload).base64url(assinatura)
// O token fica vinculado ao IP e ao User-Agent de quem autenticou e expira rapidamente.
const crypto = require('crypto');
const { tokenSecret, tokenTtlMs } = require('../config/env');

const b64 = (buf) => Buffer.from(buf).toString('base64url');
const hash = (valor) => crypto.createHash('sha256').update(String(valor || '')).digest('hex').slice(0, 32);
const assinar = (dados) => crypto.createHmac('sha256', tokenSecret).update(dados).digest();

function emitir({ ip, userAgent }) {
  const payload = {
    exp: Date.now() + tokenTtlMs,
    jti: crypto.randomBytes(12).toString('hex'),
    ip: hash(ip),
    ua: hash(userAgent),
  };
  const corpo = b64(JSON.stringify(payload));
  return { token: `${corpo}.${b64(assinar(corpo))}`, expiraEm: payload.exp };
}

function verificar(token, { ip, userAgent }) {
  if (typeof token !== 'string' || token.length > 600) return false;
  const partes = token.split('.');
  if (partes.length !== 2) return false;
  const [corpo, assinatura] = partes;

  const esperado = assinar(corpo);
  let recebido;
  try {
    recebido = Buffer.from(assinatura, 'base64url');
  } catch {
    return false;
  }
  if (recebido.length !== esperado.length || !crypto.timingSafeEqual(recebido, esperado)) return false;

  let payload;
  try {
    payload = JSON.parse(Buffer.from(corpo, 'base64url').toString('utf8'));
  } catch {
    return false;
  }
  if (!payload || typeof payload.exp !== 'number' || Date.now() > payload.exp) return false;
  return payload.ip === hash(ip) && payload.ua === hash(userAgent);
}

module.exports = { emitir, verificar };
