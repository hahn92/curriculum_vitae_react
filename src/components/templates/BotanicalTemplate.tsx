import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';

/** Papel verde muy claro en todas las páginas impresas. */
export const PRINT_BACKGROUND = '#f7f9f3';

const LEAF = 'M0 0 C 9 -13, 27 -15, 40 0 C 27 15, 9 13, 0 0 Z';

/** Rama que cae desde la esquina superior derecha: hojas a ambos lados del tallo. */
function Branch() {
  const leaves = [
    { x: 166, y: 22, angle: 100, scale: 1.05, color: '#8fae83' },
    { x: 146, y: 38, angle: -160, scale: 1.05, color: '#6f9166' },
    { x: 126, y: 54, angle: 86, scale: 1, color: '#a9c29f' },
    { x: 103, y: 66, angle: -172, scale: 0.95, color: '#8fae83' },
    { x: 80, y: 75, angle: 72, scale: 0.85, color: '#6f9166' },
    { x: 58, y: 81, angle: 176, scale: 0.8, color: '#a9c29f' },
  ];
  return (
    <svg aria-hidden viewBox="0 0 190 120" className="absolute right-0 top-0 h-[120px] w-[190px]">
      <path d="M190 0 C 160 34, 118 66, 56 82" fill="none" stroke="#6f9166" strokeWidth="2" />
      {leaves.map(({ x, y, angle, scale, color }) => (
        <path
          key={x}
          d={LEAF}
          fill={color}
          transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}
        />
      ))}
    </svg>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-2.5 text-[19px] italic text-[#3f5f38]">
      <svg aria-hidden viewBox="0 -15 40 30" className="h-3 w-4 shrink-0">
        <path d={LEAF} fill="#8fae83" />
      </svg>
      {children}
    </h2>
  );
}

export default function BotanicalTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="relative w-full min-h-full flex flex-col bg-[#f7f9f3] print:bg-transparent px-14 pt-14 pb-14 print:pb-0 text-[#3c463a] font-['Iowan_Old_Style','Palatino','Palatino_Linotype','Book_Antiqua',Georgia,serif]">
      <Branch />

      <header className="relative pr-[150px]">
        <h1 className="text-[42px] leading-[1.1] text-[#24331f]">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-2 text-[18px] italic text-[#4c7043]">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
      </header>
      {(personalInfo.email || personalInfo.phone) && (
        <p className="mt-6 flex flex-wrap gap-x-7 gap-y-1 border-y border-[#cbd8c3] py-2.5 text-[14px]">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
        </p>
      )}

      <div className="mt-9 cv-columns cv-columns-left [--cv-side:185px] [--cv-gap:44px]">
        <div className="cv-side space-y-9">
          {skills.length > 0 && (
            <section>
              <SectionTitle>Habilidades</SectionTitle>
              <ul className="space-y-1.5 text-[14px]">
                {skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <SectionTitle>Formación</SectionTitle>
              <div className="space-y-5 text-[14px]">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry">
                    <h3 className="font-bold leading-snug text-[#24331f]">{edu.degree}</h3>
                    <p>{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[13px] italic text-[#4c7043]"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="cv-main space-y-9">
          {personalInfo.summary && (
            <section>
              <SectionTitle>Sobre mí</SectionTitle>
              <p className="text-[14.5px] leading-relaxed whitespace-pre-line">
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
                    <h3 className="text-[17px] font-bold leading-snug text-[#24331f]">
                      {exp.position}
                    </h3>
                    <div className="flex justify-between items-baseline gap-4">
                      <p className="min-w-0 text-[14.5px]">{exp.company}</p>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        aside
                        className="text-[13px] italic text-[#4c7043]"
                      />
                    </div>
                    {exp.description && (
                      <p className="cv-desc mt-2 text-[14px] leading-relaxed whitespace-pre-line">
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
