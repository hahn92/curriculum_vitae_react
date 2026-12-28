import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, InlineList } from './parts';

/** Papel crema en todas las páginas impresas. */
export const PRINT_BACKGROUND = '#fbf6e9';

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 text-[15px] font-bold uppercase tracking-[0.12em] text-[#8c2f1b]">
      <span className="border-b-2 border-[#8c2f1b] pb-0.5">{children}</span>
    </h2>
  );
}

/** Línea de puntos entre el título y las fechas, como en un índice. */
function Leader() {
  return <span className="min-w-4 flex-1 border-b-2 border-dotted border-[#b3a88f]" />;
}

export default function TypewriterTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();
  const contact = [personalInfo.email, personalInfo.phone].filter(Boolean);

  return (
    <div className="w-full min-h-full flex flex-col bg-[#fbf6e9] print:bg-transparent px-16 pt-14 pb-14 print:pb-0 text-[#33302a] font-['American_Typewriter','Courier_Prime','Rockwell','Courier_New',monospace] text-[14px] leading-relaxed">
      <header>
        <h1 className="text-[36px] font-bold leading-tight text-[#1f1d19]">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-1 text-[17px]">{personalInfo.title || 'Tu Título Profesional'}</p>
        {contact.length > 0 && (
          <p className="mt-3 text-[13.5px]">
            <InlineList items={contact} separator="/" separatorClassName="text-[#8c2f1b]" />
          </p>
        )}
        <div className="mt-6 border-t-2 border-dashed border-[#b3a88f]" />
      </header>

      <div className="mt-7 space-y-8">
        {personalInfo.summary && (
          <section>
            <SectionTitle>Perfil</SectionTitle>
            <p className="whitespace-pre-line">{personalInfo.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <SectionTitle>Experiencia</SectionTitle>
            <div className="space-y-6">
              {experience.map((exp) => (
                <article key={exp.id} className="cv-entry">
                  <div className="flex items-baseline gap-3">
                    <h3 className="min-w-0 text-[15.5px] font-bold leading-snug text-[#1f1d19]">
                      {exp.position}
                    </h3>
                    {exp.position && (exp.startDate || exp.endDate) && <Leader />}
                    <DateRange
                      start={exp.startDate}
                      end={exp.endDate}
                      aside
                      className="text-[13px]"
                    />
                  </div>
                  <p>{exp.company}</p>
                  {exp.description && (
                    <p className="cv-desc mt-2 text-[13.5px] whitespace-pre-line">
                      {exp.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <SectionTitle>Estudios</SectionTitle>
            <div className="space-y-4">
              {education.map((edu) => (
                <article key={edu.id} className="cv-entry">
                  <div className="flex items-baseline gap-3">
                    <h3 className="min-w-0 font-bold leading-snug text-[#1f1d19]">{edu.degree}</h3>
                    {edu.degree && (edu.startDate || edu.endDate) && <Leader />}
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      aside
                      className="text-[13px]"
                    />
                  </div>
                  <p>{edu.institution}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <SectionTitle>Habilidades</SectionTitle>
            <p>
              <InlineList
                items={skills}
                separator="/"
                separatorClassName="text-[#8c2f1b]"
                keepTogether
              />
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
