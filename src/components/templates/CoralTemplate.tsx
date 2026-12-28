import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { useCVStore } from '../../store/useCVStore';
import { Briefcase, GraduationCap, Mail, Phone, Sparkles, UserRound } from 'lucide-react';
import { DateRange } from './parts';
import { getInitials } from './utils';

function SectionTitle({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-2.5 text-[16px] font-bold text-slate-800">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
        <Icon className="h-4 w-4" />
      </span>
      {children}
    </h2>
  );
}

export default function CoralTemplate() {
  const { personalInfo, experience, education, skills } = useCVStore();

  return (
    <div className="w-full min-h-full flex flex-col bg-white text-slate-600 font-sans">
      {/* Banda de color a sangre con el monograma solapado */}
      <header className="bg-gradient-to-r from-[#d4430c] to-rose-600 px-12 pt-11 pb-9 text-white">
        <div className="flex items-center gap-6">
          <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-2xl bg-white/95 text-[28px] font-extrabold text-rose-600">
            {getInitials(personalInfo.name) || 'CV'}
          </div>
          <div className="min-w-0">
            <h1 className="text-[36px] font-extrabold leading-tight">
              {personalInfo.name || 'Tu Nombre'}
            </h1>
            <p className="text-[17px] font-medium text-orange-50">
              {personalInfo.title || 'Tu Título Profesional'}
            </p>
          </div>
        </div>
        {(personalInfo.email || personalInfo.phone) && (
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1.5 text-[13.5px] font-medium">
            {personalInfo.email && (
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                {personalInfo.phone}
              </span>
            )}
          </div>
        )}
      </header>

      <div className="flex-1 px-12 pt-9 pb-12 print:pb-0 cv-columns [--cv-side:205px] [--cv-gap:40px]">
        <div className="cv-side space-y-9">
          {skills.length > 0 && (
            <section>
              <SectionTitle icon={Sparkles}>Habilidades</SectionTitle>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="rounded-full border border-orange-200 px-2.5 py-0.5 text-[12px] font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <SectionTitle icon={GraduationCap}>Estudios</SectionTitle>
              <div className="space-y-4 text-[13px]">
                {education.map((edu) => (
                  <div key={edu.id} className="cv-entry border-l-2 border-orange-200 pl-3">
                    <h3 className="font-bold leading-snug text-slate-900">{edu.degree}</h3>
                    <p>{edu.institution}</p>
                    <DateRange
                      start={edu.startDate}
                      end={edu.endDate}
                      className="text-[12px] font-medium text-rose-600"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="cv-main space-y-9">
          {personalInfo.summary && (
            <section>
              <SectionTitle icon={UserRound}>Sobre mí</SectionTitle>
              <p className="text-[14px] leading-relaxed whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <SectionTitle icon={Briefcase}>Experiencia</SectionTitle>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <article key={exp.id} className="cv-entry">
                    <div className="flex justify-between items-baseline gap-4">
                      <h3 className="min-w-0 text-[16px] font-bold text-slate-900">
                        {exp.position}
                      </h3>
                      <DateRange
                        start={exp.startDate}
                        end={exp.endDate}
                        aside
                        className="text-[12px] font-semibold text-rose-600"
                      />
                    </div>
                    <p className="text-[14px] font-semibold text-orange-700">{exp.company}</p>
                    {exp.description && (
                      <p className="cv-desc mt-2 text-[13.5px] leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
