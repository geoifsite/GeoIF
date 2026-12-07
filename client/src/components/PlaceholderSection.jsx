import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

// Imagem de um arquivo em /public. Se o arquivo ainda não existir, mostra um espaço reservado.
function Imagem({ src, alt, className = '' }) {
  const [falhou, setFalhou] = useState(false);

  if (falhou) {
    return (
      <div
        role="img"
        aria-label={`${alt} (imagem ainda não disponível)`}
        className={`flex items-center justify-center border border-line bg-raised text-soft ${className}`}
      >
        <ImageIcon size={32} aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFalhou(true)}
      className={`border border-line object-cover ${className}`}
    />
  );
}

/**
 * Seção da página "O Projeto".
 * - texto: parágrafos separados por linha em branco.
 * - variante="galeria": exibe a lista `imagens` ([{ src, alt }]) em grade.
 * Sem texto nem imagens, mostra o espaço reservado "Conteúdo em preparação".
 */
export default function PlaceholderSection({ id, titulo, descricao, variante = 'texto', texto, imagens = [] }) {
  const paragrafos = texto ? texto.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) : [];
  const galeria = variante === 'galeria' && imagens.length > 0;

  return (
    <section aria-labelledby={`${id}-titulo`} className="card p-6 sm:p-8">
      <h2 id={`${id}-titulo`} className="text-2xl font-semibold">{titulo}</h2>

      {paragrafos.length > 0 && (
        <div className="mt-4 space-y-4 leading-relaxed text-soft">
          {paragrafos.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      )}

      {galeria && (
        <>
          {descricao && <p className="mt-1 text-sm text-soft">{descricao}</p>}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {imagens.map((img) => (
              <Imagem key={img.src} src={img.src} alt={img.alt} className="aspect-[4/3] w-full rounded-md" />
            ))}
          </div>
        </>
      )}

      {paragrafos.length === 0 && !galeria && (
        <>
          {descricao && <p className="mt-1 text-sm text-soft">{descricao}</p>}
          <div className="mt-6 rounded-lg border border-dashed border-line bg-raised/50 p-5" role="note">
            <div className="space-y-2.5" aria-hidden="true">
              <div className="h-3 w-full rounded bg-line/70" />
              <div className="h-3 w-11/12 rounded bg-line/70" />
              <div className="h-3 w-4/5 rounded bg-line/70" />
            </div>
          </div>
        </>
      )}
    </section>
  );
}
