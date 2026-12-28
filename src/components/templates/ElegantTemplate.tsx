import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, InlineList } from './parts';

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-4 mb-5 text-[12px] uppercase tracking-[0.35em] text-rose-900">
      <span className="flex-1 h-px bg-stone-300" />
      {children}
      <span className="flex-1 h-px bg-stone-300" />
    </h2>
  );
}

export default function ElegantTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();
  const contact = [personalInfo.email, personalInfo.phone].filter(Boolean);

  return (
    <div className="w-full min-h-full flex flex-col bg-white px-16 pt-14 pb-14 print:pb-0 text-stone-800 font-['Hoefler_Text','Garamond','Baskerville','Palatino_Linotype','Book_Antiqua',Georgia,serif]">
      {/* Cabecera centrada con doble filete */}
      <header className="text-center">
        <h1 className="text-[38px] leading-tight uppercase tracking-[0.14em] text-stone-900">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-2 text-[17px] italic text-rose-900">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
        {contact.length > 0 && (
          <p className="mt-3 text-[13px] tracking-wide text-stone-600">
            <InlineList items={contact} separator="·" separatorClassName="mx-1 text-rose-900" />
          </p>
        )}
        <div className="mt-7 border-t-[3px] border-double border-stone-400" />
      </header>

      <div className="mt-9 space-y-9">
        {personalInfo.summary && (
          <section>
            <SectionTitle>Perfil</SectionTitle>
            <p className="text-[14.5px] leading-relaxed text-justify whitespace-pre-line">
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
                    <h3 className="min-w-0 text-[16.5px] font-semibold text-stone-900">
                      {exp.position}
                    </h3>
                    <DateRange
                      start={exp.startDate}
                      end={exp.endDate}
                      aside
                      className="text-[13px] italic text-stone-500"
                    />
                  </div>
                  <p className="text-[14.5px] italic text-rose-900">{exp.company}</p>
                  {exp.description && (
                    <p className="cv-desc mt-2 text-[14px] leading-relaxed text-stone-700 whitespace-pre-line">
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
            <div className="space-y-4">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="cv-entry flex justify-between items-baseline gap-6"
                >
                  <div>
                    <h3 className="text-[16px] font-semibold text-stone-900">{edu.degree}</h3>
                    <p className="text-[14.5px] italic text-stone-600">{edu.institution}</p>
                  </div>
                  <DateRange
                    start={edu.startDate}
                    end={edu.endDate}
                    aside
                    className="text-[13px] italic text-stone-500"
                  />
                </article>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <SectionTitle>Competencias</SectionTitle>
            <p className="text-center text-[14.5px] leading-loose text-stone-700">
              <InlineList
                items={skills}
                separator="·"
                separatorClassName="text-rose-900"
                keepTogether
              />
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
