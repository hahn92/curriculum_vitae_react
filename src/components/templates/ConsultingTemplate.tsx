import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, InlineList } from './parts';

/**
 * Formato de banca y consultoría: una columna densa en Times, con la empresa por delante
 * del cargo y las fechas alineadas a la derecha.
 */
function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-2.5 border-b border-black text-[14px] font-bold uppercase tracking-[0.06em]">
      {children}
    </h2>
  );
}

export default function ConsultingTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();
  const contact = [personalInfo.email, personalInfo.phone].filter(Boolean);

  return (
    <div className="w-full min-h-full flex flex-col bg-white px-14 pt-12 pb-12 print:pb-0 text-black font-['Times_New_Roman',Times,'Liberation_Serif',serif] text-[14px] leading-[1.35]">
      <header className="text-center">
        <h1 className="text-[28px] font-bold leading-tight">{personalInfo.name || 'Tu Nombre'}</h1>
        <p className="mt-0.5 text-[15.5px]">{personalInfo.title || 'Tu Título Profesional'}</p>
        {contact.length > 0 && (
          <p className="mt-0.5">
            <InlineList items={contact} separator="|" />
          </p>
        )}
      </header>

      <div className="mt-5 space-y-5">
        {personalInfo.summary && (
          <section>
            <SectionTitle>Perfil</SectionTitle>
            <p className="text-justify whitespace-pre-line">{personalInfo.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <SectionTitle>Experiencia profesional</SectionTitle>
            <div className="space-y-3.5">
              {experience.map((exp) => (
                <article key={exp.id} className="cv-entry">
                  <div className="flex justify-between items-baseline gap-6">
                    <div className="min-w-0">
                      <p className="font-bold">{exp.company}</p>
                      <h3 className="italic">{exp.position}</h3>
                    </div>
                    <DateRange start={exp.startDate} end={exp.endDate} aside />
                  </div>
                  {exp.description && (
                    <p className="cv-desc mt-1 pl-4 whitespace-pre-line">{exp.description}</p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <SectionTitle>Formación académica</SectionTitle>
            <div className="space-y-2.5">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="cv-entry flex justify-between items-baseline gap-6"
                >
                  <div className="min-w-0">
                    <p className="font-bold">{edu.institution}</p>
                    <h3 className="italic">{edu.degree}</h3>
                  </div>
                  <DateRange start={edu.startDate} end={edu.endDate} aside />
                </article>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <SectionTitle>Competencias</SectionTitle>
            <p>
              <InlineList items={skills} separator="·" keepTogether />
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
