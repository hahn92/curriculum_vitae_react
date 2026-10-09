import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, InlineList } from './parts';

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 border-b border-neutral-900 pb-1 font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-red-700">
      {children}
    </h2>
  );
}

export default function EditorialTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();
  const contact = [personalInfo.email, personalInfo.phone].filter(Boolean);

  return (
    <div className="w-full min-h-full flex flex-col bg-white px-14 pt-11 pb-12 print:pb-0 text-neutral-800 font-['Georgia','Cambria','Times_New_Roman',serif]">
      {/* Cabecera tipo cabecera de revista */}
      <header className="border-t-[6px] border-neutral-900 pt-4">
        <div className="flex justify-between items-baseline gap-8 font-sans text-[12px] text-neutral-500">
          <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.25em] text-red-700">
            Curriculum Vitae
          </span>
          {contact.length > 0 && (
            <span className="flex flex-wrap justify-end gap-x-4 text-right">
              {contact.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </span>
          )}
        </div>
        <h1 className="mt-3 font-['Didot','Bodoni_72','Bodoni_MT','Playfair_Display',Georgia,serif] text-[54px] leading-[1.02] text-neutral-950">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-2 text-[18px] italic text-neutral-600">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
        <div className="mt-5 border-b-[3px] border-double border-neutral-900" />
      </header>

      <div className="mt-7 flex flex-col gap-8">
        {personalInfo.summary && (
          <p className="text-[15px] leading-relaxed text-justify whitespace-pre-line first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-['Didot','Bodoni_72',Georgia,serif] first-letter:text-[58px] first-letter:leading-[0.8] first-letter:text-red-700">
            {personalInfo.summary}
          </p>
        )}

        {experience.length > 0 && (
          <section>
            <SectionTitle>Experiencia</SectionTitle>
            {/* Dos columnas de texto, como un artículo */}
            <div className="columns-2 gap-10 [column-rule:1px_solid_#e5e5e5]">
              {experience.map((exp) => (
                <article key={exp.id} className="cv-entry mb-6">
                  <h3 className="text-[16.5px] font-bold leading-snug text-neutral-950">
                    {exp.position}
                  </h3>
                  <p className="font-sans text-[12px] font-semibold uppercase tracking-wider text-neutral-500">
                    {exp.company}
                    {exp.company && (exp.startDate || exp.endDate) && (
                      <>
                        {' '}
                        <span className="mx-0.5 text-red-700">/</span>{' '}
                      </>
                    )}
                    <DateRange start={exp.startDate} end={exp.endDate} className="text-red-700" />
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

        {(education.length > 0 || skills.length > 0) && (
          <div className="grid grid-cols-2 gap-10 items-start">
            {education.length > 0 && (
              <section>
                <SectionTitle>Formación</SectionTitle>
                <div className="flex flex-col gap-4 text-[13.5px]">
                  {education.map((edu) => (
                    <div key={edu.id} className="cv-entry">
                      <h3 className="text-[15px] font-bold leading-snug text-neutral-950">
                        {edu.degree}
                      </h3>
                      <p className="italic">{edu.institution}</p>
                      <DateRange
                        start={edu.startDate}
                        end={edu.endDate}
                        className="font-sans text-[12px] text-neutral-500"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {skills.length > 0 && (
              <section>
                <SectionTitle>Competencias</SectionTitle>
                <p className="text-[13.5px] leading-relaxed">
                  <InlineList
                    items={skills}
                    separator="/"
                    separatorClassName="text-red-700"
                    keepTogether
                  />
                </p>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
