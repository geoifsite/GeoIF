import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Pencil } from 'lucide-react';
import SEO from '../components/SEO';
import SampleImage from '../components/SampleImage';
import ErrorState from '../components/ErrorState';
import ProtectedAction from '../components/ProtectedAction';
import { useAsync } from '../hooks/useAsync';
import { api } from '../services/api';
import { formatarData, formatarDureza, valorOuTraco } from '../utils/format';
import { SITE_URL } from '../utils/constants';

function Propriedade({ rotulo, valor }) {
  return (
    <div className="border-b border-line py-3 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="font-mono text-xs uppercase tracking-wider text-soft">{rotulo}</dt>
      <dd className="mt-1 font-medium sm:mt-0">{valor}</dd>
    </div>
  );
}

export default function AmostraDetalhes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { dados: a, carregando, erro, recarregar } = useAsync((signal) => api.buscarAmostra(id, signal), [id]);

  const voltar = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/acervo'));

  if (carregando) {
    return <div className="container-page py-14" role="status" aria-label="Carregando amostra"><div className="skeleton h-72 w-full" /></div>;
  }
  if (erro) {
    return (
      <div className="container-page py-14">
        <SEO titulo="Amostra" descricao="Detalhes da amostra." noindex />
        <h1 className="sr-only">Amostra não disponível</h1>
        <ErrorState mensagem={erro.status === 404 ? 'Esta amostra não existe ou foi removida.' : erro.message} onTentarNovamente={erro.status === 404 ? undefined : recarregar} />
        <div className="mt-6 text-center"><Link to="/acervo" className="btn btn-secondary">Voltar ao acervo</Link></div>
      </div>
    );
  }

  const resumo = [a.familia, a.nome_popular && `também conhecida como ${a.nome_popular}`].filter(Boolean).join(', ');
  const descricaoSeo = `Ficha da amostra ${a.nome_amostra}${resumo ? ` (${resumo})` : ''} no acervo digital GeoIF do IFPR.`;

  return (
    <>
      <SEO
        titulo={`${a.nome_amostra} | Acervo`}
        descricao={descricaoSeo.slice(0, 300)}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Acervo', item: `${SITE_URL}/acervo` },
            { '@type': 'ListItem', position: 3, name: a.nome_amostra, item: `${SITE_URL}/acervo/${a.id}` },
          ],
        }}
      />
      <div className="container-page py-10">
        {location.state?.mensagem && (
          <div role="status" className="mb-6 flex items-center gap-3 rounded-lg border border-accent/40 bg-accent/10 p-4 text-sm font-medium">
            <CheckCircle2 size={20} aria-hidden="true" className="text-accent" /> {location.state.mensagem}
          </div>
        )}
        <nav aria-label="Navegação estrutural" className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={voltar} className="btn btn-ghost !px-3"><ArrowLeft size={16} aria-hidden="true" /> Voltar</button>
          <ProtectedAction onAuthorized={() => navigate(`/acervo/${a.id}/editar`)} className="btn btn-secondary">
            <Pencil size={16} aria-hidden="true" /> Editar amostra
          </ProtectedAction>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="card h-fit overflow-hidden lg:sticky lg:top-24">
            <SampleImage id={a.id} nome={a.nome_amostra} className="aspect-[4/3] w-full" />
          </div>

          <article>
            <p className="eyebrow">{valorOuTraco(a.familia)}</p>
            <h1 className="mt-2 text-4xl font-semibold leading-tight sm:text-5xl">{a.nome_amostra}</h1>
            {a.nome_popular && <p className="mt-2 text-lg text-soft">Nome popular: {a.nome_popular}</p>}

            <h2 className="mt-10 text-2xl font-semibold">Características físicas</h2>
            <dl className="mt-3 border-t border-line">
              <Propriedade rotulo="Cor" valor={valorOuTraco(a.cor)} />
              <Propriedade rotulo="Brilho" valor={valorOuTraco(a.brilho)} />
              <Propriedade rotulo="Transparência" valor={valorOuTraco(a.transparencia)} />
              <Propriedade rotulo="Hábito cristalino" valor={valorOuTraco(a.habito_cristalino)} />
              <Propriedade rotulo="Textura" valor={valorOuTraco(a.textura)} />
              <Propriedade rotulo="Clivagem" valor={valorOuTraco(a.clivagem)} />
            </dl>

            <h2 className="mt-10 text-2xl font-semibold">Propriedades</h2>
            <dl className="mt-3 border-t border-line">
              <Propriedade rotulo="Dureza (Mohs)" valor={formatarDureza(a.dureza)} />
              <Propriedade rotulo="Magnetismo" valor={valorOuTraco(a.magnetismo)} />
              <Propriedade rotulo="Fluorescência" valor={valorOuTraco(a.fluorecencia)} />
            </dl>

            {a.composicao && (
              <>
                <h2 className="mt-10 text-2xl font-semibold">Composição</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-soft">{a.composicao}</p>
              </>
            )}
            {a.descricao && (
              <>
                <h2 className="mt-10 text-2xl font-semibold">Descrição</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-soft">{a.descricao}</p>
              </>
            )}
            <p className="mt-10 text-sm text-soft">Cadastrada em {formatarData(a.criado_em)}.</p>
          </article>
        </div>
      </div>
    </>
  );
}
