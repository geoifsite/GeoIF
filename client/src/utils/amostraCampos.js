// Definição única dos campos da amostra: usada pelo formulário, pela validação no cliente
// e pela página de detalhes. Os nomes seguem exatamente as colunas do banco.

export const OPCOES_SIM_NAO = ['Sim', 'Não'];
export const DUREZA_MIN = 1;
export const DUREZA_MAX = 10;

export const SUGESTOES = {
  brilho: ['Vítreo', 'Metálico', 'Submetálico', 'Resinoso', 'Perláceo', 'Sedoso', 'Adamantino', 'Opaco/Terroso'],
  transparencia: ['Transparente', 'Translúcido', 'Opaco'],
  clivagem: ['Perfeita', 'Boa', 'Distinta', 'Imperfeita', 'Ausente'],
};

export const VALORES_INICIAIS = {
  nome_amostra: '',
  familia: '',
  nome_popular: '',
  cor: '',
  brilho: '',
  transparencia: '',
  habito_cristalino: '',
  textura: '',
  clivagem: '',
  dureza: '',
  magnetismo: '',
  fluorecencia: '',
  composicao: '',
  descricao: '',
};

export const LIMITES = {
  nome_amostra: 150,
  familia: 100,
  nome_popular: 150,
  cor: 50,
  brilho: 100,
  transparencia: 100,
  habito_cristalino: 150,
  textura: 100,
  clivagem: 100,
  composicao: 5000,
  descricao: 10000,
};

export const ROTULOS = {
  nome_amostra: 'Nome da amostra',
  familia: 'Família',
  nome_popular: 'Nome popular',
  cor: 'Cor',
  brilho: 'Brilho',
  transparencia: 'Transparência',
  habito_cristalino: 'Hábito cristalino',
  textura: 'Textura',
  clivagem: 'Clivagem',
  dureza: 'Dureza (Mohs)',
  magnetismo: 'Magnetismo',
  fluorecencia: 'Fluorescência',
  composicao: 'Composição',
  descricao: 'Descrição',
};

export const OBRIGATORIOS = ['nome_amostra', 'familia'];

/** Converte a amostra vinda da API em valores de formulário (strings, sem null). */
export function amostraParaFormulario(amostra) {
  const valores = { ...VALORES_INICIAIS };
  Object.keys(valores).forEach((campo) => {
    const valor = amostra?.[campo];
    valores[campo] = valor === null || valor === undefined ? '' : String(valor);
  });
  return valores;
}

/** Validação no cliente (espelha o servidor, que continua sendo a validação oficial). */
export function validarFormulario(valores) {
  const erros = {};

  OBRIGATORIOS.forEach((campo) => {
    if (!valores[campo].trim()) erros[campo] = `${ROTULOS[campo]} é obrigatório.`;
  });

  Object.entries(LIMITES).forEach(([campo, maximo]) => {
    if (valores[campo].trim().length > maximo) {
      erros[campo] = `${ROTULOS[campo]} deve ter no máximo ${maximo} caracteres.`;
    }
  });

  const dureza = valores.dureza.trim().replace(',', '.');
  if (dureza) {
    const numero = Number(dureza);
    if (!Number.isFinite(numero)) {
      erros.dureza = 'Dureza deve ser um número.';
    } else if (numero < DUREZA_MIN || numero > DUREZA_MAX) {
      erros.dureza = `Dureza deve estar entre ${DUREZA_MIN} e ${DUREZA_MAX} (escala de Mohs).`;
    } else if (Math.round(numero * 10) / 10 !== numero) {
      erros.dureza = 'Dureza deve ter no máximo uma casa decimal.';
    }
  }

  ['magnetismo', 'fluorecencia'].forEach((campo) => {
    if (valores[campo] && !OPCOES_SIM_NAO.includes(valores[campo])) {
      erros[campo] = `${ROTULOS[campo]} deve ser "Sim" ou "Não".`;
    }
  });

  return erros;
}

/** Prepara o corpo enviado à API (strings vazias viram null; dureza vira número). */
export function formularioParaEnvio(valores) {
  const corpo = {};
  Object.entries(valores).forEach(([campo, valor]) => {
    const texto = valor.trim();
    corpo[campo] = texto === '' ? null : texto;
  });
  corpo.dureza = corpo.dureza === null ? null : Number(corpo.dureza.replace(',', '.'));
  return corpo;
}
