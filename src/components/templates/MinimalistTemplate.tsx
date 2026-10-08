import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';
import { Mail, Phone } from 'lucide-react';

export default function MinimalistTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col font-serif bg-white p-12 print:pb-0 text-neutral-800">
      {/* Header Simple */}
      <header className="flex flex-col items-center text-center gap-6 border-b pb-10 mb-10 border-neutral-200">
        <h1 className="text-5xl font-light tracking-wide text-neutral-900">
          {personalInfo.name || 'Tu Nombre'}
        </h1>
        <p className="text-lg uppercase tracking-[0.2em] text-neutral-500 font-medium">
          {personalInfo.title || 'Tu Título Profesional'}
        </p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-neutral-600">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-neutral-400" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-neutral-400" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
        </div>
      </header>

      {/* Layout de 1 columna */}
      <div className="flex flex-col gap-12 max-w-3xl mx-auto w-full">
        {personalInfo.summary && (
          <section>
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-[0.3em] mb-4">
              Acerca de mí
            </h3>
            <p className="text-neutral-700 leading-relaxed text-base italic whitespace-pre-line">
              "{personalInfo.summary}"
            </p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-[0.3em] mb-6">
              Experiencia Profesional
            </h3>
            <ul className="flex flex-col gap-10">
              {experience.map((exp) => (
                <li key={exp.id} className="cv-entry flex gap-8">
                  <span className="text-xs font-bold text-neutral-400 mt-1 uppercase w-[120px] shrink-0">
                    <DateRange start={exp.startDate} end={exp.endDate} />
                  </span>
                  <div className="flex flex-col gap-2 flex-1">
                    <h4 className="text-xl font-medium text-neutral-900">{exp.position}</h4>
                    <span className="text-base font-medium text-neutral-500 italic">
                      {exp.company}
                    </span>
                    {exp.description && (
                      <p className="cv-desc text-neutral-600 leading-relaxed text-sm mt-1 whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(education.length > 0 || skills.length > 0) && (
          <section>
            <div className="grid grid-cols-2 gap-12 items-start">
              {education.length > 0 && (
                <article>
                  <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-[0.3em] mb-6">
                    Formación
                  </h3>
                  <ul className="flex flex-col gap-6">
                    {education.map((edu) => (
                      <li key={edu.id} className="cv-entry flex flex-col gap-1">
                        <h4 className="text-base font-bold text-neutral-900">{edu.degree}</h4>
                        <span className="text-sm text-neutral-600 italic">{edu.institution}</span>
                        <DateRange
                          start={edu.startDate}
                          end={edu.endDate}
                          className="text-xs font-medium text-neutral-400 mt-1"
                        />
                      </li>
                    ))}
                  </ul>
                </article>
              )}

              {skills.length > 0 && (
                <article>
                  <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-[0.3em] mb-6">
                    Habilidades
                  </h3>
                  <ul className="flex flex-wrap gap-x-6 gap-y-3">
                    {skills.map((skill, index) => (
                      <li
                        key={index}
                        className="text-sm font-medium text-neutral-700 border-b border-neutral-200 pb-1"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
