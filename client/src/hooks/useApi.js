import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Executa uma chamada à API, cancelando-a ao desmontar ou quando a chave muda.
 * @param {(signal: AbortSignal) => Promise<any>} carregar
 * @param {string} chave  Identifica os parâmetros da consulta; ao mudar, recarrega.
 */
export function useApi(carregar, chave) {
  const [estado, setEstado] = useState({ dados: null, carregando: true, erro: null });
  const [tentativa, setTentativa] = useState(0);
  const carregarRef = useRef(carregar);
  carregarRef.current = carregar;

  useEffect(() => {
    const controlador = new AbortController();
    setEstado((anterior) => ({ ...anterior, carregando: true, erro: null }));

    carregarRef
      .current(controlador.signal)
      .then((dados) => setEstado({ dados, carregando: false, erro: null }))
      .catch((erro) => {
        if (erro.name === 'AbortError') return;
        setEstado({ dados: null, carregando: false, erro });
      });

    return () => controlador.abort();
  }, [chave, tentativa]);

  const recarregar = useCallback(() => setTentativa((n) => n + 1), []);

  return { ...estado, recarregar };
}
