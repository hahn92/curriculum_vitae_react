import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, Email } from './parts';
import { getInitials } from './utils';

const SPINE_WIDTH = 80;

/**
 * Fondo de cada página impresa: el lomo, con su mismo ancho.
 * Va en px de página: Chrome pinta este fondo sin la escala de impresión (ver index.css). */
export const PRINT_BACKGROUND = `linear-gradient(to right, #12343b ${SPINE_WIDTH}px, #ffffff 0)`;

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.2em] text-[#12343b]">
      {children}
      <span className="h-px flex-1 bg-[#e0b89a]" />
    </h2>
  );
}

export default function SpineTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex bg-white print:bg-transparent text-[#3d4a4d] font-['Gill_Sans','Gill_Sans_MT','Optima','Candara',Calibri,sans-serif]">
      {/* Lomo de libro: iniciales arriba y rótulo en vertical */}
      <div
        aria-hidden
        style={{ width: SPINE_WIDTH }}
        className="shrink-0 bg-[#12343b] print:bg-transparent pt-12 flex flex-col items-center gap-8 text-white"
      >
        <span className="text-[16px] font-bold tracking-wide">
          {getInitials(personalInfo.name) || 'CV'}
        </span>
        <span className="h-10 w-px bg-[#e1a071]" />
        <span className="text-[11px] uppercase tracking-[0.4em] text-[#e9c7ad] [writing-mode:vertical-rl]">
          Currículum
        </span>
      </div>

      <div className="flex-1 min-w-0 px-12 pt-12 pb-12 print:pb-0 space-y-9">
        <header>
          <h1 className="text-[42px] font-bold leading-[1.08] text-[#12343b]">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="mt-2 text-[19px] text-[#a34e1b]">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
          {(personalInfo.email || personalInfo.phone) && (
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[14px]">
              {personalInfo.email && (
                <span>
                  <Email address={personalInfo.email} />
                </span>
              )}
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
            </p>
          )}
        </header>

        {personalInfo.summary && (
          <section>
            <SectionTitle>Perfil</SectionTitle>
            <p className="text-[15px] leading-relaxed whitespace-pre-line">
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
                  <div className="flex justify-between items-baseline gap-5">
                    <h3 className="min-w-0 text-[17px] font-bold text-[#12343b]">{exp.position}</h3>
                    <DateRange
                      start={exp.startDate}
                      end={exp.endDate}
                      aside
                      className="text-[13px]"
                    />
                  </div>
                  <p className="text-[15px] text-[#a34e1b]">{exp.company}</p>
                  {exp.description && (
                    <p className="cv-desc mt-2 text-[14.5px] leading-relaxed whitespace-pre-line">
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
                  className="cv-entry flex justify-between items-baseline gap-5"
                >
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-bold text-[#12343b]">{edu.degree}</h3>
                    <p className="text-[14.5px]">{edu.institution}</p>
                  </div>
                  <DateRange
                    start={edu.startDate}
                    end={edu.endDate}
                    aside
                    className="text-[13px]"
                  />
                </article>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <SectionTitle>Habilidades</SectionTitle>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14.5px]">
              {skills.map((skill, index) => (
                <li key={index} className="flex items-baseline gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 rounded-full bg-[#c96f35]" />
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
