import { useNavigate, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import AuthGate from '../components/AuthGate';
import AmostraForm from '../components/AmostraForm';
import ErrorState from '../components/ErrorState';
import { useAsync } from '../hooks/useAsync';
import { useEnvioAmostra } from '../hooks/useEnvioAmostra';
import { api } from '../services/api';

export default function EditarAmostra() {
  const { id } = useParams();
  const navigate = useNavigate();
  const amostra = useAsync((signal) => api.buscarAmostra(id, signal), [id]);
  const familias = useAsync((signal) => api.listarFamilias(signal), []);
  const { enviar, enviando, erroGeral, errosServidor } = useEnvioAmostra(
    (dados, token) => api.atualizarAmostra(id, dados, token),
    'Amostra atualizada com sucesso.',
  );

  return (
    <>
      <SEO titulo="Editar amostra" descricao="Edição de amostra do acervo GeoIF." noindex />
      <PageHeader eyebrow="Administração do acervo" titulo="Editar amostra" descricao={amostra.dados ? amostra.dados.nome_amostra : 'Carregando dados da amostra…'} />
      <div className="container-page max-w-3xl py-10">
        {amostra.carregando && <div role="status" aria-label="Carregando amostra" className="skeleton h-72 w-full" />}
        {amostra.erro && (
          <ErrorState
            mensagem={amostra.erro.status === 404 ? 'Esta amostra não existe.' : amostra.erro.message}
            onTentarNovamente={amostra.erro.status === 404 ? undefined : amostra.recarregar}
          />
        )}
        {amostra.dados && (
          <AuthGate voltarPara={`/acervo/${id}`}>
            <AmostraForm
              inicial={amostra.dados}
              familias={familias.dados || []}
              enviando={enviando}
              erroGeral={erroGeral}
              errosServidor={errosServidor}
              rotuloEnviar="Salvar alterações"
              onSubmit={enviar}
              onCancelar={() => navigate(`/acervo/${id}`)}
            />
          </AuthGate>
        )}
      </div>
    </>
  );
}
