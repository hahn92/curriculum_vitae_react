import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, Email } from './parts';

/** Papel cálido en todas las páginas impresas. */
export const PRINT_BACKGROUND = '#faf7f2';

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#4d6b5c]">
      {children}
      <span className="h-px w-10 bg-[#b9c6bd]" />
    </h2>
  );
}

export default function NordicTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col bg-[#faf7f2] print:bg-transparent px-14 pt-14 pb-14 print:pb-0 text-[#2f3a35] font-['Avenir_Next','Avenir','Segoe_UI','Montserrat',system-ui,sans-serif]">
      <header className="grid grid-cols-[1fr_auto] items-end gap-10 border-b border-[#d9d3c7] pb-9">
        <div>
          <h1 className="text-[40px] font-light leading-[1.1] tracking-tight text-[#1f2924]">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.25em] text-[#4d6b5c]">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
        </div>
        <div className="max-w-[240px] text-right text-[13px] leading-6 text-[#5b665f]">
          {personalInfo.email && (
            <p>
              <Email address={personalInfo.email} />
            </p>
          )}
          {personalInfo.phone && <p>{personalInfo.phone}</p>}
        </div>
      </header>

      <div className="mt-10 cv-columns [--cv-side:190px] [--cv-gap:48px]">
        <div className="cv-side space-y-10">
          {skills.length > 0 && (
            <section>
              <SectionTitle>Habilidades</SectionTitle>
              <ul className="space-y-2 text-[13px]">
                {skills.map((skill, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#4d6b5c]" />
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <SectionTitle>Estudios</SectionTitle>
              <div className="space-y-5 text-[13px]">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry">
                    <h3 className="font-semibold leading-snug text-[#1f2924]">{edu.degree}</h3>
                    <p className="mt-0.5 text-[#5b665f]">{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[12px] text-[#636e68]"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="cv-main space-y-10">
          {personalInfo.summary && (
            <section>
              <SectionTitle>Sobre mí</SectionTitle>
              <p className="text-[14px] leading-7 whitespace-pre-line">{personalInfo.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <SectionTitle>Experiencia</SectionTitle>
              <div className="space-y-8">
                {experience.map((exp) => (
                  <article key={exp.id} className="cv-entry">
                    <h3 className="text-[15.5px] font-semibold text-[#1f2924]">{exp.position}</h3>
                    <p className="mt-0.5 text-[13px] text-[#4d6b5c]">
                      {exp.company}
                      {exp.company && (exp.startDate || exp.endDate) && (
                        <>
                          {' '}
                          <span className="mx-1 text-[#b9c6bd]">/</span>{' '}
                        </>
                      )}
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        className="text-[#636e68]"
                      />
                    </p>
                    {exp.description && (
                      <p className="cv-desc mt-3 text-[13.5px] leading-6 text-[#46524b] whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
