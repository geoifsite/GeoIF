import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import PlaceholderSection from '../components/PlaceholderSection';

// Imagens da galeria: arquivos em client/public/images/projeto/ (servidos em /images/projeto/...).
// Para trocar uma imagem, salve o arquivo com o mesmo nome (ou altere o caminho aqui).
// Para adicionar mais fotos, acrescente itens à lista. Se o arquivo não existir, aparece um espaço reservado.
const GALERIA = [
  { src: '/public/images/projeto/fag.jpg', alt: 'Fotografia 1 da galeria do projeto GeoIF' },
  { src: '/public/images/projeto/guima.jpg', alt: 'Fotografia 2 da galeria do projeto GeoIF' },
  { src: '/public/images/images/projeto/paschoal.jpg', alt: 'Fotografia 3 da galeria do projeto GeoIF' },
];

const TEXTOS = {
  historia:
    'O GeoIF surgiu a partir de um acervo particular de rochas e minerais reunido pelo coordenador durante sua formação acadêmica e posteriormente disponibilizado no IFPR – Campus Assis Chateaubriand. Diante da diversidade de amostras ainda não identificadas, surgiu a iniciativa de organizar, pesquisar e catalogar esse material. Com o tempo, o projeto ampliou sua atuação, integrando pesquisa, ensino e extensão, com experimentos científicos, atividades didáticas e divulgação das geociências.',
  objetivos:
    'Identificar e catalogar as amostras de rochas e minerais do acervo, registrando suas características físicas, químicas, origens e processos de formação. O projeto também busca desenvolver experimentos de cristalização, produzir modelos didáticos e promover a divulgação científica, aproximando estudantes e comunidade dos conhecimentos relacionados às geociências.',
  justificativa:
    'O projeto busca tornar o ensino de Geociências mais prático, acessível e interessante, superando a abordagem exclusivamente teórica sobre rochas e minerais. A identificação do acervo permite compreender a origem, a utilização cotidiana e os impactos ambientais dos recursos minerais, contribuindo para a educação científica, a conscientização ambiental e a integração entre a instituição e a comunidade.',
  metodologia:
    'As atividades envolvem estudos teóricos, pesquisas e identificação prática das amostras por meio da observação visual e tátil, utilizando equipamentos como microscópios e lanternas. São realizadas análises de características mineralógicas, catalogação digital, registros fotográficos e experimentos de cristalização. Os estudantes também elaboram relatórios, desenvolvem materiais didáticos e apresentam os resultados em eventos científicos.',
  institucional:
    'O GeoIF está vinculado ao Instituto Federal do Paraná (IFPR), Campus Assis Chateaubriand, e integra atividades de ensino, pesquisa e extensão. O projeto envolve coordenação e participação de estudantes pesquisadores, bolsistas e voluntários. Suas atividades são desenvolvidas nos laboratórios de Química e Informática do campus, com acompanhamento institucional e divulgação dos resultados em eventos científicos e ações educativas.',
};

export default function Projeto() {
  return (
    <>
      <SEO titulo="O Projeto" descricao="Conheça o GeoIF, projeto de Geociências do Instituto Federal do Paraná (IFPR): história, objetivos, justificativa e metodologia." />
      <PageHeader eyebrow="Institucional" titulo="O Projeto GeoIF" descricao="Projeto de Geociências do Instituto Federal do Paraná." />
      <div className="container-page grid gap-6 py-14 lg:grid-cols-2">
        <PlaceholderSection id="historia" titulo="História do projeto" texto={TEXTOS.historia} />
        <PlaceholderSection id="objetivos" titulo="Objetivos" texto={TEXTOS.objetivos} />
        <PlaceholderSection id="justificativa" titulo="Justificativa" texto={TEXTOS.justificativa} />
        <PlaceholderSection id="metodologia" titulo="Metodologia" texto={TEXTOS.metodologia} />
        <div className="lg:col-span-2">
          <PlaceholderSection
            id="galeria"
            titulo="Galeria de imagens"
            descricao="Fotografias do projeto e de suas atividades."
            variante="galeria"
            imagens={GALERIA}
          />
        </div>
        <div className="lg:col-span-2">
          <PlaceholderSection id="institucional" titulo="Informações institucionais" texto={TEXTOS.institucional} />
        </div>
      </div>
    </>
  );
}
