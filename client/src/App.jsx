import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import VLibras from './components/VLibras';

// Code splitting: cada página vira um arquivo carregado sob demanda
const Home = lazy(() => import('./pages/Home'));
const Projeto = lazy(() => import('./pages/Projeto'));
const Acervo = lazy(() => import('./pages/Acervo'));
const AmostraDetalhes = lazy(() => import('./pages/AmostraDetalhes'));
const Membros = lazy(() => import('./pages/Membros'));
const ResultadosEventos = lazy(() => import('./pages/ResultadosEventos'));
const NovaAmostra = lazy(() => import('./pages/NovaAmostra'));
const EditarAmostra = lazy(() => import('./pages/EditarAmostra'));
const NaoEncontrada = lazy(() => import('./pages/NaoEncontrada'));

function RolarAoTopo() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
    // Leitores de tela: devolve o foco ao conteúdo principal a cada navegação
    document.getElementById('conteudo')?.focus({ preventScroll: true });
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#conteudo" className="sr-only z-[80] rounded-lg bg-accent px-4 py-2 font-semibold text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Pular para o conteúdo
      </a>
      <Navbar />
      <RolarAoTopo />
      <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<div className="container-page py-20" role="status" aria-label="Carregando página"><div className="skeleton h-40 w-full" /></div>}>
          <div key={pathname} className="page-enter">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projeto" element={<Projeto />} />
              <Route path="/acervo" element={<Acervo />} />
              <Route path="/acervo/nova" element={<NovaAmostra />} />
              <Route path="/acervo/:id" element={<AmostraDetalhes />} />
              <Route path="/acervo/:id/editar" element={<EditarAmostra />} />
              <Route path="/membros" element={<Membros />} />
              <Route path="/resultados-e-eventos" element={<ResultadosEventos />} />
              <Route path="*" element={<NaoEncontrada />} />
            </Routes>
          </div>
        </Suspense>
      </main>
      <Footer />
      <VLibras />
    </div>
  );
}
