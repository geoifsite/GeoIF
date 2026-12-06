export const SITE_NAME = 'GeoIF';
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/$/, '');

export const NAV_LINKS = [
  { to: '/', rotulo: 'Início', fim: true },
  { to: '/projeto', rotulo: 'O Projeto' },
  { to: '/acervo', rotulo: 'Acervo' },
  { to: '/membros', rotulo: 'Membros' },
  { to: '/resultados-e-eventos', rotulo: 'Resultados e Eventos' },
];

export const ORDENACOES = [
  { valor: 'recentes', rotulo: 'Mais recentes', ordenar: 'recentes', ordem: 'desc' },
  { valor: 'nome-asc', rotulo: 'Nome (A–Z)', ordenar: 'nome', ordem: 'asc' },
  { valor: 'nome-desc', rotulo: 'Nome (Z–A)', ordenar: 'nome', ordem: 'desc' },
  { valor: 'familia-asc', rotulo: 'Família (A–Z)', ordenar: 'familia', ordem: 'asc' },
  { valor: 'dureza-asc', rotulo: 'Dureza (menor)', ordenar: 'dureza', ordem: 'asc' },
  { valor: 'dureza-desc', rotulo: 'Dureza (maior)', ordenar: 'dureza', ordem: 'desc' },
];

export const OPCOES_SIM_NAO = ['Sim', 'Não'];
