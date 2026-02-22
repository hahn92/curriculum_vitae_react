import { useCVStore } from '../store/useCVStore';
import EditorForm from '../components/EditorForm';
import { Download, Loader2 } from 'lucide-react';
import { usePdfDownload } from '../hooks/usePdfDownload';
import { templates } from '../components/templates';

export default function Editor() {
  const { personalInfo, templateId } = useCVStore();

  const candidateName = personalInfo.name
    ? personalInfo.name.replace(/\s+/g, '_').toLowerCase()
    : 'mi_cv';
  const { download, isGenerating } = usePdfDownload(`CV_${candidateName}.pdf`);

  const SelectedTemplate =
    templates.find((t) => t.id === templateId)?.component || templates[0].component;

  return (
    <div
      id="editor-layout"
      className="min-h-screen bg-neutral-200 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col md:flex-row p-4 gap-6"
    >
      {/* Sidebar - Formulario (oculto al imprimir) */}
      <div id="editor-sidebar">
        <EditorForm />
      </div>

      {/* Preview Area */}
      <main
        id="editor-main"
        className="flex-1 overflow-y-auto flex items-start justify-center py-4 relative font-sans"
      >
        {/* A4 Paper */}
        <div
          id="cv-preview"
          className="w-full max-w-[210mm] min-h-[297mm] shadow-2xl bg-white text-neutral-900 rounded-sm overflow-hidden flex flex-col mb-24"
        >
          <SelectedTemplate />
        </div>

        {/* ── Botón Flotante PDF (oculto al imprimir) ── */}
        <button
          id="pdf-download-btn"
          onClick={download}
          disabled={isGenerating}
          className="fixed bottom-8 right-8 z-50 group flex items-center gap-3 px-6 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/60 text-white font-bold text-lg rounded-2xl shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all duration-200"
          title="Descargar CV en PDF"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Preparando...</span>
            </>
          ) : (
            <>
              <Download className="w-6 h-6 group-hover:animate-bounce" />
              <span>Descargar PDF</span>
            </>
          )}
        </button>
      </main>
    </div>
  );
}
