import { useNavigate } from 'react-router-dom';
import PasswordModal from './PasswordModal';
import { useAuth } from '../context/AuthContext';

// Mantém o conteúdo montado (preservando o que foi digitado) e bloqueia com o modal de senha
// enquanto não houver autorização válida em memória. Cancelar volta ao acervo.
export default function AuthGate({ children, voltarPara = '/acervo' }) {
  const { autorizado } = useAuth();
  const navigate = useNavigate();
  return (
    <>
      <div aria-hidden={!autorizado} inert={!autorizado ? '' : undefined}>{children}</div>
      <PasswordModal aberto={!autorizado} onFechar={() => navigate(voltarPara)} onSucesso={() => {}} />
    </>
  );
}
