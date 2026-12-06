import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SampleImage from './SampleImage';
import { formatarDureza, valorOuTraco } from '../utils/format';

export default function SampleCard({ amostra }) {
  const { id, nome_amostra: nome, familia, nome_popular: popular, cor, dureza } = amostra;
  return (
    <article className="card card-hover group overflow-hidden">
      <Link to={`/acervo/${id}`} className="block rounded-xl focus-visible:outline-offset-[-2px]">
        <div className="aspect-[4/3] overflow-hidden border-b border-line">
          <SampleImage id={id} nome={nome} className="h-full w-full transition duration-500 group-hover:scale-105" />
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold leading-snug">{nome}</h3>
            <ArrowUpRight size={18} aria-hidden="true" className="mt-1 shrink-0 text-soft transition group-hover:text-accent" />
          </div>
          {familia && <span className="chip mt-2">{familia}</span>}
          <p className="mt-2 text-sm text-soft">{popular ? `Nome popular: ${popular}` : 'Sem nome popular cadastrado'}</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 text-sm">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-soft">Cor</dt>
              <dd className="mt-0.5 font-medium">{valorOuTraco(cor)}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-soft">Dureza (Mohs)</dt>
              <dd className="mt-0.5 font-medium">{formatarDureza(dureza)}</dd>
            </div>
          </dl>
        </div>
      </Link>
    </article>
  );
}
