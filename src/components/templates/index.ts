import ModernTemplate from './ModernTemplate';
import MinimalistTemplate from './MinimalistTemplate';
import ProfessionalTemplate from './ProfessionalTemplate';

export const templates = [
  {
    id: 'modern',
    name: 'Moderno Black',
    component: ModernTemplate,
    thumbnailColor: 'bg-neutral-900',
  },
  {
    id: 'professional',
    name: 'Ejecutivo Sidebar',
    component: ProfessionalTemplate,
    thumbnailColor: 'bg-slate-700',
  },
  {
    id: 'minimalist',
    name: 'Mínimo Elegante',
    component: MinimalistTemplate,
    thumbnailColor: 'bg-neutral-100 border-neutral-300',
  },
];

export type TemplateId = 'modern' | 'professional' | 'minimalist';
