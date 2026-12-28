import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, InlineList } from './parts';

/** Papel marfil en todas las páginas impresas. */
export const PRINT_BACKGROUND = '#fcf9f2';

/** Abanico art déco: arcos concéntricos y radios. */
function Fan() {
  const rays = [-60, -40, -20, 0, 20, 40, 60];
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 62"
      className="mx-auto h-[62px] w-[120px]"
      fill="none"
      stroke="#b08d3c"
      strokeWidth="1.5"
    >
      {[56, 44, 14].map((r) => (
        <path key={r} d={`M ${60 - r} 60 A ${r} ${r} 0 0 1 ${60 + r} 60`} />
      ))}
      {rays.map((angle) => (
        <line key={angle} x1="60" y1="46" x2="60" y2="16" transform={`rotate(${angle} 60 60)`} />
      ))}
      <line x1="0" y1="60" x2="120" y2="60" />
    </svg>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center justify-center gap-4 text-[14px] uppercase tracking-[0.3em] text-[#1c1b19]">
      <span className="h-[5px] w-14 border-y border-[#b08d3c]" />
      <span className="mr-[-0.3em]">{children}</span>
      <span className="h-[5px] w-14 border-y border-[#b08d3c]" />
    </h2>
  );
}

export default function DecoTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();
  const contact = [personalInfo.email, personalInfo.phone].filter(Boolean);

  return (
    <div className="w-full min-h-full flex flex-col bg-[#fcf9f2] print:bg-transparent px-16 pt-10 pb-14 print:pb-0 text-[#45423b] font-['Futura','Century_Gothic','Avenir_Next','Trebuchet_MS',sans-serif]">
      <header className="text-center">
        <Fan />
        <h1 className="mt-5 text-[36px] uppercase leading-tight tracking-[0.16em] text-[#1c1b19]">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-2 text-[14px] uppercase tracking-[0.2em] text-[#80621b]">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
        {contact.length > 0 && (
          <p className="mt-3 text-[13px]">
            <InlineList
              items={contact}
              separator="◆"
              separatorClassName="text-[8px] text-[#80621b]"
            />
          </p>
        )}
        <div className="mt-6 h-[7px] border-y-2 border-[#1c1b19]" />
      </header>

      <div className="mt-9 space-y-9">
        {personalInfo.summary && (
          <section>
            <SectionTitle>Perfil</SectionTitle>
            <p className="text-center text-[14.5px] leading-relaxed whitespace-pre-line">
              {personalInfo.summary}
            </p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <SectionTitle>Experiencia</SectionTitle>
            <div className="space-y-6">
              {experience.map((exp) => (
                <article key={exp.id} className="cv-entry">
                  <div className="flex justify-between items-baseline gap-6">
                    <h3 className="min-w-0 text-[16px] font-bold text-[#1c1b19]">{exp.position}</h3>
                    <DateRange
                      start={exp.startDate}
                      end={exp.endDate}
                      aside
                      className="text-[13px] text-[#80621b]"
                    />
                  </div>
                  <p className="text-[13px] uppercase tracking-[0.12em] text-[#80621b]">
                    {exp.company}
                  </p>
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

        {education.length > 0 && (
          <section>
            <SectionTitle>Formación</SectionTitle>
            <div className="space-y-4 text-center">
              {education.map((edu) => (
                <article key={edu.id} className="cv-entry">
                  <h3 className="text-[15px] font-bold text-[#1c1b19]">{edu.degree}</h3>
                  <p className="text-[13.5px]">{edu.institution}</p>
                  <DateRange
                    start={edu.startDate}
                    end={edu.endDate}
                    className="text-[13px] text-[#80621b]"
                  />
                </article>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <SectionTitle>Habilidades</SectionTitle>
            <p className="text-center text-[14px] leading-loose">
              <InlineList
                items={skills}
                separator="◆"
                separatorClassName="text-[8px] text-[#80621b]"
                keepTogether
              />
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
