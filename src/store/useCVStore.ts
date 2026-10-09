import { create } from 'zustand';
import { defaultPaper, type PaperId } from '../paper';

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  summary: string;
}

export interface Experience {
  id: string;
  position: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
}

/** Contenido completo de un CV importado, antes de asignar ids. */
export interface CVContent {
  personalInfo: PersonalInfo;
  experience: Omit<Experience, 'id'>[];
  education: Omit<Education, 'id'>[];
  skills: string[];
}

interface CVState {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: string[];

  /** Sustituye todo el contenido del CV (no la plantilla elegida). */
  loadCV: (content: CVContent) => void;

  setPersonalInfo: (info: Partial<PersonalInfo>) => void;

  addExperience: (exp: Omit<Experience, 'id'>) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;

  addEducation: (edu: Omit<Education, 'id'>) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;

  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
  setSkills: (skills: string[]) => void;

  templateId: string;
  setTemplate: (id: string) => void;

  paper: PaperId;
  setPaper: (paper: PaperId) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useCVStore = create<CVState>((set) => ({
  personalInfo: {
    name: 'Juan Pérez',
    title: 'Desarrollador de Software',
    email: 'juan@example.com',
    phone: '+1 234 567 8900',
    summary: 'Apasionado desarrollador construyendo experiencias web increíbles...',
  },
  experience: [],
  education: [],
  skills: [],

  loadCV: ({ personalInfo, experience, education, skills }) =>
    set({
      personalInfo: { ...personalInfo },
      experience: experience.map((exp) => ({ ...exp, id: generateId() })),
      education: education.map((edu) => ({ ...edu, id: generateId() })),
      skills: [...skills],
    }),

  setPersonalInfo: (info) =>
    set((state) => ({
      personalInfo: { ...state.personalInfo, ...info },
    })),

  addExperience: (exp) =>
    set((state) => ({
      experience: [...state.experience, { ...exp, id: generateId() }],
    })),
  updateExperience: (id, exp) =>
    set((state) => ({
      experience: state.experience.map((e) => (e.id === id ? { ...e, ...exp } : e)),
    })),
  removeExperience: (id) =>
    set((state) => ({
      experience: state.experience.filter((e) => e.id !== id),
    })),

  addEducation: (edu) =>
    set((state) => ({
      education: [...state.education, { ...edu, id: generateId() }],
    })),
  updateEducation: (id, edu) =>
    set((state) => ({
      education: state.education.map((e) => (e.id === id ? { ...e, ...edu } : e)),
    })),
  removeEducation: (id) =>
    set((state) => ({
      education: state.education.filter((e) => e.id !== id),
    })),

  addSkill: (skill) =>
    set((state) => ({
      skills: [...state.skills, skill],
    })),
  removeSkill: (skillToRemove) =>
    set((state) => ({
      skills: state.skills.filter((skill) => skill !== skillToRemove),
    })),
  setSkills: (skills) => set({ skills }),

  templateId: 'modern',
  setTemplate: (templateId) => set({ templateId }),

  paper: defaultPaper(globalThis.navigator?.language),
  setPaper: (paper) => set({ paper }),
}));
