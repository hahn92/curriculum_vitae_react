import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';

type Shape = 'circle' | 'square' | 'triangle' | 'half';

const SHAPES: Record<Shape, ReactNode> = {
  circle: <circle cx="10" cy="10" r="10" fill="#d62f22" />,
  square: <rect width="20" height="20" fill="#1f4aa8" />,
  triangle: <path d="M10 0 L20 20 L0 20 Z" fill="#f2b61c" />,
  half: <path d="M0 0 A10 10 0 0 1 0 20 Z" fill="#161616" transform="translate(5 0)" />,
};

function SectionTitle({ shape, children }: { shape: Shape; children: ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 text-[18px] font-bold lowercase text-[#161616]">
      <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0">
        {SHAPES[shape]}
      </svg>
      {children}
    </h2>
  );
}

export default function BauhausTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col bg-white text-[#333333] font-['Futura','Century_Gothic','Avenir_Next','Trebuchet_MS',sans-serif]">
      {/* Cabecera a sangre: composición geométrica y nombre */}
      <header className="flex items-stretch border-b-[6px] border-[#161616] bg-[#161616]">
        <svg aria-hidden viewBox="0 0 180 180" className="h-[180px] w-[180px] shrink-0">
          <rect width="90" height="90" fill="#1f4aa8" />
          <circle cx="45" cy="45" r="28" fill="#f2b61c" />
          <rect x="90" width="90" height="90" fill="#f4efe4" />
          <path d="M90 90 A90 90 0 0 1 180 0 L180 90 Z" fill="#d62f22" />
          <rect y="90" width="90" height="90" fill="#f2b61c" />
          <path d="M0 180 L90 180 L90 90 Z" fill="#161616" />
          <rect x="90" y="90" width="90" height="90" fill="#161616" />
          <circle cx="135" cy="135" r="28" fill="#ffffff" />
        </svg>
        <div className="min-w-0 flex-1 bg-[#f4efe4] px-9 py-8 flex flex-col justify-center">
          <h1 className="text-[38px] font-bold leading-[1.08] text-[#161616]">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="mt-2 text-[17px] font-medium leading-snug text-[#b3261b]">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
          {(personalInfo.email || personalInfo.phone) && (
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-0.5 text-[13.5px]">
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
            </p>
          )}
        </div>
      </header>

      <div className="flex-1 px-12 pt-10 pb-12 print:pb-0 cv-columns [--cv-side:195px] [--cv-gap:44px]">
        <div className="cv-side space-y-9">
          {skills.length > 0 && (
            <section>
              <SectionTitle shape="triangle">Habilidades</SectionTitle>
              <ul className="text-[13.5px] font-medium">
                {skills.map((skill, index) => (
                  <li key={index} className="border-t-2 border-[#161616] py-1.5">
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <SectionTitle shape="half">Formación</SectionTitle>
              <div className="space-y-5 text-[13.5px]">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry">
                    <h3 className="font-bold leading-snug text-[#161616]">{edu.degree}</h3>
                    <p>{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[12.5px] text-[#1f4aa8]"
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
              <SectionTitle shape="circle">Perfil</SectionTitle>
              <p className="text-[14.5px] leading-relaxed whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <SectionTitle shape="square">Experiencia</SectionTitle>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <article key={exp.id} className="cv-entry">
                    <h3 className="text-[16px] font-bold leading-snug text-[#161616]">
                      {exp.position}
                    </h3>
                    <div className="flex justify-between items-baseline gap-4">
                      <p className="min-w-0 text-[14px] font-medium text-[#1f4aa8]">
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
