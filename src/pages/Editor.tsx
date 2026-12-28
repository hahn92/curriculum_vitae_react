import { useEffect, useRef, useState } from 'react';
import { useCVStore } from '../store/useCVStore';
import EditorForm from '../components/EditorForm';
import { Download, Loader2 } from 'lucide-react';
import { usePdfDownload } from '../hooks/usePdfDownload';
import { usePrintColumns } from '../hooks/usePrintColumns';
import { templates } from '../components/templates';
import { PAPERS, paperWidthPx } from '../paper';

export default function Editor() {
  const { personalInfo, templateId, paper: paperId } = useCVStore();
  const paper = PAPERS[paperId];
  const sheetWidthPx = paperWidthPx(paper);
  const mainRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [previewZoom, setPreviewZoom] = useState(1);
  usePrintColumns(sheetRef, paper);

  const candidateName = personalInfo.name
    ? personalInfo.name.replace(/\s+/g, '_').toLowerCase()
    : 'mi_cv';
  const { download, isGenerating } = usePdfDownload(`CV_${candidateName}.pdf`);

  const selected = templates.find((t) => t.id === templateId) ?? templates[0];
  const SelectedTemplate = selected.component;

  // El fondo de página impreso va en <html> (ver index.css): es lo único que el navegador
  // pinta a hoja completa en todas las páginas.
  useEffect(() => {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--cv-print-bg', selected.printBackground ?? '#ffffff');
    return () => {
      rootStyle.removeProperty('--cv-print-bg');
    };
  }, [selected.printBackground]);

  // Ancho del papel para el CSS de impresión (hoja y compensación de escala, ver index.css).
  useEffect(() => {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--cv-paper-width', `${paper.widthMm}mm`);
    return () => {
      rootStyle.removeProperty('--cv-paper-width');
    };
  }, [paper.widthMm]);

  // La hoja siempre se maqueta al ancho del papel, como en el PDF, y se reduce con zoom si
  // el panel es más estrecho. Así la vista previa no cambia de diseño según la ventana.
  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const observer = new ResizeObserver(([entry]) => {
      setPreviewZoom(Math.min(1, entry.contentRect.width / sheetWidthPx));
    });
    observer.observe(main);
    return () => observer.disconnect();
  }, [sheetWidthPx]);

  return (
    <div
      id="editor-layout"
      className="min-h-screen bg-neutral-200 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col md:flex-row p-4 gap-6"
    >
      {/* Tamaño de la página impresa: el del papel elegido, sin márgenes (ver index.css) */}
      <style>{`@page { size: ${paper.widthMm}mm ${paper.heightMm}mm; margin: 0; }`}</style>

      {/* Sidebar - Formulario (oculto al imprimir) */}
      <div id="editor-sidebar">
        <EditorForm />
      </div>

      {/* Preview Area */}
      <main
        ref={mainRef}
        id="editor-main"
        className="flex-1 overflow-y-auto flex items-start justify-center py-4 relative font-sans"
      >
        {/* Hoja con el tamaño del papel elegido */}
        <div
          ref={sheetRef}
          id="cv-preview"
          style={{
            zoom: previewZoom,
            width: `${paper.widthMm}mm`,
            minHeight: `${paper.heightMm}mm`,
          }}
          className="shrink-0 shadow-2xl bg-white text-neutral-900 rounded-sm overflow-hidden flex flex-col mb-24"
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
