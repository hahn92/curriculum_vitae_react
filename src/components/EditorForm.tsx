import { Link } from 'react-router-dom';
import { useCVStore } from '../store/useCVStore';
import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  Plus,
  Trash2,
  ArrowLeft,
  Layout,
  Palette,
} from 'lucide-react';
import { useState } from 'react';
import TemplateSelector from './TemplateSelector';
import { templates } from './templates';
import { PAPERS, type PaperId } from '../paper';

export default function EditorForm() {
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const {
    personalInfo,
    setPersonalInfo,
    experience,
    addExperience,
    updateExperience,
    removeExperience,
    education,
    addEducation,
    updateEducation,
    removeEducation,
    skills,
    addSkill,
    removeSkill,
    templateId,
    paper,
    setPaper,
  } = useCVStore();

  const currentTemplate = templates.find((t) => t.id === templateId) || templates[0];

  return (
    <aside className="w-full md:w-[400px] bg-white dark:bg-neutral-900 p-6 rounded-3xl shadow-xl flex flex-col gap-8 border border-neutral-200 dark:border-neutral-800 overflow-y-auto">
      {/* Cabecera */}
      <div className="flex justify-between items-center pb-2 border-b border-neutral-100 dark:border-neutral-800">
        <h2 className="text-2xl font-black text-neutral-900 dark:text-white">Editor de CV</h2>
        <Link
          to="/"
          className="p-2 text-neutral-500 hover:text-indigo-500 hover:bg-indigo-500/10 rounded-full transition-colors"
          title="Volver al inicio"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
      </div>

      {/* Selector de Plantilla (V2 - Modal) */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-indigo-500">
          <Palette className="w-5 h-5" />
          <h3 className="text-lg font-bold">Plantilla de Diseño</h3>
        </div>

        <button
          onClick={() => setIsSelectorOpen(true)}
          className="group relative flex items-center gap-4 p-4 rounded-2xl border-2 border-indigo-100 dark:border-neutral-800 hover:border-indigo-500 transition-all text-left bg-indigo-50/30 dark:bg-neutral-800/30"
        >
          <div
            className={`w-12 h-12 rounded-xl ${currentTemplate.thumbnailColor} shadow-inner shrink-0 group-hover:scale-110 transition-transform`}
          />
          <div className="flex-1">
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-0.5">
              Diseño Actual
            </p>
            <p className="font-black text-neutral-900 dark:text-white">{currentTemplate.name}</p>
          </div>
          <div className="p-2 bg-indigo-600 text-white rounded-lg shadow-lg group-hover:rotate-12 transition-transform">
            <Layout className="w-4 h-4" />
          </div>
        </button>

        <TemplateSelector isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} />

        {/* Papel de la hoja y del PDF */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
            Papel
          </span>
          <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded-xl p-1 gap-1">
            {(Object.keys(PAPERS) as PaperId[]).map((id) => (
              <button
                key={id}
                data-paper-id={id}
                onClick={() => setPaper(id)}
                aria-pressed={paper === id}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                  paper === id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {PAPERS[id].label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Información Personal */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-indigo-500">
          <User className="w-5 h-5" />
          <h3 className="text-lg font-bold">Información Personal</h3>
        </div>
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              Nombre Completo
            </span>
            <input
              className="p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              value={personalInfo.name}
              onChange={(e) => setPersonalInfo({ name: e.target.value })}
              placeholder="Ej. Juan Pérez"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              Título Profesional
            </span>
            <input
              className="p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              value={personalInfo.title}
              onChange={(e) => setPersonalInfo({ title: e.target.value })}
              placeholder="Ej. Ingeniero de Software"
            />
          </label>
          <div className="flex gap-4">
            <label className="flex flex-col gap-1.5 flex-1 min-w-0">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Email
              </span>
              <input
                className="w-full min-w-0 p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={personalInfo.email}
                onChange={(e) => setPersonalInfo({ email: e.target.value })}
                placeholder="juan@email.com"
              />
            </label>
            <label className="flex flex-col gap-1.5 flex-1 min-w-0">
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                Teléfono
              </span>
              <input
                className="w-full min-w-0 p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={personalInfo.phone}
                onChange={(e) => setPersonalInfo({ phone: e.target.value })}
                placeholder="+1 234 567 8900"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              Resumen Profesional
            </span>
            <textarea
              rows={4}
              className="p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-sm"
              value={personalInfo.summary}
              onChange={(e) => setPersonalInfo({ summary: e.target.value })}
              placeholder="Escribe un breve resumen profesional..."
            />
          </label>
        </div>
      </section>

      {/* Experiencia */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-500">
            <Briefcase className="w-5 h-5" />
            <h3 className="text-lg font-bold">Experiencia</h3>
          </div>
          <button
            onClick={() =>
              addExperience({
                position: '',
                company: '',
                startDate: '',
                endDate: '',
                description: '',
              })
            }
            className="text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Agregar
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {experience.map((exp) => (
            <div
              key={exp.id}
              className="relative p-4 border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-neutral-50/50 dark:bg-neutral-800/20 flex flex-col gap-3"
            >
              <button
                onClick={() => removeExperience(exp.id)}
                className="absolute -top-3 -right-3 p-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-full shadow-sm transition-colors"
                title="Eliminar Experiencia"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <input
                className="p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none font-semibold text-sm"
                value={exp.position}
                onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                placeholder="Cargo (Ej. Software Engineer)"
              />
              <input
                className="p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={exp.company}
                onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                placeholder="Empresa"
              />
              <div className="flex gap-3">
                <input
                  className="flex-1 min-w-0 p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                  placeholder="Inicio (Ej. 2020)"
                />
                <input
                  className="flex-1 min-w-0 p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                  value={exp.endDate}
                  onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                  placeholder="Fin (Ej. Presente)"
                />
              </div>
              <textarea
                rows={3}
                className="p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-sm"
                value={exp.description}
                onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                placeholder="Descripción de responsabilidades..."
              />
            </div>
          ))}
          {experience.length === 0 && (
            <p className="text-sm text-neutral-400 text-center italic py-2">
              No hay experiencias añadidas.
            </p>
          )}
        </div>
      </section>

      {/* Educación */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-500">
            <GraduationCap className="w-5 h-5" />
            <h3 className="text-lg font-bold">Educación</h3>
          </div>
          <button
            onClick={() =>
              addEducation({ degree: '', institution: '', startDate: '', endDate: '' })
            }
            className="text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Agregar
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="relative p-4 border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-neutral-50/50 dark:bg-neutral-800/20 flex flex-col gap-3"
            >
              <button
                onClick={() => removeEducation(edu.id)}
                className="absolute -top-3 -right-3 p-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-full shadow-sm transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <input
                className="p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none font-semibold text-sm"
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                placeholder="Título (Ej. Ingeniería...)"
              />
              <input
                className="p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                value={edu.institution}
                onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                placeholder="Institución"
              />
              <div className="flex gap-3">
                <input
                  className="flex-1 min-w-0 p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                  value={edu.startDate}
                  onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                  placeholder="Inicio"
                />
                <input
                  className="flex-1 min-w-0 p-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-xs"
                  value={edu.endDate}
                  onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                  placeholder="Fin"
                />
              </div>
            </div>
          ))}
          {education.length === 0 && (
            <p className="text-sm text-neutral-400 text-center italic py-2">
              No hay educación añadida.
            </p>
          )}
        </div>
      </section>

      {/* Skills */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-500">
            <Code className="w-5 h-5" />
            <h3 className="text-lg font-bold">Habilidades</h3>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <input
              id="skillInput"
              className="flex-1 p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
              placeholder="Añadir habilidad (Ej. React)"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const val = e.currentTarget.value.trim();
                  if (val && !skills.includes(val)) {
                    addSkill(val);
                    e.currentTarget.value = '';
                  }
                }
              }}
            />
            <button
              onClick={() => {
                const input = document.getElementById('skillInput') as HTMLInputElement;
                const val = input.value.trim();
                if (val && !skills.includes(val)) {
                  addSkill(val);
                  input.value = '';
                }
              }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 rounded-xl font-bold transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-lg text-sm font-medium"
              >
                {skill}
                <button
                  onClick={() => removeSkill(skill)}
                  className="hover:text-red-500 transition-colors"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>
      </section>
    </aside>
  );
}
