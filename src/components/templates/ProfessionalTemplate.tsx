import { useCVStore } from '../../store/useCVStore';

export default function ProfessionalTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex font-sans text-slate-800 print:h-auto print:min-h-0 print:overflow-visible">
      {/* Sidebar Coloreado */}
      <aside className="w-[280px] bg-slate-900 text-slate-100 flex flex-col gap-8 p-8 shrink-0">
        <div className="flex flex-col gap-6">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-700 pb-2">
            Contacto
          </h3>
          <div className="flex flex-col gap-4 text-xs font-medium">
            {personalInfo.email && (
              <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase tracking-tighter text-[10px]">Email</span>
                <span className="break-all">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex flex-col gap-1">
                <span className="text-slate-500 uppercase tracking-tighter text-[10px]">
                  Teléfono
                </span>
                <span>{personalInfo.phone}</span>
              </div>
            )}
          </div>
        </div>

        {skills.length > 0 && (
          <div className="flex flex-col gap-6">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-700 pb-2">
              Expertise
            </h3>
            <ul className="flex flex-col gap-2.5">
              {skills.map((skill, index) => (
                <li key={index} className="text-sm flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-sky-500 rounded-full" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-white p-12 flex flex-col gap-10 overflow-hidden">
        <header>
          <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="text-2xl font-semibold text-sky-600 mt-2">
            {personalInfo.title || 'Tu Título Profesional'}
          </p>
          {personalInfo.summary && (
            <p className="text-sm text-slate-600 leading-relaxed mt-6 italic border-l-4 border-slate-100 pl-4 py-1">
              {personalInfo.summary}
            </p>
          )}
        </header>

        {experience.length > 0 && (
          <section className="flex flex-col gap-6">
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest flex items-center gap-4">
              Experiencia Laboral
              <div className="flex-1 h-px bg-slate-100" />
            </h2>
            <div className="flex flex-col gap-8">
              {experience.map((exp) => (
                <div key={exp.id} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-bold text-slate-800">{exp.position}</h4>
                    <span className="text-xs font-bold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {exp.startDate} – {exp.endDate}
                    </span>
                  </div>
                  <span className="text-base font-bold text-slate-500">{exp.company}</span>
                  {exp.description && (
                    <p className="text-[13px] text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="flex flex-col gap-6 mt-auto">
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest flex items-center gap-4">
              Educación
              <div className="flex-1 h-px bg-slate-100" />
            </h2>
            <div className="flex flex-col gap-6">
              {education.map((edu) => (
                <div key={edu.id} className="flex items-start gap-6">
                  <div className="flex flex-col gap-1 flex-1">
                    <h4 className="text-base font-bold text-slate-800">{edu.degree}</h4>
                    <span className="text-sm font-medium text-slate-500">{edu.institution}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-400 mt-1 uppercase">
                    {edu.startDate} – {edu.endDate}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
