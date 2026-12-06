import { Link } from 'react-router-dom';
import Logo from './Logo';
import TopoLines from './TopoLines';
import { NAV_LINKS } from '../utils/constants';

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden bg-mineral text-arenito">
      <TopoLines className="pointer-events-none absolute inset-0 h-full w-full text-arenito opacity-[0.06]" />
      <div className="container-page relative grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo claro />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-arenito/80">
            Acervo digital de rochas e minerais do projeto de Geociências do Instituto Federal do Paraná.
          </p>
        </div>
        <nav aria-label="Rodapé: páginas">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-cobre">Páginas</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-arenito/85 underline-offset-4 hover:text-cristal hover:underline">{l.rotulo}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-cobre">Instituição</h2>
          <p className="mt-4 text-sm leading-relaxed text-arenito/85">
            Projeto de Geociências
            <br />
            Instituto Federal do Paraná (IFPR)
          </p>
          <a
            href="https://ifpr.edu.br"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-cristal"
          >
            ifpr.edu.br<span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </div>
      <div className="relative border-t border-arenito/15">
        <p className="container-page py-5 text-xs text-arenito/65">
          © {new Date().getFullYear()} GeoIF · IFPR. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
