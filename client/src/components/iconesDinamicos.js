import {
  Award,
  BookOpen,
  CalendarDays,
  Camera,
  FlaskConical,
  History,
  Landmark,
  Microscope,
  Newspaper,
  Presentation,
  Scale,
  Target,
  FileText,
} from 'lucide-react';

// Mapa de ícones referenciados por nome nos arquivos de src/data.
// Para usar outro ícone do Lucide, importe-o aqui e adicione ao objeto.
export const ICONES = {
  Award,
  BookOpen,
  CalendarDays,
  Camera,
  FlaskConical,
  History,
  Landmark,
  Microscope,
  Newspaper,
  Presentation,
  Scale,
  Target,
};

export const iconePorNome = (nome) => ICONES[nome] || FileText;
