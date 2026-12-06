// Adicione os conteúdos em cada categoria. Categoria sem itens mostra um espaço reservado.
// Formato de cada item:
// { titulo: '...', data: '2026-05-20', descricao: '...', link: 'https://...', imagem: '/images/resultados/arquivo.webp' }
// (data, descricao, link e imagem são opcionais)
export const CATEGORIAS = [
  { id: 'eventos', titulo: 'Participação em eventos', descricao: 'Congressos, feiras e mostras científicas em que o projeto esteve presente.', itens: [] },
  { id: 'apresentacoes', titulo: 'Apresentações científicas', descricao: 'Trabalhos apresentados em seminários, simpósios e encontros acadêmicos.', itens: [] },
  { id: 'publicacoes', titulo: 'Publicações', descricao: 'Artigos, resumos e demais produções publicadas.', itens: [] },
  { id: 'pesquisas', titulo: 'Resultados de pesquisas', descricao: 'Principais resultados obtidos nas atividades de pesquisa.', itens: [] },
  { id: 'fotografias', titulo: 'Fotografias', descricao: 'Registros visuais das atividades do projeto.', itens: [] },
  { id: 'certificados', titulo: 'Certificados', descricao: 'Certificados e reconhecimentos recebidos.', itens: [] },
  { id: 'noticias', titulo: 'Notícias e acontecimentos', descricao: 'Novidades e acontecimentos relevantes do projeto.', itens: [] },
];
