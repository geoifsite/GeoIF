// Camada única de comunicação com a API. Nenhum segredo vive aqui.
const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001/api').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(status, mensagem, detalhes) {
    super(mensagem);
    this.status = status;
    this.detalhes = detalhes;
  }
}

async function requisitar(caminho, { metodo = 'GET', corpo, token, signal } = {}) {
  const headers = { Accept: 'application/json' };
  if (corpo !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let resposta;
  try {
    resposta = await fetch(`${BASE_URL}${caminho}`, {
      method: metodo,
      headers,
      body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
      signal,
    });
  } catch (e) {
    if (e.name === 'AbortError') throw e;
    throw new ApiError(0, 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.');
  }

  let dados = null;
  try {
    dados = await resposta.json();
  } catch {
    /* resposta sem corpo JSON */
  }
  if (!resposta.ok) {
    throw new ApiError(resposta.status, (dados && dados.erro) || 'Ocorreu um erro inesperado.', dados && dados.detalhes);
  }
  return dados;
}

const query = (params) => {
  const q = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') q.set(k, v);
  });
  const s = q.toString();
  return s ? `?${s}` : '';
};

export const api = {
  listarAmostras: (params, signal) => requisitar(`/amostras${query(params)}`, { signal }),
  buscarAmostra: (id, signal) => requisitar(`/amostras/${id}`, { signal }),
  listarFamilias: (signal) => requisitar('/amostras/familias', { signal }),
  estatisticas: (signal) => requisitar('/amostras/estatisticas', { signal }),
  autorizar: (senha) => requisitar('/auth/autorizar', { metodo: 'POST', corpo: { senha } }),
  criarAmostra: (dados, token) => requisitar('/amostras', { metodo: 'POST', corpo: dados, token }),
  atualizarAmostra: (id, dados, token) => requisitar(`/amostras/${id}`, { metodo: 'PUT', corpo: dados, token }),
};
