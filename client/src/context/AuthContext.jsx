import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';

// O token de autorização vive SOMENTE em memória (estado do React).
// Nunca é gravado em localStorage, sessionStorage ou cookies. Recarregar a página o descarta.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [sessao, setSessao] = useState(null); // { token, expiraEm }

  const limpar = useCallback(() => setSessao(null), []);

  const autorizar = useCallback(async (senha) => {
    const { token, expiraEm } = await api.autorizar(senha);
    setSessao({ token, expiraEm });
  }, []);

  // Descarta o token automaticamente ao expirar
  useEffect(() => {
    if (!sessao) return undefined;
    const restante = sessao.expiraEm - Date.now();
    const t = setTimeout(limpar, Math.max(restante, 0));
    return () => clearTimeout(t);
  }, [sessao, limpar]);

  const valor = useMemo(
    () => ({ token: sessao?.token || null, autorizado: Boolean(sessao), autorizar, limpar }),
    [sessao, autorizar, limpar],
  );
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
