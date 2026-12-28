import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange, Email } from './parts';

const GRID = 24;
const LINE = '#e3ecf7';

/**
 * Papel milimetrado en todas las páginas impresas (y en pantalla). Va en px de página:
 * Chrome pinta este fondo sin la escala de impresión (ver index.css). Con degradados
 * repetidos y no con background-size, que sí se encoge con esa escala. */
export const PRINT_BACKGROUND = [
  `repeating-linear-gradient(to right, ${LINE} 0 1px, transparent 1px ${GRID}px)`,
  `repeating-linear-gradient(to bottom, ${LINE} 0 1px, transparent 1px ${GRID}px)`,
  '#fbfdff',
].join(', ');

/** Celda del cajetín: etiqueta pequeña y dato. */
function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 flex-1 px-4 py-2.5">
      <p className="text-[10px] uppercase tracking-[0.15em] text-[#4a6a96]">{label}</p>
      <div className="mt-0.5 text-[13px] font-bold text-[#16365f]">{children}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 flex items-center gap-3 text-[14px] font-bold uppercase tracking-[0.15em] text-[#16365f]">
        {/* Marca de cota */}
        <span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#2563a8] bg-white" />
        {title}
        <span className="h-px flex-1 bg-[#2563a8]" />
        <span className="h-2.5 w-px bg-[#2563a8]" />
      </h2>
      {children}
    </section>
  );
}

export default function BlueprintTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    // El fondo va en línea para compartirlo con el del PDF; al imprimir lo tapa el de <html>,
    // que es idéntico.
    <div className="relative w-full min-h-full flex flex-col px-12 pt-12 pb-12 print:pb-0 text-[#33475f] font-['Menlo','SF_Mono','Consolas','Roboto_Mono','Courier_New',monospace]">
      <div
        aria-hidden
        style={{ background: PRINT_BACKGROUND }}
        className="absolute inset-0 print:hidden"
      />

      {/* Cajetín del plano */}
      <header className="relative border-2 border-[#16365f] bg-white">
        <div className="border-b-2 border-[#16365f] px-5 py-5">
          <h1 className="text-[32px] font-bold leading-tight tracking-tight text-[#16365f]">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="mt-1 text-[15px] text-[#2563a8]">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
        </div>
        {(personalInfo.email || personalInfo.phone) && (
          <div className="flex divide-x-2 divide-[#16365f]">
            {personalInfo.email && (
              <Cell label="Email">
                <Email address={personalInfo.email} />
              </Cell>
            )}
            {personalInfo.phone && <Cell label="Teléfono">{personalInfo.phone}</Cell>}
          </div>
        )}
      </header>

      <div className="relative mt-9 space-y-9">
        {personalInfo.summary && (
          <Section title="Perfil">
            <p className="text-[13px] leading-relaxed whitespace-pre-line">
              {personalInfo.summary}
            </p>
          </Section>
        )}

        {experience.length > 0 && (
          <Section title="Experiencia">
            <div className="space-y-6">
              {experience.map((exp) => (
                <article key={exp.id} className="cv-entry border-l-2 border-[#9dbde0] pl-5">
                  <div className="flex justify-between items-baseline gap-5">
                    <h3 className="min-w-0 text-[14.5px] font-bold text-[#16365f]">
                      {exp.position}
                    </h3>
                    <DateRange
                      start={exp.startDate}
                      end={exp.endDate}
                      aside
                      className="text-[11.5px] text-[#2563a8]"
                    />
                  </div>
                  <p className="text-[13px] text-[#2563a8]">{exp.company}</p>
                  {exp.description && (
                    <p className="cv-desc mt-2 text-[12.5px] leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </Section>
        )}

        {education.length > 0 && (
          <Section title="Formación">
            <div className="space-y-4">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="cv-entry flex justify-between items-baseline gap-5 border-l-2 border-[#9dbde0] pl-5"
                >
                  <div className="min-w-0 text-[13px]">
                    <h3 className="font-bold text-[#16365f]">{edu.degree}</h3>
                    <p>{edu.institution}</p>
                  </div>
                  <DateRange
                    start={edu.startDate}
                    end={edu.endDate}
                    aside
                    className="text-[11.5px] text-[#2563a8]"
                  />
                </article>
              ))}
            </div>
          </Section>
        )}

        {skills.length > 0 && (
          <Section title="Habilidades">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="border border-[#2563a8] bg-white px-2.5 py-1 text-[12px] text-[#16365f]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Section>
        )}
      </div>
    </div>
  );
}
