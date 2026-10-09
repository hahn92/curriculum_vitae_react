import { X, Check } from 'lucide-react';
import { useCVStore } from '../store/useCVStore';
import { templates } from './templates';
import { PAPERS } from '../paper';

interface TemplateSelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TemplateSelector({ isOpen, onClose }: TemplateSelectorProps) {
  const { templateId, setTemplate, paper: paperId } = useCVStore();
  const paper = PAPERS[paperId];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      {/* Overlay con Blur */}
      <div
        className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-5xl bg-white dark:bg-neutral-900 rounded-[32px] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-neutral-200 dark:border-neutral-800 animate-in fade-in zoom-in duration-200">
        {/* Header del Modal */}
        <header className="p-6 md:p-8 flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800">
          <div>
            <h2 className="text-3xl font-black text-neutral-900 dark:text-white leading-tight">
              Selecciona tu <span className="text-indigo-600">Diseño</span>
            </h2>
            <p className="text-neutral-500 font-medium mt-1">
              Elige la plantilla que mejor se adapte a tu perfil profesional.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-3 bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white rounded-2xl transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </header>

        {/* Grid de Plantillas */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((t) => (
              <button
                key={t.id}
                data-template-id={t.id}
                onClick={() => {
                  setTemplate(t.id);
                  onClose();
                }}
                className={`group relative flex flex-col text-left rounded-[24px] border-2 transition-all duration-300 overflow-hidden ${
                  templateId === t.id
                    ? 'border-indigo-600 ring-4 ring-indigo-500/10'
                    : 'border-neutral-100 dark:border-neutral-800 hover:border-indigo-300 dark:hover:border-neutral-600'
                }`}
              >
                {/* Miniatura real: la parte superior de la hoja con los datos del CV */}
                <div
                  className={`h-52 ${t.thumbnailColor} relative overflow-hidden flex justify-center pt-4 transition-transform duration-500 group-hover:scale-105`}
                >
                  <div
                    aria-hidden
                    style={{
                      zoom: 0.36,
                      width: `${paper.widthMm}mm`,
                      minHeight: `${paper.heightMm}mm`,
                    }}
                    className="pointer-events-none shrink-0 flex flex-col bg-white text-neutral-900 shadow-xl [overflow-wrap:anywhere]"
                  >
                    <t.component />
                  </div>

                  {/* Overlay decorativo interior */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Badge de Selección */}
                  {templateId === t.id && (
                    <div className="absolute top-4 right-4 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg animate-in fade-in zoom-in duration-300">
                      <Check className="w-5 h-5 stroke-[3]" />
                    </div>
                  )}
                </div>

                {/* Info de la Plantilla */}
                <div className="p-6 bg-white dark:bg-neutral-900 flex-1 flex flex-col gap-2">
                  <h3 className="font-bold text-lg text-neutral-900 dark:text-white capitalize">
                    {t.name}
                  </h3>
                  <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2 italic">
                    {t.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer del Modal */}
        <footer className="p-6 border-t border-neutral-100 dark:border-neutral-800 flex justify-end bg-neutral-50/50 dark:bg-neutral-800/20">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all"
          >
            Confirmar Diseño
          </button>
        </footer>
      </div>
    </div>
  );
}
