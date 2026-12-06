import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import SEO from '../components/SEO';
import EmptyState from '../components/EmptyState';

export default function NaoEncontrada() {
  const navigate = useNavigate();
  return (
    <div className="container-page py-20">
      <SEO titulo="Página não encontrada" descricao="A página procurada não existe." noindex />
      <h1 className="sr-only">Página não encontrada</h1>
      <EmptyState titulo="Página não encontrada" texto="O endereço acessado não existe ou foi movido.">
        <button type="button" onClick={() => navigate('/')} className="btn btn-primary"><Home size={16} aria-hidden="true" /> Ir para o início</button>
        <button type="button" onClick={() => navigate('/acervo')} className="btn btn-secondary">Ver o acervo</button>
      </EmptyState>
    </div>
  );
}
