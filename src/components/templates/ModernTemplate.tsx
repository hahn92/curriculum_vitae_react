import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';
import { Mail, Phone } from 'lucide-react';

export default function ModernTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col font-sans">
      {/* Header */}
      <header className="bg-neutral-900 text-white p-10 flex flex-col gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight uppercase">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="text-xl text-indigo-400 mt-1 font-medium tracking-wide">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
        </div>
        <div className="flex flex-wrap gap-6 mt-2 text-sm text-neutral-400">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
        </div>
      </header>

      {/* Body - 2 columnas */}
      <div className="flex-1 p-10 print:pb-0 cv-columns [--cv-side:calc((100%-40px)*0.33333)] [--cv-gap:40px]">
        {/* Columna Secundaria */}
        <div className="cv-side space-y-8">
          {skills.length > 0 && (
            <section>
              <h3 className="flow-root text-lg font-bold text-neutral-900 uppercase tracking-widest mb-4 border-b-2 border-neutral-200 pb-2">
                Habilidades
              </h3>
              <div className="flex flex-col gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="text-sm font-medium text-neutral-700 bg-neutral-100 px-3 py-1.5 rounded-md text-center"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <h3 className="flow-root text-lg font-bold text-neutral-900 uppercase tracking-widest mb-4 border-b-2 border-neutral-200 pb-2">
                Educación
              </h3>
              <div className="space-y-5">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry flex flex-col gap-0.5">
                    <h4 className="font-bold text-sm text-neutral-900 leading-snug">
                      {edu.degree}
                    </h4>
                    <span className="text-sm text-indigo-600 mt-1">{edu.institution}</span>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-xs font-medium text-neutral-500 mt-0.5"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Columna Principal */}
        <div className="cv-main space-y-8">
          {personalInfo.summary && (
            <section>
              <h3 className="flow-root text-lg font-bold text-neutral-900 uppercase tracking-widest mb-3 border-b-2 border-neutral-200 pb-2">
                Perfil Profesional
              </h3>
              <p className="text-neutral-700 leading-relaxed text-sm whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h3 className="flow-root text-lg font-bold text-neutral-900 uppercase tracking-widest mb-4 border-b-2 border-neutral-200 pb-2">
                Experiencia
              </h3>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={exp.id} className="cv-entry">
                    <div className="flex justify-between items-baseline gap-4">
                      <h4 className="min-w-0 font-bold text-neutral-900">{exp.position}</h4>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        aside
                        className="text-xs font-semibold text-neutral-500"
                      />
                    </div>
                    <p className="mt-1 text-sm font-medium text-indigo-600">{exp.company}</p>
                    {exp.description && (
                      <p className="cv-desc mt-2 text-sm text-neutral-600 leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
