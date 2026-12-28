import { useCVStore } from '../../store/useCVStore';
import { DateRange, Email } from './parts';

export default function CompactTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col font-sans bg-white p-8 print:pb-0 text-neutral-900 text-[12px]">
      {/* Header Compacto de dos columnas */}
      <header className="flex justify-between items-start gap-6 border-b-2 border-neutral-800 pb-4 mb-6">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter leading-none">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="text-sm font-bold text-neutral-500 mt-1">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
        </div>
        <div className="flex flex-col items-end gap-0.5 text-right font-medium text-neutral-600 max-w-[45%]">
          {personalInfo.email && (
            <span>
              <Email address={personalInfo.email} />
            </span>
          )}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
        </div>
      </header>

      <div className="cv-columns [--cv-side:240px] [--cv-gap:32px] flex-1">
        {/* Lado Derecho - Aside */}
        <div className="cv-side space-y-6">
          {/* Habilidades */}
          {skills.length > 0 && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-3 border-b border-neutral-100 pb-1">
                Habilidades
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                {skills.map((skill, index) => (
                  <li key={index} className="flex items-center gap-1.5">
                    <div className="h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                    <span className="font-medium text-neutral-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Educación */}
          {education.length > 0 && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-3 border-b border-neutral-100 pb-1">
                Educación
              </h3>
              <ul className="space-y-3">
                {education.map((edu) => (
                  <li key={edu.id} className="cv-entry flex flex-col gap-0.5">
                    <h4 className="font-bold text-neutral-900 leading-tight">{edu.degree}</h4>
                    <p className="text-[11px] font-medium text-neutral-500">{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[10px] text-neutral-500 italic"
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Lado Izquierdo - Main */}
        <div className="cv-main space-y-6">
          {/* Resumen */}
          {personalInfo.summary && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-2">
                Resumen
              </h3>
              <p className="leading-snug text-neutral-700 whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {/* Experiencia */}
          {experience.length > 0 && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-3">
                Experiencia
              </h3>
              <ul className="space-y-4">
                {experience.map((exp) => (
                  <li key={exp.id} className="cv-entry">
                    <div className="flex justify-between gap-4 font-bold">
                      <h4 className="min-w-0 text-neutral-900 uppercase">{exp.position}</h4>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        aside
                        className="text-neutral-500"
                      />
                    </div>
                    <p className="mt-1 font-semibold text-neutral-600 italic">{exp.company}</p>
                    {exp.description && (
                      <p className="cv-desc text-neutral-600 leading-snug mt-2 whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
