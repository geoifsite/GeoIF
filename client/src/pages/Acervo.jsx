import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plus, Search, X } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import SampleCard from '../components/SampleCard';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import ProtectedAction from '../components/ProtectedAction';
import { SampleGridSkeleton } from '../components/Skeleton';
import { useAsync } from '../hooks/useAsync';
import { useDebounce } from '../hooks/useDebounce';
import { api } from '../services/api';
import { ORDENACOES, SITE_URL } from '../utils/constants';

const LIMITE = 12;

export default function Acervo() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const buscaUrl = params.get('busca') || '';
  const familia = params.get('familia') || '';
  const ordenacao = params.get('ordenar') || 'recentes';
  const pagina = Math.max(1, parseInt(params.get('pagina'), 10) || 1);

  // A caixa de busca tem estado local; a URL só muda após uma pausa na digitação
  const [texto, setTexto] = useState(buscaUrl);
  const textoDebounced = useDebounce(texto, 400);
  useEffect(() => setTexto(buscaUrl), [buscaUrl]);

  const atualizar = (mudancas) => {
    const novo = new URLSearchParams(params);
    Object.entries(mudancas).forEach(([k, v]) => (v ? novo.set(k, v) : novo.delete(k)));
    setParams(novo);
  };

  useEffect(() => {
    if (textoDebounced.trim() !== buscaUrl) atualizar({ busca: textoDebounced.trim(), pagina: '' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [textoDebounced]);

  const ord = ORDENACOES.find((o) => o.valor === ordenacao) || ORDENACOES[0];
  const familias = useAsync((signal) => api.listarFamilias(signal), []);
  const lista = useAsync(
    (signal) => api.listarAmostras({ busca: buscaUrl, familia, ordenar: ord.ordenar, ordem: ord.ordem, pagina, limite: LIMITE }, signal),
    [buscaUrl, familia, ord.valor, pagina],
  );

  const filtrando = Boolean(buscaUrl || familia);
  const total = lista.dados?.total;
  const limpar = () => {
    setTexto('');
    setParams(new URLSearchParams());
  };

  return (
    <>
      <SEO
        titulo="Acervo de Amostras"
        descricao="Pesquise e explore o acervo digital de rochas e minerais do projeto GeoIF, do Instituto Federal do Paraná."
        jsonLd={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Acervo de Amostras GeoIF', url: `${SITE_URL}/acervo`, inLanguage: 'pt-BR' }}
      />
      <PageHeader eyebrow="Acervo digital" titulo="Acervo de amostras" descricao="Rochas e minerais do projeto de Geociências do IFPR.">
        <ProtectedAction onAuthorized={() => navigate('/acervo/nova')} className="btn btn-primary !bg-cobre !text-cristal">
          <Plus size={16} aria-hidden="true" /> Nova amostra
        </ProtectedAction>
      </PageHeader>

      <div className="container-page py-10">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="card grid gap-4 p-4 sm:p-5 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <label htmlFor="busca" className="label">Pesquisar por nome</label>
            <div className="relative">
              <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-soft" />
              <input id="busca" type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Ex.: quartzo" className="input pl-10" />
            </div>
          </div>
          <div>
            <label htmlFor="familia" className="label">Família mineral</label>
            <select id="familia" value={familia} onChange={(e) => atualizar({ familia: e.target.value, pagina: '' })} className="input">
              <option value="">Todas as famílias</option>
              {(familias.dados || []).map((f) => <option key={f.familia} value={f.familia}>{f.familia} ({f.quantidade})</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="ordenar" className="label">Ordenar por</label>
            <select id="ordenar" value={ord.valor} onChange={(e) => atualizar({ ordenar: e.target.value === 'recentes' ? '' : e.target.value, pagina: '' })} className="input">
              {ORDENACOES.map((o) => <option key={o.valor} value={o.valor}>{o.rotulo}</option>)}
            </select>
          </div>
        </form>

        <div className="mb-6 mt-6 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-soft">
            {total !== undefined && (
              <>
                <strong className="text-ink">{total}</strong> {total === 1 ? 'amostra encontrada' : 'amostras encontradas'}
              </>
            )}
          </p>
          {filtrando && (
            <button type="button" onClick={limpar} className="btn btn-ghost !min-h-[40px] !py-1.5"><X size={16} aria-hidden="true" /> Limpar filtros</button>
          )}
        </div>

        {lista.carregando && <SampleGridSkeleton quantidade={6} />}
        {lista.erro && !lista.carregando && <ErrorState mensagem={lista.erro.message} onTentarNovamente={lista.recarregar} />}

        {lista.dados && !lista.carregando && total === 0 && (
          filtrando ? (
            <EmptyState titulo="Nenhuma amostra encontrada" texto="Nenhuma amostra corresponde à pesquisa ou ao filtro escolhido.">
              <button type="button" onClick={limpar} className="btn btn-secondary">Limpar filtros</button>
            </EmptyState>
          ) : (
            <EmptyState titulo="O acervo ainda está vazio" texto="Nenhuma amostra foi cadastrada até o momento. Assim que forem cadastradas, elas aparecerão aqui.">
              <ProtectedAction onAuthorized={() => navigate('/acervo/nova')} className="btn btn-primary"><Plus size={16} aria-hidden="true" /> Cadastrar primeira amostra</ProtectedAction>
            </EmptyState>
          )
        )}

        {lista.dados && !lista.carregando && total > 0 && (
          <>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {lista.dados.dados.map((a) => <li key={a.id}><SampleCard amostra={a} /></li>)}
            </ul>
            <Pagination
              pagina={lista.dados.pagina}
              totalPaginas={lista.dados.totalPaginas}
              onMudar={(p) => {
                atualizar({ pagina: p > 1 ? String(p) : '' });
                window.scrollTo({ top: 0 });
              }}
            />
          </>
        )}
      </div>
    </>
  );
}
