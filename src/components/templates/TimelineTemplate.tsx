import type { ReactNode } from 'react';
import { useCVStore } from '../../store/useCVStore';
import { Mail, Phone } from 'lucide-react';

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 text-[13px] font-bold uppercase tracking-[0.2em] text-teal-700">
      {children}
    </h2>
  );
}

/** Fila de la línea de tiempo: fechas a la izquierda, raíl con punto y contenido a la derecha. */
function TimelineItem({
  start,
  end,
  children,
}: {
  start: string;
  end: string;
  children: ReactNode;
}) {
  return (
    <div className="cv-entry grid grid-cols-[96px_1fr]">
      <div className="pr-5 pt-px text-right text-[12px] font-semibold leading-5 text-teal-700">
        {start && <div className="whitespace-nowrap">{start}</div>}
        {end && <div className="whitespace-nowrap text-slate-400">{end}</div>}
      </div>
      <div className="relative border-l-2 border-teal-100 pl-6 pb-7">
        <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-teal-600 bg-white" />
        {children}
      </div>
    </div>
  );
}

export default function TimelineTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col bg-white text-slate-700 font-sans">
      <header className="px-12 pt-12 pb-8 border-b-4 border-teal-600">
        <h1 className="text-[40px] font-extrabold leading-tight tracking-tight text-slate-900">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="mt-1 text-lg font-medium text-teal-700">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-7 gap-y-1.5 text-sm text-slate-600">
          {personalInfo.email && (
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0 text-teal-600" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0 text-teal-600" />
              {personalInfo.phone}
            </span>
          )}
        </div>
      </header>

      <div className="flex-1 px-12 pt-9 pb-12 print:pb-0 flex flex-col gap-9">
        {personalInfo.summary && (
          <section>
            <SectionTitle>Perfil</SectionTitle>
            <p className="text-[14px] leading-relaxed whitespace-pre-line">
              {personalInfo.summary}
            </p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <SectionTitle>Trayectoria</SectionTitle>
            <div>
              {experience.map((exp) => (
                <TimelineItem key={exp.id} start={exp.startDate} end={exp.endDate}>
                  <h3 className="text-[16px] font-bold leading-snug text-slate-900">
                    {exp.position}
                  </h3>
                  <p className="text-[14px] font-medium text-teal-700">{exp.company}</p>
                  {exp.description && (
                    <p className="cv-desc mt-2 text-[13.5px] leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  )}
                </TimelineItem>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <SectionTitle>Formación</SectionTitle>
            <div>
              {education.map((edu) => (
                <TimelineItem key={edu.id} start={edu.startDate} end={edu.endDate}>
                  <h3 className="text-[15px] font-bold leading-snug text-slate-900">
                    {edu.degree || edu.institution}
                  </h3>
                  {edu.degree && <p className="text-[14px] text-slate-600">{edu.institution}</p>}
                </TimelineItem>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <SectionTitle>Habilidades</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-teal-50 px-3 py-1 text-[12.5px] font-medium text-teal-800"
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
