import { useCVStore } from '../../store/useCVStore';

export default function CompactTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="compact-template w-full min-h-full flex flex-col font-sans bg-white p-8 text-neutral-900 text-[12px] print:block print:h-auto print:min-h-0 print:overflow-visible">
      {/* Header Compacto de dos columnas */}
      <header className="flex justify-between items-start border-b-2 border-neutral-800 pb-4 mb-6">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter leading-none">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="text-sm font-bold text-neutral-500 mt-1">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
        </div>
        <div className="flex flex-col items-end gap-0.5 text-right font-medium text-neutral-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
        </div>
      </header>

      <div className="grid grid-cols-[1fr_240px] gap-8 flex-1">
        {/* Lado Izquierdo - Main */}
        <div className="flex flex-col gap-6">
          {/* Resumen */}
          {personalInfo.summary && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2">
                Resumen
              </h3>
              <p className="leading-snug text-neutral-700">{personalInfo.summary}</p>
            </section>
          )}

          {/* Experiencia */}
          {experience.length > 0 && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-3">
                Experiencia
              </h3>
              <div className="flex flex-col gap-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="flex flex-col gap-1">
                    <div className="flex justify-between font-bold">
                      <span className="text-neutral-900 uppercase">{exp.position}</span>
                      <span className="text-neutral-500 whitespace-nowrap ml-4">
                        {exp.startDate} – {exp.endDate}
                      </span>
                    </div>
                    <span className="font-semibold text-neutral-600 italic">{exp.company}</span>
                    <p className="text-neutral-600 leading-tight mt-1">{exp.description}</p>
                  </div>
                ))}
              </div>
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
              <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
                {skills.map((skill, index) => (
                  <div key={index} className="flex items-center gap-1.5">
                    <div className="w-1 h-1 bg-neutral-300 rounded-full" />
                    <span className="font-medium text-neutral-700">{skill}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Educación */}
          {education.length > 0 && (
            <section>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-3 border-b border-neutral-100 pb-1">
                Educación
              </h3>
              <div className="flex flex-col gap-3">
                {education.map((edu) => (
                  <div key={edu.id} className="flex flex-col gap-0.5">
                    <h4 className="font-bold text-neutral-900 leading-tight">{edu.degree}</h4>
                    <p className="text-[11px] font-medium text-neutral-500">{edu.institution}</p>
                    <span className="text-[10px] text-neutral-400 italic">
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
  );
}
