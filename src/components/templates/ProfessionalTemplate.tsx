import { useCVStore } from '../../store/useCVStore';
import { DateRange, Email } from './parts';

const SIDEBAR_WIDTH = 280;

/**
 * Fondo de cada página impresa: la franja de la barra lateral, con su mismo ancho.
 * Va en px de página: Chrome pinta este fondo sin la escala de impresión (ver index.css). */
export const PRINT_BACKGROUND = `linear-gradient(to right, #0f172a ${SIDEBAR_WIDTH}px, #ffffff 0)`;

export default function ProfessionalTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex font-sans text-slate-800">
      {/* Sidebar Coloreado */}
      <aside
        style={{ width: SIDEBAR_WIDTH }}
        className="bg-slate-900 print:bg-transparent text-slate-100 space-y-8 p-8 print:pb-0 shrink-0"
      >
        {(personalInfo.email || personalInfo.phone) && (
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-700 pb-2">
              Contacto
            </h3>
            <div className="flex flex-col gap-4 text-xs font-medium">
              {personalInfo.email && (
                <div className="flex flex-col gap-1">
                  <span className="text-slate-400 uppercase tracking-wide text-[10px]">Email</span>
                  <span>
                    <Email address={personalInfo.email} />
                  </span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex flex-col gap-1">
                  <span className="text-slate-400 uppercase tracking-wide text-[10px]">
                    Teléfono
                  </span>
                  <span>{personalInfo.phone}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {skills.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-700 pb-2">
              Habilidades
            </h3>
            <ul className="space-y-2.5">
              {skills.map((skill, index) => (
                <li key={index} className="text-sm flex items-start gap-2">
                  <div className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 bg-white print:bg-transparent p-12 print:pb-0 space-y-10">
        <header>
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="text-2xl font-semibold text-sky-700 mt-2">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
          {personalInfo.summary && (
            <p className="text-sm text-slate-600 leading-relaxed mt-6 italic border-l-4 border-slate-100 pl-4 py-1 whitespace-pre-line">
              {personalInfo.summary}
            </p>
          )}
        </header>

        {experience.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest flex items-center gap-4">
              Experiencia Laboral
              <div className="flex-1 h-px bg-slate-100" />
            </h2>
            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.id} className="cv-entry flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-4">
                    <h4 className="min-w-0 text-lg font-bold text-slate-800">{exp.position}</h4>
                    <DateRange
                      start={exp.startDate}
                      end={exp.endDate}
                      aside
                      className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700"
                    />
                  </div>
                  <p className="text-base font-bold text-slate-500">{exp.company}</p>
                  {exp.description && (
                    <p className="cv-desc text-[13px] text-slate-600 leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest flex items-center gap-4">
              Educación
              <div className="flex-1 h-px bg-slate-100" />
            </h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="cv-entry flex items-start gap-6">
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <h4 className="text-base font-bold text-slate-800">{edu.degree}</h4>
                    <span className="text-sm font-medium text-slate-500">{edu.institution}</span>
                  </div>
                  <DateRange
                    start={edu.startDate}
                    end={edu.endDate}
                    aside
                    className="mt-1 text-xs font-bold text-slate-500"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
