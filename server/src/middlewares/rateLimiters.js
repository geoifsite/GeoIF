const rateLimit = require('express-rate-limit');

const resposta = (mensagem) => ({ erro: mensagem });

// Limite geral da API
const limiteGeral = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: resposta('Muitas requisições. Tente novamente em alguns minutos.'),
});

// Limite rígido para tentativas de senha: só conta as falhas
const limiteAutorizacao = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: resposta('Muitas tentativas. Aguarde 15 minutos para tentar novamente.'),
});

// Limite para operações de escrita
const limiteEscrita = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: resposta('Muitas operações de escrita. Tente novamente em alguns minutos.'),
});

module.exports = { limiteGeral, limiteAutorizacao, limiteEscrita };
