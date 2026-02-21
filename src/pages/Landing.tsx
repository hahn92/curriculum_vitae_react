import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ArrowRight, Upload, CheckCircle, Loader2, X } from 'lucide-react';
import { parseLinkedInExport } from '../services/linkedInExportParser';
import { useCVStore } from '../store/useCVStore';

const ACCEPTED_FILES = ['Profile', 'Positions', 'Education', 'Skills'];

export default function Landing() {
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const addFiles = useCallback((newFiles: FileList | File[]) => {
        setError(null);
        const csvFiles = Array.from(newFiles).filter(f => f.name.endsWith('.csv'));
        if (csvFiles.length === 0) {
            setError('Solo se aceptan archivos .csv del Export de LinkedIn.');
            return;
        }
        setSelectedFiles(prev => {
            const existing = prev.map(f => f.name);
            const unique = csvFiles.filter(f => !existing.includes(f.name));
            return [...prev, ...unique];
        });
    }, []);

    const removeFile = (name: string) =>
        setSelectedFiles(prev => prev.filter(f => f.name !== name));

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        addFiles(e.dataTransfer.files);
    }, [addFiles]);

    const handleGenerate = async () => {
        if (selectedFiles.length === 0) {
            navigate('/editor');
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            await parseLinkedInExport(selectedFiles);
            navigate('/editor');
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Error al procesar los archivos.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleStartEmpty = () => {
        useCVStore.getState().setPersonalInfo({ name: '', title: '', email: '', phone: '', summary: '' });
        navigate('/editor');
    };

    const getFileIcon = (fileName: string) => {
        if (fileName.toLowerCase().includes('profile')) return '👤';
        if (fileName.toLowerCase().includes('position')) return '💼';
        if (fileName.toLowerCase().includes('education')) return '🎓';
        if (fileName.toLowerCase().includes('skill')) return '⚡';
        return '📄';
    };

    return (
        <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-6">
            <div className="max-w-2xl w-full space-y-10">

                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="flex justify-center">
                        <div className="p-4 bg-indigo-500/10 rounded-full">
                            <FileText className="w-14 h-14 text-indigo-400" />
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                        Genera tu CV desde<br />
                        <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            LinkedIn Export
                        </span>
                    </h1>
                    <p className="text-neutral-400 text-lg max-w-lg mx-auto">
                        Sube los archivos CSV de tu descarga de LinkedIn para que rellenemos tu CV automáticamente. <strong className="text-white">Gratis.</strong> <strong className="text-white">Sin APIs.</strong> <strong className="text-white">100% local.</strong>
                    </p>
                </div>

                {/* Instrucciones */}
                <div className="bg-neutral-800/50 border border-neutral-700/50 rounded-2xl p-5 space-y-3">
                    <p className="text-sm font-semibold text-neutral-300 flex items-center gap-2">
                        <span className="text-indigo-400">📋</span> Cómo obtener tu Export de LinkedIn:
                    </p>
                    <ol className="text-sm text-neutral-400 space-y-1.5 pl-2 list-none">
                        <li><span className="text-neutral-500 mr-2">1.</span>Ve a <strong className="text-neutral-200">LinkedIn → Configuración → Privacidad de datos</strong></li>
                        <li><span className="text-neutral-500 mr-2">2.</span>Haz clic en <strong className="text-neutral-200">"Obtener una copia de tus datos"</strong></li>
                        <li><span className="text-neutral-500 mr-2">3.</span>Selecciona <strong className="text-neutral-200">Profile, Positions, Education, Skills</strong></li>
                        <li><span className="text-neutral-500 mr-2">4.</span>Espera el email de LinkedIn (~10 min) y descarga el ZIP</li>
                        <li><span className="text-neutral-500 mr-2">5.</span>Sube los archivos .csv a continuación ↓</li>
                    </ol>
                </div>

                {/* Drop Zone */}
                <div
                    onDrop={handleDrop}
                    onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    className={`relative border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer
            ${isDragging
                            ? 'border-indigo-400 bg-indigo-500/10'
                            : 'border-neutral-700 hover:border-neutral-500 hover:bg-neutral-800/30'
                        }`}
                    onClick={() => document.getElementById('fileInput')?.click()}
                >
                    <input
                        id="fileInput"
                        type="file"
                        accept=".csv"
                        multiple
                        className="hidden"
                        onChange={e => e.target.files && addFiles(e.target.files)}
                    />
                    <Upload className={`w-10 h-10 mx-auto mb-3 transition-colors ${isDragging ? 'text-indigo-400' : 'text-neutral-500'}`} />
                    <p className="font-semibold text-neutral-300 mb-1">
                        {isDragging ? '¡Suelta aquí!' : 'Arrastra los CSVs aquí o haz clic para seleccionar'}
                    </p>
                    <p className="text-sm text-neutral-500">
                        Archivos recomendados: {ACCEPTED_FILES.join(', ')}.csv
                    </p>
                </div>

                {/* Lista de archivos seleccionados */}
                {selectedFiles.length > 0 && (
                    <div className="space-y-2">
                        <p className="text-sm font-semibold text-neutral-400 uppercase tracking-wider">Archivos cargados</p>
                        <div className="flex flex-col gap-2">
                            {selectedFiles.map(file => (
                                <div key={file.name} className="flex items-center justify-between bg-neutral-800 rounded-xl px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <span>{getFileIcon(file.name)}</span>
                                        <div>
                                            <p className="text-sm font-medium text-white">{file.name}</p>
                                            <p className="text-xs text-neutral-500">{(file.size / 1024).toFixed(1)} KB</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="w-5 h-5 text-green-500" />
                                        <button onClick={(e) => { e.stopPropagation(); removeFile(file.name); }} className="p-1 text-neutral-500 hover:text-red-400 transition-colors">
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm font-medium">
                        {error}
                    </div>
                )}

                {/* Botones de acción */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 transition-all rounded-xl font-semibold text-lg inline-flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-1 disabled:hover:translate-y-0"
                    >
                        {isLoading ? (
                            <><Loader2 className="w-5 h-5 animate-spin" /> Procesando...</>
                        ) : selectedFiles.length > 0 ? (
                            <><CheckCircle className="w-5 h-5" /> Generar CV con {selectedFiles.length} archivo{selectedFiles.length > 1 ? 's' : ''}</>
                        ) : (
                            <>Abrir Editor Vacío <ArrowRight className="w-5 h-5" /></>
                        )}
                    </button>

                    {selectedFiles.length > 0 && (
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
