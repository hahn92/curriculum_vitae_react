import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';
import { Mail, Phone, Palette } from 'lucide-react';

export default function CreativeTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="relative w-full min-h-full flex flex-col font-sans bg-white">
      {/* Círculo decorativo de fondo, recortado a la esquina de la hoja */}
      <div aria-hidden className="absolute top-0 right-0 w-32 h-32 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-500 rounded-full opacity-10" />
      </div>

      {/* Header Vibrante */}
      <header className="relative p-12 flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-1 bg-indigo-500" />
          <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm">
            Portafolio
          </span>
        </div>

        <div>
          <h1 className="text-6xl font-black text-neutral-900 tracking-tighter leading-none mb-4">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="text-2xl font-bold text-neutral-500 max-w-xl">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
        </div>

        <div className="flex flex-wrap gap-8 text-sm font-semibold text-neutral-400">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-indigo-500" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-indigo-500" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
        </div>
      </header>

      {/* Grid Principal asimétrico */}
      <div className="flex-1 px-12 pb-12 grid grid-cols-[1.5fr_1fr] gap-16 items-start relative print:pb-0">
        <div className="flex flex-col gap-12">
          {/* Resumen con estilo de cita */}
          {personalInfo.summary && (
            <section className="relative">
              <span
                aria-hidden
                className="absolute -left-5 -top-4 text-6xl text-indigo-100 font-serif"
              >
                "
              </span>
              <p className="relative text-lg text-neutral-700 leading-relaxed font-medium italic whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {/* Experiencia */}
          {experience.length > 0 && (
            <section className="flex flex-col gap-8">
              <h3 className="text-xl font-black text-neutral-900 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs">
                  01
                </span>
                Experiencia
              </h3>
              <div className="flex flex-col gap-10">
                {experience.map((exp) => (
                  <div
                    key={exp.id}
                    className="cv-entry group flex flex-col gap-2 relative pl-6 border-l-2 border-neutral-100 hover:border-indigo-500 transition-colors"
                  >
                    <div className="absolute w-3 h-3 bg-white border-2 border-neutral-200 group-hover:border-indigo-500 rounded-full -left-[7px] top-1 transition-colors" />
                    <h4 className="text-xl font-bold text-neutral-900">{exp.position}</h4>
                    <DateRange
                      start={exp.startDate}
                      end={exp.endDate}
                      className="text-xs font-black text-indigo-500 uppercase tracking-widest"
                    />
                    <span className="text-lg font-semibold text-neutral-500">{exp.company}</span>
                    {exp.description && (
                      <p className="cv-desc text-neutral-600 text-sm leading-relaxed mt-2 whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Barra Lateral */}
        <div className="flex flex-col gap-12">
          {/* Habilidades con Chips Visuales */}
          {skills.length > 0 && (
            <section className="bg-neutral-50 p-6 rounded-3xl flex flex-col gap-5 box-decoration-clone">
              <h3 className="text-xl font-black text-neutral-900 flex items-center gap-3">
                <Palette className="w-5 h-5 text-indigo-500" />
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-white border border-neutral-200 rounded-xl text-sm font-bold text-neutral-700 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Formación */}
          {education.length > 0 && (
            <section className="flex flex-col gap-6">
              <h3 className="text-xl font-black text-neutral-900 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs">
                  02
                </span>
                Formación
              </h3>
              <div className="flex flex-col gap-6">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry flex flex-col gap-1">
                    <h4 className="font-bold text-neutral-900 leading-tight">{edu.degree}</h4>
                    <p className="text-sm font-semibold text-neutral-500">{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-xs font-bold text-indigo-400"
                    />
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
