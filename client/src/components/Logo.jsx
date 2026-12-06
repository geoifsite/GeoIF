export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#0f1214" />
      <path d="M32 8 48 22 44 50H20L16 22Z" fill="#3f7a63" />
      <path d="M32 8 48 22 32 28 16 22Z" fill="#e6dac5" />
      <path d="M32 28 44 50H20Z" fill="#b8703f" opacity=".9" />
      <path d="M32 28v22" stroke="#0f1214" strokeWidth="1.5" />
    </svg>
  );
}

export default function Logo({ claro = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-display text-xl font-semibold tracking-tight ${claro ? 'text-cristal' : 'text-ink'}`}>
        Geo<span className="text-warm">IF</span>
      </span>
    </span>
  );
}
