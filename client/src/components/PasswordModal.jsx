import { useState } from 'react';
import { KeyRound, Loader2 } from 'lucide-react';
import Modal from './Modal';
import { useAuth } from '../context/AuthContext';

// Pede a senha de autorização. A senha é enviada por POST (corpo JSON) e descartada logo em seguida.
export default function PasswordModal({ aberto, onFechar, onSucesso }) {
  const { autorizar } = useAuth();
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  const fechar = () => {
    setSenha('');
    setErro('');
    onFechar();
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (!senha) return setErro('Informe a senha de autorização.');
    setEnviando(true);
    setErro('');
    try {
      await autorizar(senha);
      setSenha('');
      onSucesso();
    } catch (err) {
      setSenha('');
      setErro(err.status === 401 ? 'Senha incorreta.' : err.message);
    } finally {
      setEnviando(false);
    }
    return undefined;
  };

  return (
    <Modal
      aberto={aberto}
      onFechar={fechar}
      id="senha"
      titulo="Autorização necessária"
      descricao="Informe a senha do acervo para cadastrar ou editar amostras. Ela vale por alguns minutos."
    >
      <form onSubmit={enviar} noValidate>
        <label htmlFor="senha-cadastro" className="label">Senha de autorização</label>
        <input
          id="senha-cadastro"
          type="password"
          autoComplete="off"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? 'senha-erro' : undefined}
          className={`input ${erro ? 'input-erro' : ''}`}
        />
        {erro && <p id="senha-erro" role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">{erro}</p>}
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={fechar} className="btn btn-secondary">Cancelar</button>
          <button type="submit" disabled={enviando} className="btn btn-primary">
            {enviando ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <KeyRound size={16} aria-hidden="true" />}
            Autorizar
          </button>
        </div>
      </form>
    </Modal>
  );
}
