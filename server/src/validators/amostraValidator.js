// Validação e sanitização dos dados de amostra (sem dependências externas).
const CAMPOS_TEXTO = {
  nome_amostra: { max: 150, obrigatorio: true, rotulo: 'Nome da amostra' },
  familia: { max: 100, rotulo: 'Família' },
  nome_popular: { max: 150, rotulo: 'Nome popular' },
  cor: { max: 50, rotulo: 'Cor' },
  brilho: { max: 100, rotulo: 'Brilho' },
  transparencia: { max: 100, rotulo: 'Transparência' },
  habito_cristalino: { max: 150, rotulo: 'Hábito cristalino' },
  textura: { max: 100, rotulo: 'Textura' },
  clivagem: { max: 100, rotulo: 'Clivagem' },
  composicao: { max: 5000, rotulo: 'Composição' },
  descricao: { max: 10000, rotulo: 'Descrição' },
};
const OPCOES_SIM_NAO = ['Sim', 'Não'];

// Remove caracteres de controle e espaços nas pontas
const limpar = (v) => String(v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

function validarAmostra(corpo) {
  const erros = {};
  const dados = {};
  const entrada = corpo && typeof corpo === 'object' && !Array.isArray(corpo) ? corpo : {};

  for (const [campo, regra] of Object.entries(CAMPOS_TEXTO)) {
    const bruto = entrada[campo];
    if (bruto !== undefined && bruto !== null && typeof bruto !== 'string') {
      erros[campo] = `${regra.rotulo} deve ser um texto.`;
      continue;
    }
    const valor = bruto == null ? '' : limpar(bruto);
    if (!valor) {
      if (regra.obrigatorio) erros[campo] = `${regra.rotulo} é obrigatório.`;
      dados[campo] = null;
    } else if (valor.length > regra.max) {
      erros[campo] = `${regra.rotulo} deve ter no máximo ${regra.max} caracteres.`;
    } else {
      dados[campo] = valor;
    }
  }

  // Dureza (escala de Mohs): 0 a 10, uma casa decimal
  const d = entrada.dureza;
  if (d === undefined || d === null || d === '') {
    dados.dureza = null;
  } else {
    const n = typeof d === 'number' ? d : Number(String(d).replace(',', '.'));
    if (!Number.isFinite(n) || n < 0 || n > 10) {
      erros.dureza = 'Dureza deve ser um número entre 0 e 10 (escala de Mohs).';
    } else {
      dados.dureza = Math.round(n * 10) / 10;
    }
  }

  for (const campo of ['magnetismo', 'fluorecencia']) {
    const v = entrada[campo];
    if (v === undefined || v === null || v === '') dados[campo] = null;
    else if (!OPCOES_SIM_NAO.includes(v)) erros[campo] = 'Escolha "Sim" ou "Não".';
    else dados[campo] = v;
  }

  return { dados, erros, valido: Object.keys(erros).length === 0 };
}

module.exports = { validarAmostra };
