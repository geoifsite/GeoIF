import { UserRound } from 'lucide-react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { MEMBROS } from '../data/membros';

function CartaoMembro({ membro }) {
  return (
    <article className="card overflow-hidden">
      <div className="flex aspect-[4/3] items-center justify-center border-b border-line bg-raised text-soft">
        {membro?.foto ? (
          <img src={membro.foto} alt={`Fotografia de ${membro.nome}`} width="400" height="300" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        ) : (
          <UserRound size={48} aria-hidden="true" />
        )}
      </div>
      <div className="p-5">
        {membro ? (
          <>
            <h2 className="text-xl font-semibold">{membro.nome}</h2>
            <p className="mt-1 text-sm font-medium text-warm">{membro.funcao}</p>
            {membro.apresentacao && <p className="mt-3 text-sm leading-relaxed text-soft">{membro.apresentacao}</p>}
            {membro.formacao && <p className="mt-3 border-t border-line pt-3 text-sm text-soft">{membro.formacao}</p>}
          </>
        ) : (
          <div role="note">
            <div className="h-5 w-2/3 rounded bg-line/70" aria-hidden="true" />
            <div className="mt-2 h-3 w-1/3 rounded bg-line/70" aria-hidden="true" />
            <div className="mt-4 space-y-2" aria-hidden="true"><div className="h-3 w-full rounded bg-line/70" /><div className="h-3 w-5/6 rounded bg-line/70" /></div>
            <p className="mt-4 text-sm font-medium text-soft">Integrante a ser apresentado.</p>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Membros() {
  const vazio = MEMBROS.length === 0;
  return (
    <>
      <SEO titulo="Membros" descricao="Conheça os integrantes do projeto GeoIF, de Geociências do Instituto Federal do Paraná." />
      <PageHeader eyebrow="Equipe" titulo="Membros do projeto" descricao="As pessoas que constroem o GeoIF." />
      <div className="container-page py-14">
        {vazio && <p className="mb-8 text-soft">A apresentação da equipe estará disponível em breve.</p>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {vazio ? [0, 1, 2].map((i) => <CartaoMembro key={i} />) : MEMBROS.map((m) => <CartaoMembro key={m.nome} membro={m} />)}
        </div>
      </div>
    </>
  );
}
