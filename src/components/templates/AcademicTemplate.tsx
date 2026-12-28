import { useCVStore } from '../../store/useCVStore';
import { DateRange, InlineList } from './parts';

export default function AcademicTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col font-serif bg-white p-16 print:pb-0 text-neutral-900">
      {/* Header Académico Clásico */}
      <header className="flex flex-col items-center text-center gap-4 mb-12 border-b-2 border-neutral-900 pb-8">
        <h1 className="text-4xl font-bold uppercase tracking-widest">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="text-lg font-medium italic text-neutral-600">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {personalInfo.email && (
            <span className="border-b border-neutral-300 pb-0.5">{personalInfo.email}</span>
          )}
          {personalInfo.phone && (
            <span className="border-b border-neutral-300 pb-0.5">{personalInfo.phone}</span>
          )}
        </div>
      </header>

      <div className="space-y-10">
        {/* Resumen Executivo */}
        {personalInfo.summary && (
          <section>
            <h3 className="text-sm font-bold uppercase tracking-widest border-b border-neutral-200 mb-4 pb-1">
              Perfil Profesional
            </h3>
            <p className="text-[15px] leading-relaxed text-neutral-800 text-justify whitespace-pre-line">
              {personalInfo.summary}
            </p>
          </section>
        )}

        {/* Educación - Prioritaria en el mundo académico */}
        {education.length > 0 && (
          <section>
            <h3 className="text-sm font-bold uppercase tracking-widest border-b border-neutral-200 mb-6 pb-1">
              Formación Académica
            </h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="cv-entry grid grid-cols-[150px_1fr] gap-6">
                  <span className="text-[13px] font-bold text-neutral-500 italic">
                    <DateRange start={edu.startDate} end={edu.endDate} />
                  </span>
                  <div className="flex flex-col">
                    <h4 className="text-base font-bold text-neutral-900">{edu.degree}</h4>
                    <p className="text-sm font-medium text-neutral-600">{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experiencia */}
        {experience.length > 0 && (
          <section>
            <h3 className="text-sm font-bold uppercase tracking-widest border-b border-neutral-200 mb-6 pb-1">
              Experiencia Relevante
            </h3>
            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.id} className="cv-entry grid grid-cols-[150px_1fr] gap-6">
                  <span className="text-[13px] font-bold text-neutral-500 italic">
                    <DateRange start={exp.startDate} end={exp.endDate} />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-base font-bold text-neutral-900 leading-tight">
                      {exp.position}
                    </h4>
                    <p className="text-sm font-bold uppercase tracking-tight text-neutral-700">
                      {exp.company}
                    </p>
                    {exp.description && (
                      <p className="cv-desc text-[14px] leading-relaxed text-neutral-700 whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Habilidades y Competencias */}
        {skills.length > 0 && (
          <section>
            <h3 className="text-sm font-bold uppercase tracking-widest border-b border-neutral-200 mb-4 pb-1">
              Habilidades y Especialidades
            </h3>
            <p className="text-sm leading-relaxed text-neutral-800">
              <InlineList items={skills} separator="•" keepTogether />
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
