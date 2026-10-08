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
import DeveloperTemplate from './DeveloperTemplate';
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
    description: 'Estética de código monoespaciada con acentos verdes para perfiles de TI.',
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
  | 'developer';
