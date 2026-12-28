import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';
import { Mail, Phone } from 'lucide-react';

/** Papel tintado en todas las páginas impresas. */
export const PRINT_BACKGROUND = '#f8fafc';

export default function ExecutiveTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col font-serif bg-slate-50 text-slate-900 border-t-8 border-slate-900">
      {/* Header */}
      <header className="p-12 pb-8 flex flex-col gap-6">
        <div>
          <h1 className="text-4xl font-bold uppercase tracking-widest text-slate-900">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="text-xl text-slate-600 mt-2 font-medium tracking-wide">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-sans text-slate-600 border-t border-b border-slate-200 py-4">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 px-12 pb-12 print:pb-0 cv-columns [--cv-side:calc((100%-48px)*0.33333)] [--cv-gap:48px] font-sans">
        {/* Sidebar */}
        <div className="cv-side space-y-8">
          {skills.length > 0 && (
            <section>
              <h3 className="flow-root text-lg font-bold text-slate-800 uppercase tracking-widest mb-4 border-b border-slate-300 pb-2">
                Competencias
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="text-xs font-semibold text-slate-700 bg-slate-200 px-3 py-1.5 rounded-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <h3 className="flow-root text-lg font-bold text-slate-800 uppercase tracking-widest mb-4 border-b border-slate-300 pb-2">
                Educación
              </h3>
              <div className="space-y-5">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry flex flex-col gap-1">
                    <h4 className="font-bold text-sm text-slate-900">{edu.degree}</h4>
                    <span className="text-sm text-slate-700">{edu.institution}</span>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-xs font-medium text-slate-500"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Main Column */}
        <div className="cv-main space-y-8">
          {personalInfo.summary && (
            <section>
              <h3 className="flow-root text-lg font-bold text-slate-800 uppercase tracking-widest mb-4 border-b border-slate-300 pb-2">
                Resumen Ejecutivo
              </h3>
              <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h3 className="flow-root text-lg font-bold text-slate-800 uppercase tracking-widest mb-5 border-b border-slate-300 pb-2">
                Experiencia Profesional
              </h3>
              <div className="space-y-8">
                {experience.map((exp) => (
                  <div key={exp.id} className="cv-entry">
                    <div className="flex justify-between items-baseline gap-4">
                      <h4 className="min-w-0 text-base font-bold text-slate-900">{exp.position}</h4>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        aside
                        className="text-sm font-semibold text-slate-500"
                      />
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-700">{exp.company}</p>
                    {exp.description && (
                      <p className="cv-desc text-sm text-slate-600 leading-relaxed whitespace-pre-line mt-3 pb-1">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
