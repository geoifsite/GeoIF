// Linhas de contorno topográfico: textura decorativa inspirada em mapas geológicos.
export default function TopoLines({ className = '' }) {
  const curvas = Array.from({ length: 9 }, (_, i) => {
    const r = 40 + i * 34;
    const d = `M${600 - r * 1.7},${300 + Math.sin(i) * 12}
      C${600 - r},${300 - r * 1.05} ${600 + r * 0.6},${300 - r * 1.2} ${600 + r * 1.7},${300 - 10 + i * 3}
      C${600 + r * 1.2},${300 + r * 1.0} ${600 - r * 0.5},${300 + r * 1.15} ${600 - r * 1.7},${300 + Math.sin(i) * 12}Z`;
    return d;
  });
  return (
    <svg className={className} viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {curvas.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth="1.2" />
      ))}
    </svg>
  );
}
