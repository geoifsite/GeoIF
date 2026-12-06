import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const FOCAVEIS = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

// Diálogo acessível: foco preso, Esc fecha, foco devolvido ao elemento de origem.
export default function Modal({ aberto, onFechar, titulo, descricao, children, id = 'modal' }) {
  const caixa = useRef(null);

  useEffect(() => {
    if (!aberto) return undefined;
    const anterior = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    caixa.current?.querySelector(FOCAVEIS)?.focus();

    const aoTeclar = (e) => {
      if (e.key === 'Escape') return onFechar();
      if (e.key !== 'Tab') return undefined;
      const itens = [...caixa.current.querySelectorAll(FOCAVEIS)];
      if (!itens.length) return undefined;
      const primeiro = itens[0];
      const ultimo = itens[itens.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
      return undefined;
    };
    document.addEventListener('keydown', aoTeclar);
    return () => {
      document.removeEventListener('keydown', aoTeclar);
      document.body.style.overflow = overflow;
      anterior?.focus?.();
    };
  }, [aberto, onFechar]);

  if (!aberto) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-mineral/70 p-0 sm:items-center sm:p-4" onMouseDown={onFechar}>
      <div
        ref={caixa}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-titulo`}
        aria-describedby={descricao ? `${id}-desc` : undefined}
        onMouseDown={(e) => e.stopPropagation()}
        className="page-enter w-full max-w-md rounded-t-2xl border border-line bg-surface p-6 shadow-lift sm:rounded-2xl"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id={`${id}-titulo`} className="text-xl font-semibold">{titulo}</h2>
            {descricao && <p id={`${id}-desc`} className="mt-1 text-sm text-soft">{descricao}</p>}
          </div>
          <button type="button" onClick={onFechar} aria-label="Fechar janela" className="btn-ghost -mr-2 -mt-2 rounded-lg p-2">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
