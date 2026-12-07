import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const FOCAVEIS =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

// Diálogo acessível: renderizado via Portal no body (sempre centralizado na tela),
// foco preso, Esc fecha e foco devolvido ao elemento de origem ao fechar.
export default function Modal({ aberto, onFechar, titulo, descricao, children, id = 'modal' }) {
  const caixa = useRef(null);
  const onFecharRef = useRef(onFechar);

  useEffect(() => {
    onFecharRef.current = onFechar;
  }, [onFechar]);

  useEffect(() => {
    if (!aberto) return undefined;

    const anterior = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const destino =
      caixa.current?.querySelector('[data-autofocus]') ||
      caixa.current?.querySelector('input:not([disabled]),textarea:not([disabled]),select:not([disabled])') ||
      caixa.current?.querySelector(FOCAVEIS);
    destino?.focus({ preventScroll: true });

    const aoTeclar = (e) => {
      if (e.key === 'Escape') return onFecharRef.current();
      if (e.key !== 'Tab' || !caixa.current) return undefined;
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
      anterior?.focus?.({ preventScroll: true });
    };
  }, [aberto]);

  if (!aberto) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-mineral/70 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onFecharRef.current();
      }}
    >
      <div
        ref={caixa}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-titulo`}
        aria-describedby={descricao ? `${id}-desc` : undefined}
        className="page-enter max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-line bg-surface p-6 text-ink shadow-lift"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id={`${id}-titulo`} className="text-xl font-semibold">{titulo}</h2>
            {descricao && <p id={`${id}-desc`} className="mt-1 text-sm text-soft">{descricao}</p>}
          </div>
          <button
            type="button"
            onClick={() => onFecharRef.current()}
            aria-label="Fechar janela"
            className="btn-ghost -mr-2 -mt-2 rounded-lg p-2"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}