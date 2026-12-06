import { ExternalLink, GraduationCap, UserRound } from 'lucide-react';

/**
 * Cartão de integrante. Sem a prop `membro`, exibe um cartão reservado
 * (estrutura pronta para receber foto, nome, função, apresentação e dados acadêmicos).
 */
export default function MemberCard({ membro }) {
  const reservado = !membro;

  return (
    <article
      className={`card flex flex-col items-center p-6 text-center ${reservado ? 'border-dashed bg-surface/60 shadow-none' : ''}`}
      aria-label={reservado ? 'Espaço reservado para um integrante' : membro.nome}
    >
      {reservado || !membro.foto ? (
        <span
          className="flex h-28 w-28 items-center justify-center rounded-full bg-sunken text-muted"
          role={reservado ? undefined : 'img'}
          aria-label={reservado ? undefined : `Foto de ${membro.nome} ainda não disponível`}
        >
          <UserRound size={44} aria-hidden="true" />
        </span>
      ) : (
        <img
          src={membro.foto}
          alt={`Fotografia de ${membro.nome}`}
          loading="lazy"
          decoding="async"
          width="112"
          height="112"
          className="h-28 w-28 rounded-full border border-line object-cover"
        />
      )}

      {reservado ? (
        <>
          <p className="mt-5 font-display text-lg">Nome do integrante</p>
          <p className="mt-1 text-sm text-muted">Função no projeto</p>
          <div className="mt-4 w-full space-y-2" aria-hidden="true">
            <div className="skeleton h-2.5 w-full" />
            <div className="skeleton mx-auto h-2.5 w-4/5" />
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-muted">
            <GraduationCap size={14} aria-hidden="true" />
            Informações acadêmicas
          </p>
        </>
      ) : (
        <>
          <h3 className="mt-5 text-xl">{membro.nome}</h3>
          {membro.funcao && <p className="mt-1 text-sm font-medium text-brand">{membro.funcao}</p>}
          {membro.apresentacao && (
            <p className="mt-3 text-sm leading-relaxed text-muted">{membro.apresentacao}</p>
          )}
          {membro.curso && (
            <p className="mt-4 flex items-center gap-1.5 text-xs text-muted">
              <GraduationCap size={14} aria-hidden="true" />
              {membro.curso}
            </p>
          )}
          {membro.lattes && (
            <a
              href={membro.lattes}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
            >
              Currículo Lattes
              <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
        </>
      )}
    </article>
  );
}
