import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { formatDateRange } from './utils';

/**
 * Pensada para los filtros automáticos de candidatos (ATS): una sola columna, texto
 * plano en orden de lectura, títulos de sección estándar, sin iconos ni tablas.
 */
function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3 border-b border-black pb-0.5 text-[14px] font-bold uppercase tracking-wide">
      {children}
    </h2>
  );
}

export default function AtsTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();
  const contact = [personalInfo.email, personalInfo.phone].filter(Boolean);

  return (
    <div className="w-full min-h-full flex flex-col bg-white px-16 pt-14 pb-14 print:pb-0 text-black font-['Arial','Helvetica_Neue',Helvetica,sans-serif] text-[13.5px] leading-snug">
      <header className="text-center">
        <h1 className="text-[26px] font-bold">{personalInfo.name || 'Tu Nombre'}</h1>
        <p className="mt-0.5 text-[15px]">{personalInfo.title || 'Tu Título Profesional'}</p>
        {contact.length > 0 && <p className="mt-1">{contact.join(' | ')}</p>}
      </header>

      <div className="mt-6 flex flex-col gap-6">
        {personalInfo.summary && (
          <section>
            <SectionTitle>Resumen profesional</SectionTitle>
            <p className="leading-relaxed whitespace-pre-line">{personalInfo.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <SectionTitle>Experiencia laboral</SectionTitle>
            <div className="flex flex-col gap-4">
              {experience.map((exp) => {
                const dates = formatDateRange(exp.startDate, exp.endDate);
                return (
                  <article key={exp.id} className="cv-entry">
                    <h3 className="font-bold">
                      {[exp.position, exp.company].filter(Boolean).join(' — ')}
                    </h3>
                    {dates && <p>{dates}</p>}
                    {exp.description && (
                      <p className="cv-desc mt-1 leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <SectionTitle>Educación</SectionTitle>
            <div className="flex flex-col gap-3">
              {education.map((edu) => {
                const dates = formatDateRange(edu.startDate, edu.endDate);
                return (
                  <article key={edu.id} className="cv-entry">
                    <h3 className="font-bold">{edu.degree || edu.institution}</h3>
                    {edu.degree && edu.institution && <p>{edu.institution}</p>}
                    {dates && <p>{dates}</p>}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <SectionTitle>Habilidades</SectionTitle>
            <p className="leading-relaxed">{skills.join(', ')}</p>
          </section>
        )}
      </div>
    </div>
  );
}
