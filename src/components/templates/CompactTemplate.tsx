import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';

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
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
        </div>
      </header>

      <div className="grid grid-cols-[1fr_240px] gap-8 flex-1 items-start">
        {/* Lado Izquierdo - Main */}
        <div className="flex flex-col gap-6">
          {/* Resumen */}
          {personalInfo.summary && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2">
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
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-3">
                Experiencia
              </h3>
              <ul className="flex flex-col gap-4">
                {experience.map((exp) => (
                  <li key={exp.id} className="cv-entry flex flex-col gap-1">
                    <div className="flex justify-between font-bold">
                      <span className="text-neutral-900 uppercase">{exp.position}</span>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        className="text-neutral-500 ml-4"
                      />
                    </div>
                    <span className="font-semibold text-neutral-600 italic">{exp.company}</span>
                    {exp.description && (
                      <p className="cv-desc text-neutral-600 leading-snug mt-1 whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Lado Derecho - Aside */}
        <div className="flex flex-col gap-6">
          {/* Habilidades */}
          {skills.length > 0 && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-3 border-b border-neutral-100 pb-1">
                Habilidades
              </h3>
              <ul className="grid grid-cols-2 gap-y-1.5 gap-x-4">
                {skills.map((skill, index) => (
                  <li key={index} className="flex items-center gap-1.5">
                    <div className="w-1 h-1 bg-neutral-300 rounded-full" />
                    <span className="font-medium text-neutral-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Educación */}
          {education.length > 0 && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-3 border-b border-neutral-100 pb-1">
                Educación
              </h3>
              <ul className="flex flex-col gap-3">
                {education.map((edu) => (
                  <li key={edu.id} className="cv-entry flex flex-col gap-0.5">
                    <h4 className="font-bold text-neutral-900 leading-tight">{edu.degree}</h4>
                    <p className="text-[11px] font-medium text-neutral-500">{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[10px] text-neutral-400 italic"
                    />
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
