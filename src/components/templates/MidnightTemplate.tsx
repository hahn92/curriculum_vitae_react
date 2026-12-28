import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, Email } from './parts';

/** Azul noche en todas las páginas impresas. */
export const PRINT_BACKGROUND = '#0f1729';

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 text-[12px] font-semibold uppercase tracking-[0.3em] text-[#f0c674]">
      {children}
    </h2>
  );
}

export default function MidnightTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col bg-[#0f1729] print:bg-transparent px-14 pt-14 pb-14 print:pb-0 text-[#c3cbdc] font-['Avenir_Next','Avenir','Segoe_UI','Montserrat',system-ui,sans-serif]">
      <header>
        <h1 className="font-['Didot','Bodoni_72','Bodoni_MT','Playfair_Display',Georgia,serif] text-[50px] leading-[1.08] text-white">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-3 text-[17px] text-[#f0c674]">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
        {(personalInfo.email || personalInfo.phone) && (
          <p className="mt-4 flex flex-wrap gap-x-7 gap-y-1 text-[13.5px]">
            {personalInfo.email && (
              <span>
                <Email address={personalInfo.email} />
              </span>
            )}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
          </p>
        )}
        <div className="mt-8 h-px bg-gradient-to-r from-[#f0c674] to-[#2b3856]" />
      </header>

      <div className="mt-9 cv-columns [--cv-side:190px] [--cv-gap:44px]">
        <div className="cv-side space-y-10">
          {skills.length > 0 && (
            <section>
              <SectionTitle>Habilidades</SectionTitle>
              <ul className="text-[13.5px]">
                {skills.map((skill, index) => (
                  <li key={index} className="border-b border-[#2b3856] py-1.5 first:pt-0">
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <SectionTitle>Formación</SectionTitle>
              <div className="space-y-5 text-[13.5px]">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry">
                    <h3 className="font-semibold leading-snug text-white">{edu.degree}</h3>
                    <p className="mt-0.5">{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[12.5px] text-[#93a0bb]"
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
              <SectionTitle>Perfil</SectionTitle>
              <p className="text-[14.5px] leading-relaxed whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <SectionTitle>Experiencia</SectionTitle>
              <div className="space-y-7">
                {experience.map((exp) => (
                  <article key={exp.id} className="cv-entry">
                    <h3 className="text-[16.5px] font-semibold leading-snug text-white">
                      {exp.position}
                    </h3>
                    <div className="mt-0.5 flex justify-between items-baseline gap-4">
                      <p className="min-w-0 text-[14px] text-[#f0c674]">{exp.company}</p>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        aside
                        className="text-[12.5px] text-[#93a0bb]"
                      />
                    </div>
                    {exp.description && (
                      <p className="cv-desc mt-2 text-[13.5px] leading-relaxed whitespace-pre-line">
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
