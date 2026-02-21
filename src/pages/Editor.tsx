import { useCVStore } from '../store/useCVStore';
import EditorForm from '../components/EditorForm';
import { Mail, Phone, Download, Loader2 } from 'lucide-react';
import { usePdfDownload } from '../hooks/usePdfDownload';

export default function Editor() {
    const { personalInfo, experience, education, skills } = useCVStore();

    const candidateName = personalInfo.name
        ? personalInfo.name.replace(/\s+/g, '_').toLowerCase()
        : 'mi_cv';
    const { download, isGenerating } = usePdfDownload(`CV_${candidateName}.pdf`);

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
                className="flex-1 overflow-y-auto flex items-start justify-center py-4 relative"
            >
                {/* A4 Paper */}
                <div
                    id="cv-preview"
                    className="w-full max-w-[210mm] min-h-[297mm] shadow-2xl bg-white text-neutral-900 rounded-sm overflow-hidden flex flex-col font-sans mb-24"
                >
                    {/* Header */}
                    <header className="bg-neutral-900 text-white p-10 flex flex-col gap-4">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
                                {personalInfo.name || 'Tu Nombre'}
                            </h1>
                            <p className="text-xl text-indigo-400 mt-1 font-medium tracking-wide">
                                {personalInfo.title || 'Tu Título Profesional'}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-6 mt-2 text-sm text-neutral-400">
                            {personalInfo.email && (
                                <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4" /><span>{personalInfo.email}</span>
                                </div>
                            )}
                            {personalInfo.phone && (
                                <div className="flex items-center gap-2">
                                    <Phone className="w-4 h-4" /><span>{personalInfo.phone}</span>
                                </div>
                            )}
                        </div>
                    </header>

                    {/* Body - 2 columnas */}
                    <div className="flex-1 p-10 grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-10">

                        {/* Columna Principal */}
                        <div className="flex flex-col gap-8">
                            {personalInfo.summary && (
                                <section>
                                    <h3 className="text-lg font-bold text-neutral-900 uppercase tracking-widest mb-3 border-b-2 border-neutral-200 pb-2">
                                        Perfil Profesional
                                    </h3>
                                    <p className="text-neutral-700 leading-relaxed text-sm text-justify whitespace-pre-wrap">
                                        {personalInfo.summary}
                                    </p>
                                </section>
                            )}

                            {experience.length > 0 && (
                                <section>
                                    <h3 className="text-lg font-bold text-neutral-900 uppercase tracking-widest mb-4 border-b-2 border-neutral-200 pb-2">
                                        Experiencia
                                    </h3>
                                    <div className="flex flex-col gap-6">
                                        {experience.map((exp) => (
                                            <div key={exp.id} className="flex flex-col gap-1">
                                                <div className="flex justify-between items-baseline">
                                                    <h4 className="font-bold text-neutral-900">{exp.position}</h4>
                                                    <span className="text-xs font-semibold text-neutral-500 ml-2 shrink-0">
                                                        {exp.startDate} – {exp.endDate}
                                                    </span>
                                                </div>
                                                <span className="text-sm font-medium text-indigo-600 pb-1">{exp.company}</span>
                                                {exp.description && (
                                                    <p className="text-sm text-neutral-600 leading-relaxed whitespace-pre-wrap">
                                                        {exp.description}
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>

                        {/* Columna Secundaria */}
                        <div className="flex flex-col gap-8">
                            {skills.length > 0 && (
                                <section>
                                    <h3 className="text-lg font-bold text-neutral-900 uppercase tracking-widest mb-4 border-b-2 border-neutral-200 pb-2">
                                        Habilidades
                                    </h3>
                                    <div className="flex flex-col gap-2">
                                        {skills.map((skill, index) => (
                                            <span key={index} className="text-sm font-medium text-neutral-700 bg-neutral-100 px-3 py-1.5 rounded-md">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {education.length > 0 && (
                                <section>
                                    <h3 className="text-lg font-bold text-neutral-900 uppercase tracking-widest mb-4 border-b-2 border-neutral-200 pb-2">
                                        Educación
                                    </h3>
                                    <div className="flex flex-col gap-5">
                                        {education.map((edu) => (
                                            <div key={edu.id} className="flex flex-col gap-0.5">
                                                <h4 className="font-bold text-sm text-neutral-900 leading-snug">{edu.degree}</h4>
                                                <span className="text-sm text-indigo-600 mt-1">{edu.institution}</span>
                                                <span className="text-xs font-medium text-neutral-500 mt-0.5">
                                                    {edu.startDate} – {edu.endDate}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>

                    </div>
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
