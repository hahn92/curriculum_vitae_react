import ModernTemplate from './ModernTemplate';
import MinimalistTemplate from './MinimalistTemplate';
import ProfessionalTemplate, {
  PRINT_BACKGROUND as professionalPrintBackground,
} from './ProfessionalTemplate';
import CreativeTemplate from './CreativeTemplate';
import AcademicTemplate from './AcademicTemplate';
import CompactTemplate from './CompactTemplate';
import ExecutiveTemplate, {
  PRINT_BACKGROUND as executivePrintBackground,
} from './ExecutiveTemplate';
import DeveloperTemplate, {
  PRINT_BACKGROUND as developerPrintBackground,
} from './DeveloperTemplate';
import ElegantTemplate from './ElegantTemplate';
import TimelineTemplate from './TimelineTemplate';
import CorporateTemplate, {
  PRINT_BACKGROUND as corporatePrintBackground,
} from './CorporateTemplate';
import NordicTemplate, { PRINT_BACKGROUND as nordicPrintBackground } from './NordicTemplate';
import BoldTemplate from './BoldTemplate';
import MonogramTemplate from './MonogramTemplate';
import EmeraldTemplate, { PRINT_BACKGROUND as emeraldPrintBackground } from './EmeraldTemplate';
import AtsTemplate from './AtsTemplate';
import CardsTemplate, { PRINT_BACKGROUND as cardsPrintBackground } from './CardsTemplate';
import EditorialTemplate from './EditorialTemplate';
import SwissTemplate from './SwissTemplate';
import CoralTemplate from './CoralTemplate';
import ConsultingTemplate from './ConsultingTemplate';
import MilestonesTemplate from './MilestonesTemplate';
import SpineTemplate, { PRINT_BACKGROUND as spinePrintBackground } from './SpineTemplate';
import MidnightTemplate, { PRINT_BACKGROUND as midnightPrintBackground } from './MidnightTemplate';
import BotanicalTemplate, {
  PRINT_BACKGROUND as botanicalPrintBackground,
} from './BotanicalTemplate';
import BauhausTemplate from './BauhausTemplate';
import DecoTemplate, { PRINT_BACKGROUND as decoPrintBackground } from './DecoTemplate';
import TypewriterTemplate, {
  PRINT_BACKGROUND as typewriterPrintBackground,
} from './TypewriterTemplate';
import PastelTemplate from './PastelTemplate';
import BlueprintTemplate, {
  PRINT_BACKGROUND as blueprintPrintBackground,
} from './BlueprintTemplate';
import type { ComponentType } from 'react';

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  component: ComponentType;
  thumbnailColor: string;
  description: string;
  /** Fondo CSS de cada página impresa (franjas laterales, papel tintado). Por defecto, blanco. */
  printBackground?: string;
}

