import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';

/**
 * Bloque de color. Si se parte entre páginas, box-decoration-clone repite el relleno y
 * las esquinas en cada trozo.
 */
function Block({ title, color, children }: { title: string; color: string; children: ReactNode }) {
  return (
    <section className={`rounded-[20px] px-6 py-5 box-decoration-clone ${color}`}>
      <h2 className="mb-3 text-[17px] font-bold text-[#3b3355]">{title}</h2>
      {children}
    </section>
  );
}

export default function PastelTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full space-y-4 bg-white px-10 pt-9 pb-10 print:pb-0 text-[#4a4560] font-['Avenir_Next','Nunito','Quicksand','Segoe_UI',system-ui,sans-serif]">
      <header className="rounded-[20px] bg-[#e4dcf7] px-6 py-6">
        <h1 className="text-[38px] font-bold leading-[1.1] text-[#3b3355]">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-1.5 text-[17px] font-medium text-[#5d4a94]">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
        {(personalInfo.email || personalInfo.phone) && (
          <p className="mt-4 flex flex-wrap gap-2 text-[13px] font-medium">
            {personalInfo.email && (
              <span className="rounded-xl bg-white px-3 py-1">{personalInfo.email}</span>
            )}
            {personalInfo.phone && (
              <span className="rounded-xl bg-white px-3 py-1">{personalInfo.phone}</span>
            )}
          </p>
        )}
      </header>

      {personalInfo.summary && (
        <Block title="Sobre mí" color="bg-[#fde8dc]">
          <p className="text-[14px] leading-relaxed whitespace-pre-line">{personalInfo.summary}</p>
        </Block>
      )}

      {skills.length > 0 && (
        <Block title="Habilidades" color="bg-[#d9f0e3]">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="rounded-xl bg-white px-3 py-1 text-[13px] font-medium text-[#2f5a45]"
              >
                {skill}
              </span>
            ))}
          </div>
        </Block>
      )}

      {experience.length > 0 && (
        <Block title="Experiencia" color="bg-[#f5f3fa]">
          <div className="space-y-5">
            {experience.map((exp) => (
              <article key={exp.id} className="cv-entry">
                <div className="flex justify-between items-baseline gap-5">
                  <h3 className="min-w-0 text-[16px] font-bold text-[#3b3355]">{exp.position}</h3>
                  <DateRange
                    start={exp.startDate}
                    end={exp.endDate}
                    aside
                    className="text-[12.5px] font-medium"
                  />
                </div>
                <p className="text-[14px] font-medium text-[#5d4a94]">{exp.company}</p>
                {exp.description && (
                  <p className="cv-desc mt-1.5 text-[13.5px] leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </Block>
      )}

      {education.length > 0 && (
        <Block title="Formación" color="bg-[#dcebfa]">
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-[13.5px]">
            {education.map((edu) => (
              <div key={edu.id} className="cv-entry min-w-0">
                <h3 className="text-[14.5px] font-bold leading-snug text-[#3b3355]">
                  {edu.degree}
                </h3>
                <p>{edu.institution}</p>
                <DateRange
                  start={edu.startDate}
                  end={edu.endDate}
                  className="text-[12.5px] font-medium text-[#2c5a86]"
                />
              </div>
            ))}
          </div>
        </Block>
      )}
    </div>
  );
}
