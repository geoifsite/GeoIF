import { RefreshCw, TriangleAlert } from 'lucide-react';

export default function ErrorState({ mensagem, onTentarNovamente }) {
  return (
    <div role="alert" className="card mx-auto max-w-xl p-8 text-center">
      <TriangleAlert size={32} aria-hidden="true" className="mx-auto text-warm" />
      <h2 className="mt-3 text-xl font-semibold">Não foi possível carregar os dados</h2>
      <p className="mt-2 text-soft">{mensagem}</p>
      {onTentarNovamente && (
        <button type="button" onClick={onTentarNovamente} className="btn btn-secondary mt-6">
          <RefreshCw size={16} aria-hidden="true" /> Tentar novamente
        </button>
      )}
    </div>
  );
}