export const templates: TemplateDefinition[] = [
  {
    id: 'modern',
    name: 'Moderno Black',
    component: ModernTemplate,
    thumbnailColor: 'bg-neutral-900',
    description: 'Diseño contemporáneo con encabezado oscuro e impacto visual inmediato.',
  },
  {
    id: 'professional',
    name: 'Ejecutivo Sidebar',
    component: ProfessionalTemplate,
    thumbnailColor: 'bg-slate-700',
    printBackground: professionalPrintBackground,
    description:
      'Layout profesional con barra lateral para datos clave, ideal para perfiles corporativos.',
  },
  {
    id: 'minimalist',
    name: 'Ejecutivo Mínimo',
    component: MinimalistTemplate,
    thumbnailColor: 'bg-neutral-100 border-neutral-300',
    description: 'Estética limpia y minimalista enfocada en la legibilidad y tipografía elegante.',
  },
  {
    id: 'creative',
    name: 'Creativo Asimétrico',
    component: CreativeTemplate,
    thumbnailColor: 'bg-indigo-500',
    description: 'Diseño vibrante con colores vivos y una disposición audaz de los elementos.',
  },
  {
    id: 'academic',
    name: 'Académico Formal',
    component: AcademicTemplate,
    thumbnailColor: 'bg-stone-200 border-stone-400',
    description:
      'Diseño sobrio y detallado con tipografía serif, ideal para perfiles investigadores.',
  },
  {
    id: 'compact',
    name: 'Versátil Compacto',
    component: CompactTemplate,
    thumbnailColor: 'bg-emerald-500',
    description: 'Maximiza el espacio para perfiles con mucha experiencia en una sola página.',
  },
  {
    id: 'executive',
    name: 'Ejecutivo Clásico',
    component: ExecutiveTemplate,
    thumbnailColor: 'bg-slate-800',
    printBackground: executivePrintBackground,
    description:
      'Estructura corporativa y elegante con separación en columnas, ideal para líderes.',
  },
  {
    id: 'developer',
    name: 'Terminal Tech',
    component: DeveloperTemplate,
    thumbnailColor: 'bg-zinc-950 border border-emerald-500',
    printBackground: developerPrintBackground,
    description: 'Estética de código monoespaciada con acentos verdes para perfiles de TI.',
  },
  {
    id: 'ats',
    name: 'ATS Clásico',
    component: AtsTemplate,
    thumbnailColor: 'bg-white border border-neutral-400',
    description:
      'Una columna, texto plano y títulos estándar: la opción más segura para los filtros automáticos de candidatos.',
  },
  {
    id: 'elegant',
    name: 'Elegante Serif',
    component: ElegantTemplate,
    thumbnailColor: 'bg-rose-900',
    description: 'Cabecera centrada con doble filete y tipografía clásica en tonos vino.',
  },
  {
    id: 'timeline',
    name: 'Línea de Tiempo',
    component: TimelineTemplate,
    thumbnailColor: 'bg-teal-600',
    description:
      'Tu trayectoria y formación sobre una línea de tiempo vertical, con fechas a la vista.',
  },
  {
    id: 'corporate',
    name: 'Corporativo Azul',
    component: CorporateTemplate,
    thumbnailColor: 'bg-blue-900',
    printBackground: corporatePrintBackground,
    description: 'Banda azul a sangre y columna derecha para contacto, habilidades y estudios.',
  },
  {
    id: 'nordic',
    name: 'Nórdico',
    component: NordicTemplate,
    thumbnailColor: 'bg-[#e9e4da] border border-[#b9c6bd]',
    printBackground: nordicPrintBackground,
    description: 'Papel cálido, mucho aire y acentos verde salvia. Sereno y muy legible.',
  },
  {
    id: 'bold',
    name: 'Impacto Audaz',
    component: BoldTemplate,
    thumbnailColor: 'bg-amber-300 border-4 border-neutral-900',
    description:
      'Nombre en grande, negro y amarillo: para destacar en sectores creativos y comerciales.',
  },
  {
    id: 'monogram',
    name: 'Monograma',
    component: MonogramTemplate,
    thumbnailColor: 'bg-purple-800',
    description: 'Tus iniciales en un sello circular y detalles en ciruela. Personal y refinado.',
  },
  {
    id: 'emerald',
    name: 'Lateral Esmeralda',
    component: EmeraldTemplate,
    thumbnailColor: 'bg-emerald-900',
    printBackground: emeraldPrintBackground,
    description:
      'Barra lateral verde con tu nombre, contacto y habilidades; experiencia a la derecha.',
  },
  {
    id: 'cards',
    name: 'Tarjetas',
    component: CardsTemplate,
    thumbnailColor: 'bg-slate-200 border border-sky-400',
    printBackground: cardsPrintBackground,
    description: 'Cada sección en su propia tarjeta sobre fondo gris claro, con acentos celestes.',
  },
  {
    id: 'editorial',
    name: 'Editorial',
    component: EditorialTemplate,
    thumbnailColor: 'bg-neutral-50 border-t-8 border-neutral-900',
    description: 'Estilo revista: titular Didot, letra capitular y experiencia a dos columnas.',
  },
  {
    id: 'swiss',
    name: 'Suizo',
    component: SwissTemplate,
    thumbnailColor: 'bg-red-600',
    description: 'Retícula tipográfica suiza en Helvetica, con etiquetas de sección en rojo.',
  },
  {
    id: 'coral',
    name: 'Coral',
    component: CoralTemplate,
    thumbnailColor: 'bg-gradient-to-r from-[#d4430c] to-rose-600',
    description: 'Banda en degradado coral, iniciales destacadas e iconos en cada sección.',
  },
  {
    id: 'consulting',
    name: 'Consultoría Clásica',
    component: ConsultingTemplate,
    thumbnailColor: 'bg-white border-y-4 border-neutral-800',
    description:
      'Una columna densa en Times, con la empresa por delante: el formato de banca, derecho y consultoría.',
  },
  {
    id: 'milestones',
    name: 'Hitos Numerados',
    component: MilestonesTemplate,
    thumbnailColor: 'bg-violet-600',
    description:
      'Cada puesto numerado en grande sobre blanco. Directo, moderno y fácil de recorrer.',
  },
  {
    id: 'spine',
    name: 'Lomo de Libro',
    component: SpineTemplate,
    thumbnailColor: 'bg-[#12343b]',
    printBackground: spinePrintBackground,
    description:
      'Un lomo petróleo con tus iniciales recorre todas las páginas, con detalles en cobre.',
  },
  {
    id: 'midnight',
    name: 'Medianoche',
    component: MidnightTemplate,
    thumbnailColor: 'bg-[#0f1729]',
    printBackground: midnightPrintBackground,
    description:
      'Hoja azul noche con titulares Didot y acentos dorados. Pensada para leer en pantalla.',
  },
  {
    id: 'botanical',
    name: 'Botánico',
    component: BotanicalTemplate,
    thumbnailColor: 'bg-[#cbd8c3]',
    printBackground: botanicalPrintBackground,
    description:
      'Una rama ilustrada en la esquina, serif cálida y verdes suaves para perfiles cercanos.',
  },
  {
    id: 'bauhaus',
    name: 'Bauhaus',
    component: BauhausTemplate,
    thumbnailColor: 'bg-[#f2b61c]',
    description: 'Composición geométrica en rojo, azul y amarillo con tipografía Futura.',
  },
  {
    id: 'deco',
    name: 'Art Déco',
    component: DecoTemplate,
    thumbnailColor: 'bg-[#e8dcb8]',
    printBackground: decoPrintBackground,
    description: 'Abanico dorado, mayúsculas espaciadas y filetes dobles sobre papel marfil.',
  },
  {
    id: 'typewriter',
    name: 'Máquina de Escribir',
    component: TypewriterTemplate,
    thumbnailColor: 'bg-[#efe4c8]',
    printBackground: typewriterPrintBackground,
    description:
      'Papel crema, tipografía de máquina y puntos guía hasta las fechas, como un índice.',
  },
  {
    id: 'pastel',
    name: 'Bloques Pastel',
    component: PastelTemplate,
    thumbnailColor: 'bg-[#e4dcf7]',
    description: 'Cada sección en un bloque de color suave: amable y muy fácil de ojear.',
  },
  {
    id: 'blueprint',
    name: 'Plano Técnico',
    component: BlueprintTemplate,
    thumbnailColor: 'bg-[#dbe8f7] border border-[#2563a8]',
    printBackground: blueprintPrintBackground,
    description: 'Papel milimetrado, cajetín y letra monoespaciada para ingeniería y arquitectura.',
  },
];

export type TemplateId =
  | 'modern'
  | 'professional'
  | 'minimalist'
  | 'creative'
  | 'academic'
  | 'compact'
  | 'executive'
  | 'developer'
  | 'ats'
  | 'elegant'
  | 'timeline'
  | 'corporate'
  | 'nordic'
  | 'bold'
  | 'monogram'
  | 'emerald'
  | 'cards'
  | 'editorial'
  | 'swiss'
  | 'coral'
  | 'consulting'
  | 'milestones'
  | 'spine'
  | 'midnight'
  | 'botanical'
  | 'bauhaus'
  | 'deco'
  | 'typewriter'
  | 'pastel'
  | 'blueprint';
