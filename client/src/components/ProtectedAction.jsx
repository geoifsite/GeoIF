import { useState } from 'react';
import PasswordModal from './PasswordModal';
import { useAuth } from '../context/AuthContext';

// Botão que só executa a ação após autorização. Se já houver token válido em memória, executa direto.
export default function ProtectedAction({ onAuthorized, className = 'btn btn-primary', children }) {
  const { autorizado } = useAuth();
  const [aberto, setAberto] = useState(false);

  const clicar = () => (autorizado ? onAuthorized() : setAberto(true));

  return (
    <>
      <button type="button" className={className} onClick={clicar}>{children}</button>
      <PasswordModal
        aberto={aberto}
        onFechar={() => setAberto(false)}
        onSucesso={() => {
          setAberto(false);
          onAuthorized();
        }}
      />
    </>
  );
}
