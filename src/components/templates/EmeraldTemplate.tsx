import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Mail, Phone } from 'lucide-react';
import { DateRange, Email } from './parts';
import { getInitials } from './utils';

const SIDEBAR_WIDTH = 255;

/**
 * Fondo de cada página impresa: la franja de la barra lateral, con su mismo ancho.
 * Va en px de página: Chrome pinta este fondo sin la escala de impresión (ver index.css). */
export const PRINT_BACKGROUND = `linear-gradient(to right, #064e3b ${SIDEBAR_WIDTH}px, #ffffff 0)`;

function SideTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-emerald-300">
      {children}
    </h2>
  );
}

function MainTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 border-b-2 border-emerald-700 pb-1.5 text-[15px] font-bold uppercase tracking-wider text-emerald-900">
      {children}
    </h2>
  );
}

export default function EmeraldTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex bg-white print:bg-transparent text-slate-700 font-sans">
      {/* Barra lateral con identidad, contacto, habilidades y estudios */}
      <aside
        style={{ width: SIDEBAR_WIDTH }}
        className="shrink-0 bg-emerald-900 print:bg-transparent px-8 pt-12 pb-10 print:pb-0 space-y-9 text-emerald-50"
      >
        <div>
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-[26px] font-bold text-emerald-900">
            {getInitials(personalInfo.name) || 'CV'}
          </div>
          <h1 className="text-[28px] font-bold leading-tight text-white">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="mt-2 text-[14px] leading-snug text-emerald-200">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
        </div>

        {(personalInfo.email || personalInfo.phone) && (
          <section>
            <SideTitle>Contacto</SideTitle>
            <div className="flex flex-col gap-2.5 text-[12.5px]">
              {personalInfo.email && (
                <p className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  <span className="min-w-0">
                    <Email address={personalInfo.email} />
                  </span>
                </p>
              )}
              {personalInfo.phone && (
                <p className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  <span>{personalInfo.phone}</span>
                </p>
              )}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <SideTitle>Habilidades</SideTitle>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded bg-emerald-800 px-2 py-0.5 text-[12px] text-emerald-50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <SideTitle>Educación</SideTitle>
            <div className="space-y-4 text-[12.5px]">
              {education.map((edu) => (
                <div key={edu.id} className="cv-entry">
                  <h3 className="font-semibold leading-snug text-white">{edu.degree}</h3>
                  <p className="text-emerald-200">{edu.institution}</p>
                  <DateRange
                    start={edu.startDate}
                    end={edu.endDate}
                    className="text-[11.5px] text-emerald-300"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      <main className="flex-1 min-w-0 px-11 pt-12 pb-10 print:pb-0 space-y-9">
        {personalInfo.summary && (
          <section>
            <MainTitle>Perfil</MainTitle>
            <p className="text-[14px] leading-relaxed whitespace-pre-line">
              {personalInfo.summary}
            </p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <MainTitle>Experiencia Profesional</MainTitle>
            <div className="space-y-6">
              {experience.map((exp) => (
                <article key={exp.id} className="cv-entry">
                  <div className="flex justify-between items-baseline gap-4">
                    <h3 className="min-w-0 text-[16px] font-bold text-slate-900">{exp.position}</h3>
                    <DateRange
                      start={exp.startDate}
                      end={exp.endDate}
                      aside
                      className="text-[12px] font-semibold text-emerald-700"
                    />
                  </div>
                  <p className="text-[14px] font-medium text-emerald-800">{exp.company}</p>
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
      </main>
    </div>
  );
}
