import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';
import { getInitials } from './utils';

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.25em] text-purple-900">
      <span className="h-2 w-2 rotate-45 bg-purple-800" />
      {children}
    </h2>
  );
}

export default function MonogramTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();
  const contact = [personalInfo.email, personalInfo.phone].filter(Boolean);

  return (
    <div className="w-full min-h-full flex flex-col bg-white px-14 pt-12 pb-12 print:pb-0 text-neutral-700 font-sans">
      <header className="flex items-center gap-7 border-b border-purple-200 pb-8">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[3px] border-double border-purple-800 font-['Didot','Bodoni_72',Georgia,serif] text-[30px] tracking-wider text-purple-900">
          {getInitials(personalInfo.name) || 'CV'}
        </div>
        <div className="min-w-0">
          <h1 className="font-['Georgia','Cambria',serif] text-[36px] leading-tight text-neutral-900">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="mt-1 text-[16px] italic text-purple-800">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
          {contact.length > 0 && (
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-0.5 text-[13px] text-neutral-500">
              {contact.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </p>
          )}
        </div>
      </header>

      <div className="mt-9 space-y-9">
        {personalInfo.summary && (
          <section>
            <SectionTitle>Perfil</SectionTitle>
            <p className="text-[14px] leading-relaxed whitespace-pre-line">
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
                    <h3 className="min-w-0 font-['Georgia','Cambria',serif] text-[17px] text-neutral-900">
                      {exp.position}
                    </h3>
                    <DateRange
                      start={exp.startDate}
                      end={exp.endDate}
                      aside
                      className="text-[12.5px] font-medium text-purple-800"
                    />
                  </div>
                  <p className="text-[13.5px] font-semibold uppercase tracking-wide text-neutral-500">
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

        {(education.length > 0 || skills.length > 0) && (
          <div className="grid grid-cols-2 gap-12 items-start">
            {education.length > 0 && (
              <section>
                <SectionTitle>Formación</SectionTitle>
                <div className="space-y-4 text-[13.5px]">
                  {education.map((edu) => (
                    <div key={edu.id} className="cv-entry">
                      <h3 className="font-['Georgia','Cambria',serif] text-[15px] leading-snug text-neutral-900">
                        {edu.degree}
                      </h3>
                      <p>{edu.institution}</p>
                      <DateRange
                        start={edu.startDate}
                        end={edu.endDate}
                        className="text-[12.5px] text-purple-800"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {skills.length > 0 && (
              <section>
                <SectionTitle>Habilidades</SectionTitle>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="rounded-md border border-purple-200 bg-purple-50 px-2.5 py-1 text-[12.5px] text-purple-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
