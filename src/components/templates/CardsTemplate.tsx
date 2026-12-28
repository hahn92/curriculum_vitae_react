import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Mail, Phone } from 'lucide-react';
import { DateRange } from './parts';

/** Papel gris claro en todas las páginas impresas, para que las tarjetas destaquen. */
export const PRINT_BACKGROUND = '#f1f5f9';

/**
 * Tarjeta blanca. Si se parte entre páginas, box-decoration-clone repite el relleno y
 * las esquinas en cada trozo, así se ven como dos tarjetas en lugar de una cortada.
 */
function Card({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="flow-root rounded-2xl bg-white p-6 border border-slate-200 box-decoration-clone">
      {title && (
        <h2 className="mb-4 text-[12px] font-bold uppercase tracking-[0.2em] text-sky-700">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

export default function CardsTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full space-y-5 bg-slate-100 print:bg-transparent p-8 print:pb-0 text-slate-600 font-sans">
      <section className="rounded-2xl bg-white p-8 border border-slate-200">
        <h1 className="text-[34px] font-bold leading-tight text-slate-900">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-1 text-[17px] font-medium text-sky-700">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
        {(personalInfo.email || personalInfo.phone) && (
          <div className="mt-4 flex flex-wrap gap-2 text-[12.5px] font-medium text-sky-800">
            {personalInfo.email && (
              <span className="flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                {personalInfo.phone}
              </span>
            )}
          </div>
        )}
        {personalInfo.summary && (
          <p className="mt-5 border-t border-slate-100 pt-5 text-[14px] leading-relaxed whitespace-pre-line">
            {personalInfo.summary}
          </p>
        )}
      </section>

      <div className="cv-columns [--cv-side:225px] [--cv-gap:20px]">
        <div className="cv-side space-y-5">
          {skills.length > 0 && (
            <Card title="Habilidades">
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="rounded-lg bg-sky-50 px-2 py-1 text-[12px] font-medium text-sky-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          )}

          {education.length > 0 && (
            <Card title="Educación">
              <div className="space-y-4 text-[13px]">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry">
                    <h3 className="font-bold leading-snug text-slate-900">{edu.degree}</h3>
                    <p>{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[12px] text-slate-500"
                    />
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        <div className="cv-main">
          {experience.length > 0 && (
            <Card title="Experiencia">
              <div className="divide-y divide-slate-100">
                {experience.map((exp) => (
                  <article key={exp.id} className="cv-entry py-4 first:pt-0 last:pb-0">
                    <div className="flex justify-between items-baseline gap-4">
                      <h3 className="min-w-0 text-[15.5px] font-bold text-slate-900">
                        {exp.position}
                      </h3>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        aside
                        className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-[11.5px] font-semibold text-slate-600"
                      />
                    </div>
                    <p className="text-[13.5px] font-semibold text-sky-700">{exp.company}</p>
                    {exp.description && (
                      <p className="cv-desc mt-2 text-[13px] leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
