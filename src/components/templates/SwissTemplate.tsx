import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';

/**
 * Fila de la retícula: etiqueta de sección a la izquierda, contenido a la derecha. La
 * etiqueta va en posición absoluta y no en un grid: si el contenido saltaba de página, el
 * grid dejaba el filete superior solo al pie de la anterior.
 */
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="relative border-t-2 border-neutral-900 pt-4 pl-[182px]">
      <h2 className="absolute left-0 top-4 w-[150px] text-[13px] font-bold text-red-600">
        {label}
      </h2>
      {children}
    </section>
  );
}

export default function SwissTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full space-y-9 bg-white px-12 pt-12 pb-12 print:pb-0 text-neutral-900 font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
      <header className="grid grid-cols-[150px_1fr] gap-8">
        <div className="h-12 w-12 bg-red-600" />
        <div className="min-w-0">
          <h1 className="text-[44px] font-bold leading-[1.02] tracking-[-0.03em]">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="mt-2 text-[19px] text-neutral-500">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
          {(personalInfo.email || personalInfo.phone) && (
            <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-[13px]">
              {personalInfo.email && (
                <>
                  <span className="font-bold">Email</span>
                  <span>{personalInfo.email}</span>
                </>
              )}
              {personalInfo.phone && (
                <>
                  <span className="font-bold">Teléfono</span>
                  <span>{personalInfo.phone}</span>
                </>
              )}
            </div>
          )}
        </div>
      </header>

      {personalInfo.summary && (
        <Row label="Perfil">
          <p className="text-[14px] leading-relaxed whitespace-pre-line">{personalInfo.summary}</p>
        </Row>
      )}

      {experience.length > 0 && (
        <Row label="Experiencia">
          <div className="space-y-6">
            {experience.map((exp) => (
              <article key={exp.id} className="cv-entry">
                <DateRange
                  start={exp.startDate}
                  end={exp.endDate}
                  className="block text-[12px] font-bold text-neutral-500"
                />
                <h3 className="text-[16px] font-bold leading-snug">{exp.position}</h3>
                <p className="text-[14px] text-neutral-500">{exp.company}</p>
                {exp.description && (
                  <p className="cv-desc mt-2 text-[13.5px] leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </Row>
      )}

      {education.length > 0 && (
        <Row label="Formación">
          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
            {education.map((edu) => (
              <div key={edu.id} className="cv-entry">
                <DateRange
                  start={edu.startDate}
                  end={edu.endDate}
                  className="block text-[12px] font-bold text-neutral-500"
                />
                <h3 className="text-[14.5px] font-bold leading-snug">{edu.degree}</h3>
                <p className="text-[13.5px] text-neutral-500">{edu.institution}</p>
              </div>
            ))}
          </div>
        </Row>
      )}

      {skills.length > 0 && (
        <Row label="Habilidades">
          <ul className="grid grid-cols-3 gap-x-6 gap-y-1.5 text-[13.5px]">
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </Row>
      )}
    </div>
  );
}
