// Composição visual padrão para amostras sem fotografia: prismas cristalinos sobre camadas.
// A variação é determinística a partir do seed (id), então cada amostra tem a sua própria composição.
export default function CrystalPattern({ seed = 0, className = '' }) {
  const v = Math.abs(Number(seed) || 0) % 4;
  const prismas = [
    [{ x: 150, h: 150, w: 54 }, { x: 205, h: 110, w: 46 }, { x: 108, h: 90, w: 42 }],
    [{ x: 170, h: 160, w: 60 }, { x: 118, h: 105, w: 44 }, { x: 228, h: 85, w: 40 }],
    [{ x: 140, h: 125, w: 50 }, { x: 192, h: 155, w: 52 }, { x: 246, h: 90, w: 38 }],
    [{ x: 160, h: 140, w: 56 }, { x: 214, h: 120, w: 44 }, { x: 112, h: 112, w: 46 }],
  ][v];
  const base = 232;
  const cores = ['text-verde', 'text-cobre', 'text-ardosia'];

  return (
    <svg viewBox="0 0 400 300" className={className} role="presentation" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" className="fill-raised" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M0 ${base + 6 + i * 14} Q100 ${base - 4 + i * 14 + v * 3} 200 ${base + 6 + i * 14} T400 ${base + 4 + i * 14}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className="text-line"
        />
      ))}
      {prismas.map((p, i) => {
        const topo = base - p.h;
        const meio = p.x + p.w / 2;
        return (
          <g key={i} className={cores[(i + v) % 3]}>
            <path d={`M${p.x} ${base} V${topo + 22} L${meio} ${topo} V${base}Z`} fill="currentColor" opacity="0.85" />
            <path d={`M${meio} ${base} V${topo} L${p.x + p.w} ${topo + 22} V${base}Z`} fill="currentColor" opacity="0.55" />
            <path d={`M${p.x} ${topo + 22} L${meio} ${topo} L${p.x + p.w} ${topo + 22} L${meio} ${topo + 36}Z`} fill="#e6dac5" opacity="0.7" />
          </g>
        );
      })}
    </svg>
  );
}
