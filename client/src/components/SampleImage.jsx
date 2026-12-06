import { useState } from 'react';
import CrystalPattern from './CrystalPattern';

// Tenta carregar /images/amostras/{id}.webp. Sem arquivo, mostra a composição padrão.
// Para adicionar uma foto, basta salvar public/images/amostras/{id}.webp (sem alterar o banco).
export default function SampleImage({ id, nome, className = '' }) {
  const [falhou, setFalhou] = useState(false);
  if (falhou) return <CrystalPattern seed={id} className={className} />;
  return (
    <img
      src={`/images/amostras/${id}.webp`}
      alt={`Fotografia da amostra ${nome}`}
      width="400"
      height="300"
      loading="lazy"
      decoding="async"
      onError={() => setFalhou(true)}
      className={`${className} object-cover`}
    />
  );
}
