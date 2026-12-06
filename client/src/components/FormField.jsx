// Campo de formulário acessível: label associado, indicação de obrigatório e mensagem de erro ligada por aria.
export default function FormField({ id, rotulo, obrigatorio, erro, ajuda, children }) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {rotulo}
        {obrigatorio && <span className="ml-1 text-warm" aria-hidden="true">*</span>}
        {obrigatorio && <span className="sr-only"> (obrigatório)</span>}
      </label>
      {children}
      {ajuda && !erro && <p id={`${id}-ajuda`} className="mt-1.5 text-xs text-soft">{ajuda}</p>}
      {erro && <p id={`${id}-erro`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">{erro}</p>}
    </div>
  );
}
