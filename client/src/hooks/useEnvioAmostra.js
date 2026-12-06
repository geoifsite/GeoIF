import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Lógica comum de envio (cadastro e edição): token, estados, erros do servidor e redirecionamento.
export function useEnvioAmostra(executar, mensagemSucesso) {
  const { token, limpar } = useAuth();
  const navigate = useNavigate();
  const [enviando, setEnviando] = useState(false);
  const [erroGeral, setErroGeral] = useState('');
  const [errosServidor, setErrosServidor] = useState(null);

  const enviar = async (dados) => {
    setEnviando(true);
    setErroGeral('');
    setErrosServidor(null);
    try {
      const amostra = await executar(dados, token);
      navigate(`/acervo/${amostra.id}`, { state: { mensagem: mensagemSucesso } });
    } catch (e) {
      if (e.status === 401) {
        limpar(); // o AuthGate pede a senha novamente, sem perder o formulário
        setErroGeral('Sua autorização expirou. Informe a senha novamente e envie de novo.');
      } else if (e.status === 400 && e.detalhes) {
        setErrosServidor(e.detalhes);
        setErroGeral('Alguns campos precisam de correção.');
      } else {
        setErroGeral(e.message);
      }
    } finally {
      setEnviando(false);
    }
  };

  return { enviar, enviando, erroGeral, errosServidor };
}
