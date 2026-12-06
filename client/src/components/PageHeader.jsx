import TopoLines from './TopoLines';

// Cabeçalho padrão das páginas internas (contém o único H1 da página).
export default function PageHeader({ eyebrow, titulo, descricao, children }) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-mineral text-cristal">
      <TopoLines className="pointer-events-none absolute inset-0 h-full w-full text-arenito opacity-[0.07]" />
      <div className="container-page relative py-14 sm:py-20">
        {eyebrow && <p className="eyebrow !text-cobre">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">{titulo}</h1>
        {descricao && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-arenito/85">{descricao}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
