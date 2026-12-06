import CrystalPattern from './CrystalPattern';

export default function EmptyState({ titulo, texto, children }) {
  return (
    <div className="card mx-auto max-w-xl overflow-hidden text-center">
      <CrystalPattern seed={2} className="h-40 w-full" />
      <div className="p-8">
        <h2 className="text-xl font-semibold">{titulo}</h2>
        <p className="mt-2 text-soft">{texto}</p>
        {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </div>
  );
}
