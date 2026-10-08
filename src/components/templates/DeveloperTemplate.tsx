import { useCVStore } from '../../store/useCVStore';
import { DateRange } from './parts';
import { Mail, Phone, Code, Terminal, Database } from 'lucide-react';

export default function DeveloperTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col font-mono bg-zinc-950 text-zinc-300 print:bg-white print:text-zinc-900 p-12 print:pb-0 border-l-4 border-emerald-500">
      {/* Terminal Header */}
      <header className="mb-10 flex flex-col gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-emerald-400 print:text-emerald-700 mb-2">
            {personalInfo.name || 'Tu Nombre'}
          </h1>
          <p className="text-xl text-zinc-400 print:text-zinc-600 font-bold flex items-center gap-2">
            <span className="text-emerald-500 print:text-emerald-600">{'>'}</span>{' '}
            {personalInfo.title || 'Desarrollador de Software'}
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-zinc-500 print:text-zinc-500 mt-2">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-500" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-500" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex flex-col gap-10">
        {personalInfo.summary && (
          <section>
            <h3 className="text-lg font-bold text-white print:text-zinc-900 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-500" />
              About_Me
            </h3>
            <p className="text-zinc-400 print:text-zinc-700 leading-relaxed text-sm whitespace-pre-line pl-7">
              {personalInfo.summary}
            </p>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h3 className="text-lg font-bold text-white print:text-zinc-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Code className="w-5 h-5 text-emerald-500" />
              Tech_Stack
            </h3>
            <div className="flex flex-wrap gap-3 pl-7">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="text-xs font-semibold text-emerald-400 print:text-emerald-800 bg-emerald-500/10 print:bg-emerald-100 px-2 py-1 rounded border border-emerald-500/20 print:border-emerald-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h3 className="text-lg font-bold text-white print:text-zinc-900 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-500" />
              Experience
            </h3>
            <div className="flex flex-col gap-8 pl-7 border-l border-zinc-800 print:border-zinc-300 ml-2.5">
              {experience.map((exp) => (
                <div key={exp.id} className="cv-entry relative pl-6">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-zinc-950 print:ring-white" />

                  <div className="flex flex-col gap-1 mb-2">
                    <div className="flex justify-between items-baseline gap-4">
                      <h4 className="text-base font-bold text-emerald-400 print:text-emerald-700">
                        {exp.position}
                      </h4>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        className="text-xs font-medium text-emerald-500/70 print:text-zinc-500"
                      />
                    </div>
                    <span className="text-sm font-semibold text-zinc-300 print:text-zinc-800 block">
                      {exp.company}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="cv-desc text-sm text-zinc-400 print:text-zinc-600 leading-relaxed whitespace-pre-line mt-2">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h3 className="text-lg font-bold text-white print:text-zinc-900 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-500" />
              Education
            </h3>
            <div className="flex flex-col gap-6 pl-7">
              {education.map((edu) => (
                <div key={edu.id} className="cv-entry flex flex-col gap-1">
                  <h4 className="font-bold text-sm text-emerald-400 print:text-emerald-700">
                    {edu.degree}
                  </h4>
                  <span className="text-sm text-zinc-300 print:text-zinc-800">
                    {edu.institution}
                  </span>
                  <DateRange
                    start={edu.startDate}
                    end={edu.endDate}
                    className="text-xs font-medium text-zinc-500 mt-0.5"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
