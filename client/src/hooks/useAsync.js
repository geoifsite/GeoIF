import { useCallback, useEffect, useState } from 'react';

// Executa uma função assíncrona (com AbortSignal) e expõe { dados, carregando, erro, recarregar }.
export function useAsync(fn, deps) {
  const [estado, setEstado] = useState({ dados: null, carregando: true, erro: null });
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controle = new AbortController();
    setEstado((s) => ({ ...s, carregando: true, erro: null }));
    fn(controle.signal)
      .then((dados) => setEstado({ dados, carregando: false, erro: null }))
      .catch((erro) => {
        if (erro.name !== 'AbortError') setEstado({ dados: null, carregando: false, erro });
      });
    return () => controle.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tentativa]);

  const recarregar = useCallback(() => setTentativa((t) => t + 1), []);
  return { ...estado, recarregar };
}
