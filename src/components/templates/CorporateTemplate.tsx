import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, Email } from './parts';

const SIDEBAR_WIDTH = 250;

/**
 * Fondo de cada página impresa: la columna derecha gris, con el mismo ancho que la barra.
 * Va en px de página: Chrome pinta este fondo sin la escala de impresión (ver index.css). */
export const PRINT_BACKGROUND = `linear-gradient(to left, #f1f5f9 ${SIDEBAR_WIDTH}px, #ffffff 0)`;

function MainTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-3 text-[15px] font-bold uppercase tracking-wider text-blue-900">
      <span className="h-5 w-1.5 bg-blue-700" />
      {children}
    </h2>
  );
}

function SideTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3 border-b-2 border-blue-900 pb-1 text-[12px] font-bold uppercase tracking-widest text-blue-900">
      {children}
    </h2>
  );
}

export default function CorporateTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();
  const hasContact = personalInfo.email || personalInfo.phone;

  return (
    <div className="w-full min-h-full flex flex-col bg-white print:bg-transparent text-slate-700 font-sans">
      {/* Banda de cabecera a sangre */}
      <header className="bg-blue-900 px-12 py-10 text-white">
        <h1 className="text-[38px] font-bold leading-tight tracking-tight">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-1 text-lg font-medium text-blue-200">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
      </header>

      <div className="flex flex-1">
        <main className="flex-1 min-w-0 px-10 pt-9 pb-10 print:pb-0 space-y-9">
          {personalInfo.summary && (
            <section>
              <MainTitle>Perfil Profesional</MainTitle>
              <p className="text-[14px] leading-relaxed whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <MainTitle>Experiencia</MainTitle>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <article key={exp.id} className="cv-entry">
                    <h3 className="text-[16px] font-bold text-slate-900">{exp.position}</h3>
                    <div className="flex justify-between items-baseline gap-4 text-[13.5px]">
                      <p className="min-w-0 font-semibold text-blue-800">{exp.company}</p>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        aside
                        className="text-[12.5px] text-slate-500"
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
        </main>

        {/* Columna lateral derecha */}
        <aside
          style={{ width: SIDEBAR_WIDTH }}
          className="shrink-0 bg-slate-100 print:bg-transparent px-8 pt-9 pb-10 print:pb-0 space-y-8 text-[13px]"
        >
          {hasContact && (
            <section>
              <SideTitle>Contacto</SideTitle>
              <div className="flex flex-col gap-2">
                {personalInfo.email && (
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
                      Email
                    </p>
                    <p className="text-slate-800">
                      <Email address={personalInfo.email} />
                    </p>
                  </div>
                )}
                {personalInfo.phone && (
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
                      Teléfono
                    </p>
                    <p className="text-slate-800">{personalInfo.phone}</p>
                  </div>
                )}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <SideTitle>Habilidades</SideTitle>
              <ul className="space-y-1.5">
                {skills.map((skill, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-800">
                    <span className="mt-[6px] h-1.5 w-1.5 shrink-0 bg-blue-700" />
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <SideTitle>Educación</SideTitle>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry">
                    <h3 className="font-bold leading-snug text-slate-900">{edu.degree}</h3>
                    <p className="text-slate-600">{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[12px] text-slate-600"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
