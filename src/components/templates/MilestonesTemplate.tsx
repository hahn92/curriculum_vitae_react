import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, Email } from './parts';

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-5 text-[22px] font-extrabold text-neutral-950">{children}</h2>;
}

export default function MilestonesTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col bg-white px-12 pt-12 pb-12 print:pb-0 text-neutral-600 font-sans">
      <header className="flex items-end justify-between gap-8 border-b border-neutral-300 pb-7">
        <div className="min-w-0">
          <h1 className="text-[42px] font-extrabold leading-[1.04] tracking-tight text-neutral-950">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="mt-2 text-[18px] font-medium text-violet-700">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
        </div>
        {(personalInfo.email || personalInfo.phone) && (
          <div className="max-w-[215px] shrink-0 text-right text-[13px] leading-relaxed">
            {personalInfo.email && (
              <p>
                <Email address={personalInfo.email} />
              </p>
            )}
            {personalInfo.phone && <p>{personalInfo.phone}</p>}
          </div>
        )}
      </header>

      <div className="mt-8 space-y-10">
        {personalInfo.summary && (
          <p className="text-[16px] leading-relaxed text-neutral-800 whitespace-pre-line">
            {personalInfo.summary}
          </p>
        )}

        {experience.length > 0 && (
          <section>
            <SectionTitle>Experiencia</SectionTitle>
            <div className="space-y-7">
              {experience.map((exp, index) => (
                <article key={exp.id} className="cv-entry grid grid-cols-[64px_1fr] gap-5">
                  <span
                    aria-hidden
                    className="text-[42px] font-extrabold leading-[0.9] tracking-tighter text-violet-600 tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[17px] font-bold leading-snug text-neutral-950">
                      {exp.position}
                    </h3>
                    <div className="flex justify-between items-baseline gap-5">
                      <p className="min-w-0 text-[14px] font-medium text-violet-700">
                        {exp.company}
                      </p>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        aside
                        className="text-[12.5px]"
                      />
                    </div>
                    {exp.description && (
                      <p className="cv-desc mt-2 text-[13.5px] leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <SectionTitle>Formación</SectionTitle>
            <div className="grid grid-cols-2 gap-x-10 gap-y-5 text-[13.5px]">
              {education.map((edu) => (
                <div key={edu.id} className="cv-entry min-w-0 border-t-2 border-violet-600 pt-2.5">
                  <h3 className="text-[15px] font-bold leading-snug text-neutral-950">
                    {edu.degree}
                  </h3>
                  <p>{edu.institution}</p>
                  <DateRange start={edu.startDate} end={edu.endDate} className="text-[12.5px]" />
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
                  className="rounded-md bg-violet-50 px-3 py-1 text-[13px] font-medium text-violet-900"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
