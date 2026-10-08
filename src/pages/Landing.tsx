import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ArrowRight, Upload, CheckCircle, Loader2, X } from 'lucide-react';
import { parseLinkedInExport } from '../services/linkedInExportParser';
import { parseLinkedInPdf } from '../services/linkedInPdfParser';
import { useCVStore } from '../store/useCVStore';

const CSV_FILES = [
  'Profile',
  'Positions',
  'Education',
  'Skills',
  'Email Addresses',
  'PhoneNumbers',
];

type Mode = 'pdf' | 'csv';

export default function Landing() {
  const [mode, setMode] = useState<Mode>('pdf');

  // PDF mode state
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isPdfDragging, setIsPdfDragging] = useState(false);

  // CSV mode state
  const [csvFiles, setCsvFiles] = useState<File[]>([]);
  const [isCsvDragging, setIsCsvDragging] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // --- PDF handlers ---
  const addPdfFile = useCallback((files: FileList | File[]) => {
    setError(null);
    const pdf = Array.from(files).find((f) => f.name.toLowerCase().endsWith('.pdf'));
    if (!pdf) {
      setError('Solo se acepta un archivo .pdf (Profile.pdf de LinkedIn).');
      return;
    }
    setPdfFile(pdf);
  }, []);

  const handlePdfDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsPdfDragging(false);
      addPdfFile(e.dataTransfer.files);
    },
    [addPdfFile]
  );

  // --- CSV handlers ---
  const addCsvFiles = useCallback((newFiles: FileList | File[]) => {
    setError(null);
    const csvs = Array.from(newFiles).filter((f) => f.name.toLowerCase().endsWith('.csv'));
    if (csvs.length === 0) {
      setError('Solo se aceptan archivos .csv del Export de LinkedIn.');
      return;
    }
    setCsvFiles((prev) => {
      const existing = prev.map((f) => f.name);
      return [...prev, ...csvs.filter((f) => !existing.includes(f.name))];
    });
  }, []);

  const removeCsvFile = (name: string) =>
    setCsvFiles((prev) => prev.filter((f) => f.name !== name));

  const handleCsvDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsCsvDragging(false);
      addCsvFiles(e.dataTransfer.files);
    },
    [addCsvFiles]
  );

  // --- Generate ---
  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      if (mode === 'pdf') {
        if (pdfFile) {
          await parseLinkedInPdf(pdfFile);
        }
      } else {
        if (csvFiles.length > 0) {
          await parseLinkedInExport(csvFiles);
        }
      }
      navigate('/editor');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al procesar los archivos.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartEmpty = () => {
    useCVStore
      .getState()
      .setPersonalInfo({ name: '', title: '', email: '', phone: '', summary: '' });
    navigate('/editor');
  };

  const hasFile = mode === 'pdf' ? !!pdfFile : csvFiles.length > 0;

  const getCsvIcon = (fileName: string) => {
    if (fileName.toLowerCase().includes('profile')) return '👤';
    if (fileName.toLowerCase().includes('position')) return '💼';
    if (fileName.toLowerCase().includes('education')) return '🎓';
    if (fileName.toLowerCase().includes('skill')) return '⚡';
    if (fileName.toLowerCase().includes('email')) return '✉️';
    if (fileName.toLowerCase().includes('phone')) return '📞';
    return '📄';
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-indigo-500/10 rounded-full">
              <FileText className="w-14 h-14 text-indigo-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">
            Genera tu CV desde
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              LinkedIn Export
            </span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-lg mx-auto">
            Importa tu perfil de LinkedIn para rellenar tu CV automáticamente.{' '}
            <strong className="text-white">Gratis.</strong>{' '}
            <strong className="text-white">Sin APIs.</strong>{' '}
            <strong className="text-white">100% local.</strong>
          </p>
        </div>

        {/* Mode selector */}
        <div className="flex bg-neutral-800 rounded-xl p-1 gap-1">
          <button
            onClick={() => {
              setMode('pdf');
              setError(null);
            }}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
              mode === 'pdf'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            📄 PDF (Profile.pdf)
          </button>
          <button
            onClick={() => {
              setMode('csv');
              setError(null);
            }}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
              mode === 'csv'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            📊 CSV (Exportación completa)
          </button>
        </div>

        {/* ── PDF MODE ── */}
        {mode === 'pdf' && (
          <>
            <div className="bg-neutral-800/50 border border-neutral-700/50 rounded-2xl p-5 space-y-3">
              <p className="text-sm font-semibold text-neutral-300 flex items-center gap-2">
                <span className="text-indigo-400">📋</span> Cómo obtener tu Profile.pdf de LinkedIn:
              </p>
              <ol className="text-sm text-neutral-400 space-y-1.5 pl-2 list-none">
                <li>
                  <span className="text-neutral-500 mr-2">1.</span>Ve a tu perfil de LinkedIn
                </li>
                <li>
                  <span className="text-neutral-500 mr-2">2.</span>Haz clic en{' '}
                  <strong className="text-neutral-200">"Más"</strong> →{' '}
                  <strong className="text-neutral-200">"Guardar como PDF"</strong>
                </li>
                <li>
                  <span className="text-neutral-500 mr-2">3.</span>Sube ese archivo aquí ↓
                </li>
              </ol>
              <p className="text-xs text-amber-400/80 bg-amber-400/5 border border-amber-400/10 rounded-lg px-3 py-2">
                ⚠ El PDF se procesa de forma heurística. Revisa y ajusta los datos en el editor tras
                importar.
              </p>
            </div>

            {/* PDF Drop Zone */}
            <div
              onDrop={handlePdfDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setIsPdfDragging(true);
              }}
              onDragLeave={() => setIsPdfDragging(false)}
              onClick={() => document.getElementById('pdfInput')?.click()}
              className={`relative border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer
                                ${
                                  isPdfDragging
                                    ? 'border-indigo-400 bg-indigo-500/10'
                                    : 'border-neutral-700 hover:border-neutral-500 hover:bg-neutral-800/30'
                                }`}
            >
              <input
                id="pdfInput"
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files) addPdfFile(e.target.files);
                  e.target.value = '';
                }}
              />
              <Upload
                className={`w-10 h-10 mx-auto mb-3 transition-colors ${isPdfDragging ? 'text-indigo-400' : 'text-neutral-500'}`}
              />
              <p className="font-semibold text-neutral-300 mb-1">
                {isPdfDragging
                  ? '¡Suelta aquí!'
                  : 'Arrastra tu Profile.pdf o haz clic para seleccionar'}
              </p>
              <p className="text-sm text-neutral-500">Archivo: Profile.pdf</p>
            </div>

            {/* PDF file preview */}
            {pdfFile && (
              <div className="flex items-center justify-between bg-neutral-800 rounded-xl px-4 py-3">
                <div className="flex items-center gap-3">
                  <span>📄</span>
                  <div>
                    <p className="text-sm font-medium text-white">{pdfFile.name}</p>
                    <p className="text-xs text-neutral-500">
                      {(pdfFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPdfFile(null);
                    }}
                    className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ── CSV MODE ── */}
        {mode === 'csv' && (
          <>
            <div className="bg-neutral-800/50 border border-neutral-700/50 rounded-2xl p-5 space-y-3">
              <p className="text-sm font-semibold text-neutral-300 flex items-center gap-2">
                <span className="text-indigo-400">📋</span> Cómo obtener tu Export de LinkedIn:
              </p>
              <ol className="text-sm text-neutral-400 space-y-1.5 pl-2 list-none">
                <li>
                  <span className="text-neutral-500 mr-2">1.</span>Ve a{' '}
                  <strong className="text-neutral-200">
                    LinkedIn → Configuración → Privacidad de datos
                  </strong>
                </li>
                <li>
                  <span className="text-neutral-500 mr-2">2.</span>Haz clic en{' '}
                  <strong className="text-neutral-200">"Obtener una copia de tus datos"</strong>
                </li>
                <li>
                  <span className="text-neutral-500 mr-2">3.</span>Selecciona{' '}
                  <strong className="text-neutral-200">
                    Profile, Positions, Education, Skills
                  </strong>{' '}
                  (y, si quieres el contacto, Email Addresses y PhoneNumbers)
                </li>
                <li>
                  <span className="text-neutral-500 mr-2">4.</span>Espera el email de LinkedIn (~10
                  min) y descarga el ZIP
                </li>
                <li>
                  <span className="text-neutral-500 mr-2">5.</span>Descomprime el ZIP y sube los
                  archivos .csv sin renombrarlos ↓
                </li>
              </ol>
            </div>

            {/* CSV Drop Zone */}
            <div
              onDrop={handleCsvDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setIsCsvDragging(true);
              }}
              onDragLeave={() => setIsCsvDragging(false)}
              onClick={() => document.getElementById('csvInput')?.click()}
              className={`relative border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer
                                ${
                                  isCsvDragging
                                    ? 'border-indigo-400 bg-indigo-500/10'
                                    : 'border-neutral-700 hover:border-neutral-500 hover:bg-neutral-800/30'
                                }`}
            >
              <input
                id="csvInput"
                type="file"
                accept=".csv"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files) addCsvFiles(e.target.files);
                  e.target.value = '';
                }}
              />
              <Upload
                className={`w-10 h-10 mx-auto mb-3 transition-colors ${isCsvDragging ? 'text-indigo-400' : 'text-neutral-500'}`}
              />
              <p className="font-semibold text-neutral-300 mb-1">
                {isCsvDragging
                  ? '¡Suelta aquí!'
                  : 'Arrastra los CSVs aquí o haz clic para seleccionar'}
              </p>
              <p className="text-sm text-neutral-500">
                Archivos recomendados: {CSV_FILES.join(', ')}.csv
              </p>
            </div>

            {/* CSV file list */}
            {csvFiles.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-neutral-400 uppercase tracking-wider">
                  Archivos cargados
                </p>
                <div className="flex flex-col gap-2">
                  {csvFiles.map((file) => (
                    <div
                      key={file.name}
                      className="flex items-center justify-between bg-neutral-800 rounded-xl px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span>{getCsvIcon(file.name)}</span>
                        <div>
                          <p className="text-sm font-medium text-white">{file.name}</p>
                          <p className="text-xs text-neutral-500">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeCsvFile(file.name);
                          }}
                          className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 transition-all rounded-xl font-semibold text-lg inline-flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-1 disabled:hover:translate-y-0"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Procesando...
              </>
            ) : hasFile ? (
              <>
                <CheckCircle className="w-5 h-5" /> Generar CV
              </>
            ) : (
              <>
                Abrir Editor Vacío <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>

          {hasFile && (
            <button
              onClick={handleStartEmpty}
              className="text-neutral-400 hover:text-white transition-colors text-sm font-medium underline-offset-4 hover:underline"
            >
              Comenzar en blanco
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
