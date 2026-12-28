import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 w-fit bg-neutral-900 px-3 py-1 text-[13px] font-black uppercase tracking-[0.18em] text-white">
      {children}
    </h2>
  );
}

export default function BoldTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();
  const contact = [personalInfo.email, personalInfo.phone].filter(Boolean);

  return (
    <div className="w-full min-h-full flex flex-col bg-white px-12 pt-12 pb-12 print:pb-0 text-neutral-900 font-['Futura','Century_Gothic','Avenir_Next','Trebuchet_MS',sans-serif]">
      <header className="border-b-[6px] border-neutral-900 pb-6">
        <h1 className="text-[50px] font-black uppercase leading-[1.08] tracking-tight">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-4 text-[19px] font-bold leading-snug">
          {/* El subrayado de rotulador se repite en cada línea del título */}
          <span className="bg-amber-300 px-2 box-decoration-clone">
            {personalInfo.title || 'Tu Título Profesional'}
          </span>
        </p>
        {contact.length > 0 && (
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[13.5px] font-medium">
            {contact.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </p>
        )}
      </header>

      <div className="mt-8 cv-columns [--cv-side:200px] [--cv-gap:40px]">
        <div className="cv-side space-y-9">
          {skills.length > 0 && (
            <section>
              <SectionTitle>Habilidades</SectionTitle>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="border-2 border-neutral-900 px-2 py-0.5 text-[11.5px] font-bold uppercase"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <SectionTitle>Estudios</SectionTitle>
              <div className="space-y-5 text-[13px]">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry">
                    <h3 className="font-extrabold leading-snug">{edu.degree}</h3>
                    <p className="font-medium text-neutral-600">{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[12px] font-bold text-neutral-500"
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
              <SectionTitle>Perfil</SectionTitle>
              <p className="text-[14.5px] font-medium leading-relaxed whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <SectionTitle>Experiencia</SectionTitle>
              <div className="space-y-7">
                {experience.map((exp) => (
                  <article key={exp.id} className="cv-entry border-l-4 border-amber-300 pl-4">
                    <h3 className="text-[16px] font-extrabold uppercase leading-snug">
                      {exp.position}
                    </h3>
                    <div className="flex flex-wrap justify-between items-baseline gap-x-4 text-[13.5px]">
                      <p className="font-bold text-neutral-600">{exp.company}</p>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        className="text-[12px] font-bold uppercase tracking-wider text-neutral-500"
                      />
                    </div>
                    {exp.description && (
                      <p className="cv-desc mt-2 text-[13.5px] leading-relaxed text-neutral-700 whitespace-pre-line">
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
