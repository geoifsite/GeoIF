import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Layers, Search, SlidersHorizontal, FileText, Gem } from 'lucide-react';
import SEO from '../components/SEO';
import TopoLines from '../components/TopoLines';
import CrystalPattern from '../components/CrystalPattern';
import SampleCard from '../components/SampleCard';
import { SampleGridSkeleton } from '../components/Skeleton';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/api';
import { formatarData } from '../utils/format';
import { SITE_URL } from '../utils/constants';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: 'GeoIF', url: SITE_URL, inLanguage: 'pt-BR' },
    { '@type': 'EducationalOrganization', name: 'GeoIF - Projeto de Geociências do IFPR', url: SITE_URL, parentOrganization: { '@type': 'EducationalOrganization', name: 'Instituto Federal do Paraná' } },
  ],
};

const RECURSOS = [
  { icone: Search, titulo: 'Pesquisa por nome', texto: 'Encontre rapidamente qualquer amostra do acervo pelo nome.' },
  { icone: SlidersHorizontal, titulo: 'Filtros e ordenação', texto: 'Filtre por família mineral e organize os resultados como preferir.' },
  { icone: FileText, titulo: 'Ficha completa', texto: 'Cor, brilho, dureza, clivagem, composição e demais propriedades de cada amostra.' },
];

export default function Home() {
  const navigate = useNavigate();
  const [busca, setBusca] = useState('');
  const recentes = useAsync((signal) => api.listarAmostras({ limite: 3, ordenar: 'recentes', ordem: 'desc' }, signal), []);
  const stats = useAsync((signal) => api.estatisticas(signal), []);

  const pesquisar = (e) => {
    e.preventDefault();
    navigate(busca.trim() ? `/acervo?busca=${encodeURIComponent(busca.trim())}` : '/acervo');
  };

  return (
    <>
      <SEO
        descricao="Acervo digital público de rochas e minerais do projeto de Geociências do Instituto Federal do Paraná (IFPR). Pesquise, filtre e conheça cada amostra."
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-mineral text-cristal">
        <TopoLines className="pointer-events-none absolute inset-0 h-full w-full text-arenito opacity-[0.08]" />
        <div className="container-page relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow !text-cobre">Projeto de Geociências · IFPR</p>
            <h1 className="mt-4 text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
              Geo<span className="text-cobre">IF</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-arenito/90 sm:text-xl">
              O acervo digital de geociências do IFPR Campus Assis Chateaubriand: rochas e minerais catalogados, organizados e abertos a todos.
            </p>
            <form onSubmit={pesquisar} role="search" className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <label htmlFor="busca-home" className="sr-only">Pesquisar amostra pelo nome</label>
              <input
                id="busca-home"
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Pesquisar amostra pelo nome…"
                className="input !border-arenito/25 !bg-grafite !text-cristal placeholder:!text-arenito/60"
              />
              <button type="submit" className="btn btn-primary !bg-cobre !text-cristal">
                <Search size={16} aria-hidden="true" /> Pesquisar
              </button>
            </form>
            <Link to="/acervo" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-arenito underline-offset-4 hover:underline">
              Explorar todas as amostras <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="hidden overflow-hidden rounded-2xl border border-arenito/15 lg:block">
            <CrystalPattern seed={1} className="aspect-[4/3] w-full" />
          </div>
        </div>
      </section>

      {/* Apresentação */}
      <section className="section" aria-labelledby="sobre-titulo">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">O projeto</p>
            <h2 id="sobre-titulo" className="mt-3 text-3xl font-semibold sm:text-4xl">Conhecimento geológico ao alcance de todos</h2>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-soft">
            <p>
              O GeoIF é um projeto de geociências do Instituto Federal do Paraná Campus Assis Chateaubriand que reúne um conjunto de amostras de rochas e minerais.
              Este site organiza esse material em um acervo digital público, para que qualquer pessoa possa conhecer, consultar e explorar as informações geológicas disponíveis.
            </p>
            <Link to="/projeto" className="inline-flex items-center gap-2 text-base font-semibold text-accent underline-offset-4 hover:underline">
              Conheça o projeto <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Amostras recentes */}
      <section className="section border-y border-line bg-surface/60" aria-labelledby="recentes-titulo">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Acervo</p>
              <h2 id="recentes-titulo" className="mt-3 text-3xl font-semibold sm:text-4xl">Cadastradas recentemente</h2>
            </div>
            <Link to="/acervo" className="btn btn-secondary">Ver acervo completo <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          {recentes.carregando && <SampleGridSkeleton quantidade={3} />}
          {recentes.erro && <p role="alert" className="text-soft">Não foi possível carregar as amostras agora. <button type="button" onClick={recentes.recarregar} className="font-semibold text-accent underline">Tentar novamente</button></p>}
          {recentes.dados && recentes.dados.dados.length === 0 && <p className="text-soft">Ainda não há amostras cadastradas no acervo.</p>}
          {recentes.dados && recentes.dados.dados.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentes.dados.dados.map((a) => <SampleCard key={a.id} amostra={a} />)}
            </div>
          )}
        </div>
      </section>

      {/* Informações do acervo */}
      <section className="section" aria-labelledby="numeros-titulo">
        <div className="container-page">
          <p className="eyebrow">O acervo em números</p>
          <h2 id="numeros-titulo" className="mt-3 text-3xl font-semibold sm:text-4xl">Informações gerais</h2>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { icone: Gem, rotulo: 'Amostras catalogadas', valor: stats.dados?.total_amostras },
              { icone: Layers, rotulo: 'Famílias minerais', valor: stats.dados?.total_familias },
              { icone: FileText, rotulo: 'Último cadastro', valor: stats.dados?.ultima_atualizacao ? formatarData(stats.dados.ultima_atualizacao) : stats.dados ? '—' : undefined, texto: true },
            ].map(({ icone: Icone, rotulo, valor, texto }) => (
              <div key={rotulo} className="card p-6">
                <Icone size={22} aria-hidden="true" className="text-warm" />
                <dd className={`mt-4 font-display font-semibold ${texto ? 'text-2xl' : 'text-5xl'}`}>{valor ?? '…'}</dd>
                <dt className="mt-1 text-sm text-soft">{rotulo}</dt>
              </div>
            ))}
          </dl>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {RECURSOS.map(({ icone: Icone, titulo, texto }) => (
              <li key={titulo} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-raised text-accent"><Icone size={20} aria-hidden="true" /></span>
                <div>
                  <h3 className="text-lg font-semibold">{titulo}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-soft">{texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Destaques */}
      <section className="section border-t border-line" aria-labelledby="destaques-titulo">
        <div className="container-page">
          <p className="eyebrow">Destaques</p>
          <h2 id="destaques-titulo" className="mt-3 text-3xl font-semibold sm:text-4xl">Principais destaques do projeto</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-xl border border-dashed border-line bg-raised/40 p-6" role="note">
                <div className="h-3 w-1/3 rounded bg-line/70" aria-hidden="true" />
                <div className="mt-4 space-y-2" aria-hidden="true"><div className="h-3 w-full rounded bg-line/70" /><div className="h-3 w-4/5 rounded bg-line/70" /></div>
                <p className="mt-4 text-sm font-medium text-soft">Espaço reservado para um destaque.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
