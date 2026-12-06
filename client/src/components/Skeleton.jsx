export function SampleCardSkeleton() {
  return (
    <div className="card overflow-hidden" aria-hidden="true">
      <div className="skeleton aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-5">
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-4 w-1/3" />
        <div className="skeleton h-4 w-2/3" />
        <div className="skeleton mt-4 h-10 w-full" />
      </div>
    </div>
  );
}

export function SampleGridSkeleton({ quantidade = 6 }) {
  return (
    <div role="status" aria-label="Carregando amostras" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: quantidade }, (_, i) => <SampleCardSkeleton key={i} />)}
    </div>
  );
}
