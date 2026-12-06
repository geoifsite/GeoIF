import { useEffect } from 'react';

const SCRIPT_URL = 'https://vlibras.gov.br/app/vlibras-plugin.js';
const APP_URL = 'https://vlibras.gov.br/app';

// Widget oficial do VLibras (Governo Federal). O botão é fixado na lateral direita pelo próprio plugin.
export default function VLibras() {
  useEffect(() => {
    if (window.__vlibrasIniciado) return;
    const iniciar = () => {
      if (window.VLibras && !window.__vlibrasIniciado) {
        window.__vlibrasIniciado = true;
        new window.VLibras.Widget(APP_URL);
      }
    };
    const existente = document.querySelector(`script[src="${SCRIPT_URL}"]`);
    if (existente) {
      existente.addEventListener('load', iniciar);
      iniciar();
      return;
    }
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = iniciar;
    document.body.appendChild(script);
  }, []);

  return (
    // Marcação exigida pelo plugin oficial
    <div {...{ vw: 'true' }} className="enabled">
      <div {...{ 'vw-access-button': 'true' }} className="active" />
      <div {...{ 'vw-plugin-wrapper': 'true' }}>
        <div className="vw-plugin-top-wrapper" />
      </div>
    </div>
  );
}
