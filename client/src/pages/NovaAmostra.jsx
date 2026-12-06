import { useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import AuthGate from '../components/AuthGate';
import AmostraForm from '../components/AmostraForm';
import { useAsync } from '../hooks/useAsync';
import { useEnvioAmostra } from '../hooks/useEnvioAmostra';
import { api } from '../services/api';

export default function NovaAmostra() {
  const navigate = useNavigate();
  const familias = useAsync((signal) => api.listarFamilias(signal), []);
  const { enviar, enviando, erroGeral, errosServidor } = useEnvioAmostra(api.criarAmostra, 'Amostra cadastrada com sucesso.');

  return (
    <>
      <SEO titulo="Nova amostra" descricao="Cadastro de nova amostra no acervo GeoIF." noindex />
      <PageHeader eyebrow="Administração do acervo" titulo="Cadastrar nova amostra" descricao="Campos marcados com * são obrigatórios." />
      <div className="container-page max-w-3xl py-10">
        <AuthGate>
          <AmostraForm
            familias={familias.dados || []}
            enviando={enviando}
            erroGeral={erroGeral}
            errosServidor={errosServidor}
            rotuloEnviar="Cadastrar amostra"
            onSubmit={enviar}
            onCancelar={() => navigate('/acervo')}
          />
        </AuthGate>
      </div>
    </>
  );
}
