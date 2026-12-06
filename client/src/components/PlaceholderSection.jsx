import { ImageIcon } from 'lucide-react';

// Espaço reservado e propositalmente vazio para conteúdo editorial futuro.
// Substitua o conteúdo interno por texto/imagens quando estiverem disponíveis.
export default function PlaceholderSection({ id, titulo, descricao, variante = 'texto' }) {
  return (
    <section aria-labelledby={`${id}-titulo`} className="card p-6 sm:p-8">
      <h2 id={`${id}-titulo`} className="text-2xl font-semibold">{titulo}</h2>
      <p className="mt-1 text-sm text-soft">{descricao}</p>
      <div className="mt-6 rounded-lg border border-dashed border-line bg-raised/50 p-5" role="note">
        {variante === 'galeria' ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex aspect-[4/3] items-center justify-center rounded-md border border-line bg-surface text-soft">
                <ImageIcon size={26} aria-hidden="true" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2.5" aria-hidden="true">
            <div className="h-3 w-full rounded bg-line/70" />
            <div className="h-3 w-11/12 rounded bg-line/70" />
            <div className="h-3 w-4/5 rounded bg-line/70" />
          </div>
        )}
        <p className="mt-4 text-sm font-medium text-soft">Conteúdo em preparação.</p>
      </div>
    </section>
  );
}
