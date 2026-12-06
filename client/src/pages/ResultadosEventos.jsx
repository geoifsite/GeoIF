import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { CATEGORIAS } from '../data/resultados';
import { formatarData } from '../utils/format';

function Item({ item }) {
  return (
    <article className="card overflow-hidden">
      {item.imagem && <img src={item.imagem} alt={item.titulo} width="400" height="300" loading="lazy" decoding="async" className="aspect-[4/3] w-full border-b border-line object-cover" />}
      <div className="p-5">
        {item.data && <p className="font-mono text-xs uppercase tracking-wider text-warm">{formatarData(item.data)}</p>}
        <h3 className="mt-1 text-lg font-semibold">{item.titulo}</h3>
        {item.descricao && <p className="mt-2 text-sm leading-relaxed text-soft">{item.descricao}</p>}
        {item.link && (
          <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4">
            Saiba mais<span className="sr-only"> sobre {item.titulo} (abre em nova aba)</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function ResultadosEventos() {
  return (
    <>
      <SEO titulo="Resultados e Eventos" descricao="Participação em eventos, apresentações científicas, publicações, resultados de pesquisa e notícias do projeto GeoIF." />
      <PageHeader eyebrow="Atividades" titulo="Resultados e eventos" descricao="Registro das atividades e conquistas do projeto." />
      <div className="container-page space-y-14 py-14">
        {CATEGORIAS.map((c) => (
          <section key={c.id} aria-labelledby={`${c.id}-titulo`}>
            <h2 id={`${c.id}-titulo`} className="text-2xl font-semibold sm:text-3xl">{c.titulo}</h2>
            <p className="mt-1 text-soft">{c.descricao}</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {c.itens.length > 0 ? (
                c.itens.map((i) => <Item key={i.titulo} item={i} />)
              ) : (
                <div role="note" className="rounded-xl border border-dashed border-line bg-raised/40 p-6 sm:col-span-2 lg:col-span-3">
                  <p className="text-sm font-medium text-soft">Conteúdo em preparação.</p>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
