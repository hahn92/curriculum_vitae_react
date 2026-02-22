import { useCVStore } from '../../store/useCVStore';
import { Mail, Phone } from 'lucide-react';

export default function ModernTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col font-sans print:block print:h-auto print:min-h-0 print:overflow-visible">
      {/* Header */}
      <header className="bg-neutral-900 text-white p-10 flex flex-col gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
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
      <div className="flex-1 print:flex-none print:h-auto print:block p-10 grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-10 items-start">
        {/* Columna Principal */}
        <div className="flex flex-col gap-8">
          {personalInfo.summary && (
            <section>
              <h3 className="text-lg font-bold text-neutral-900 uppercase tracking-widest mb-3 border-b-2 border-neutral-200 pb-2">
                Perfil Profesional
              </h3>
              <p className="text-neutral-700 leading-relaxed text-sm text-justify whitespace-pre-wrap">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h3 className="text-lg font-bold text-neutral-900 uppercase tracking-widest mb-4 border-b-2 border-neutral-200 pb-2">
                Experiencia
              </h3>
              <div className="flex flex-col gap-6">
                {experience.map((exp) => (
                  <div key={exp.id} className="flex flex-col gap-1">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-neutral-900">{exp.position}</h4>
                      <span className="text-xs font-semibold text-neutral-500 ml-2 shrink-0">
                        {exp.startDate} – {exp.endDate}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-indigo-600 pb-1">{exp.company}</span>
                    {exp.description && (
                      <p className="text-sm text-neutral-600 leading-relaxed whitespace-pre-wrap">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Columna Secundaria */}
        <div className="flex flex-col gap-8">
          {skills.length > 0 && (
            <section>
              <h3 className="text-lg font-bold text-neutral-900 uppercase tracking-widest mb-4 border-b-2 border-neutral-200 pb-2">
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
              <h3 className="text-lg font-bold text-neutral-900 uppercase tracking-widest mb-4 border-b-2 border-neutral-200 pb-2">
                Educación
              </h3>
              <div className="flex flex-col gap-5">
                {education.map((edu) => (
                  <div key={edu.id} className="flex flex-col gap-0.5">
                    <h4 className="font-bold text-sm text-neutral-900 leading-snug">
                      {edu.degree}
                    </h4>
                    <span className="text-sm text-indigo-600 mt-1">{edu.institution}</span>
                    <span className="text-xs font-medium text-neutral-500 mt-0.5">
                      {edu.startDate} – {edu.endDate}
                    </span>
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
