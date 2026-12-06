import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import PlaceholderSection from '../components/PlaceholderSection';

// Página estruturada e propositalmente sem conteúdo editorial.
// Para preencher, substitua cada <PlaceholderSection /> pelo texto/imagens correspondentes.
export default function Projeto() {
  return (
    <>
      <SEO titulo="O Projeto" descricao="Conheça o GeoIF, projeto de Geociências do Instituto Federal do Paraná (IFPR): história, objetivos, justificativa e metodologia." />
      <PageHeader eyebrow="Institucional" titulo="O Projeto GeoIF" descricao="Projeto de Geociências do Instituto Federal do Paraná." />
      <div className="container-page grid gap-6 py-14 lg:grid-cols-2">
        <PlaceholderSection id="historia" titulo="História do projeto" descricao="Como o GeoIF surgiu e como evoluiu." />
        <PlaceholderSection id="objetivos" titulo="Objetivos" descricao="O que o projeto pretende alcançar." />
        <PlaceholderSection id="justificativa" titulo="Justificativa" descricao="Por que o projeto é relevante." />
        <PlaceholderSection id="metodologia" titulo="Metodologia" descricao="Como as atividades são desenvolvidas." />
        <div className="lg:col-span-2">
          <PlaceholderSection id="galeria" titulo="Galeria de imagens" descricao="Fotografias do projeto e de suas atividades." variante="galeria" />
        </div>
        <div className="lg:col-span-2">
          <PlaceholderSection id="institucional" titulo="Informações institucionais" descricao="Campus, coordenação, contatos e vínculos." />
        </div>
      </div>
    </>
  );
}
