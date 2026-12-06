export function formatarData(valor) {
  if (!valor) return '—';
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return '—';
  return data.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
}

export function formatarDureza(valor) {
  if (valor === null || valor === undefined || valor === '') return '—';
  return Number(valor).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 1 });
}

export const textoOuTraco = (valor) => (valor === null || valor === undefined || valor === '' ? '—' : valor);

export const formatarQuantidade = (n) => Number(n || 0).toLocaleString('pt-BR');

/** Gera um número estável a partir de um id, usado para variar a arte padrão das amostras. */
export const sementeDoId = (id) => {
  const n = Number(id) || 1;
  return ((n * 2654435761) >>> 0) % 100000;
};
