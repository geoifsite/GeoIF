export const formatarDureza = (d) => (d === null || d === undefined || d === '' ? '—' : Number(d).toFixed(1).replace('.', ','));

export const valorOuTraco = (v) => (v === null || v === undefined || v === '' ? '—' : v);

export function formatarData(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
}
