import { ChevronLeft, ChevronRight } from 'lucide-react';

function janela(atual, total) {
  const paginas = new Set([1, total, atual, atual - 1, atual + 1]);
  const lista = [...paginas].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const saida = [];
  lista.forEach((p, i) => {
    if (i > 0 && p - lista[i - 1] > 1) saida.push('…');
    saida.push(p);
  });
  return saida;
}

export default function Pagination({ pagina, totalPaginas, onMudar }) {
  if (totalPaginas <= 1) return null;
  const base = 'inline-flex h-11 min-w-[44px] items-center justify-center rounded-lg border px-3 text-sm font-medium transition';
  return (
    <nav aria-label="Paginação do acervo" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <button type="button" disabled={pagina <= 1} onClick={() => onMudar(pagina - 1)} aria-label="Página anterior" className={`${base} border-line bg-surface hover:border-accent disabled:opacity-40`}>
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      {janela(pagina, totalPaginas).map((p, i) =>
        p === '…' ? (
          <span key={`e${i}`} aria-hidden="true" className="px-1 text-soft">…</span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onMudar(p)}
            aria-label={`Página ${p}`}
            aria-current={p === pagina ? 'page' : undefined}
            className={`${base} ${p === pagina ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-surface hover:border-accent'}`}
          >
            {p}
          </button>
        ),
      )}
      <button type="button" disabled={pagina >= totalPaginas} onClick={() => onMudar(pagina + 1)} aria-label="Próxima página" className={`${base} border-line bg-surface hover:border-accent disabled:opacity-40`}>
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </nav>
  );
}
