import { describe, it, expect, vi } from 'vitest';
import { parseLinkedInExport } from './linkedInExportParser';

// Mock de useCVStore
const mockSetPersonalInfo = vi.fn();
const mockAddExperience = vi.fn();
const mockAddEducation = vi.fn();
const mockSetSkills = vi.fn();

vi.mock('../store/useCVStore', () => ({
  useCVStore: {
    getState: () => ({
      experience: [],
      education: [],
      setPersonalInfo: mockSetPersonalInfo,
      addExperience: mockAddExperience,
      addEducation: mockAddEducation,
      setSkills: mockSetSkills,
      removeExperience: vi.fn(),
      removeEducation: vi.fn(),
    }),
  },
}));

describe('linkedInExportParser', () => {
  it('debería parsear correctamente el archivo Profile.csv', async () => {
    const csvContent =
      '"First Name","Last Name","Headline","Summary"\n"Juan","Perez","Senior Software Engineer","Apasionado por el código"';
    const profileFile = new File([csvContent], 'Profile.csv', { type: 'text/csv' });

    await parseLinkedInExport([profileFile]);

    expect(mockSetPersonalInfo).toHaveBeenCalledWith({
      name: 'Juan Perez',
      title: 'Senior Software Engineer',
      summary: 'Apasionado por el código',
    });
  });

  it('debería parsear correctamente el archivo Positions.csv (en inglés)', async () => {
    const csvContent =
      '"Title","Company Name","Started On","Finished On","Description"\n"Developer","Google","Jan 2020","Present","Coding"';
    const positionsFile = new File([csvContent], 'Positions.csv', { type: 'text/csv' });

    await parseLinkedInExport([positionsFile]);

    expect(mockAddExperience).toHaveBeenCalledWith({
      position: 'Developer',
      company: 'Google',
      startDate: 'Jan 2020',
      endDate: 'Present',
      description: 'Coding',
    });
  });

  it('debería parsear correctamente el archivo Positions.csv (en español)', async () => {
    const csvContent =
      '"Título","Nombre de la empresa","Fecha de inicio","Fecha de finalización","Descripción"\n"Desarrollador","Amazon","Ene 2018","Dic 2019","Varios"';
    const positionsFile = new File([csvContent], 'Positions.csv', { type: 'text/csv' });

    await parseLinkedInExport([positionsFile]);

    expect(mockAddExperience).toHaveBeenCalledWith({
      position: 'Desarrollador',
      company: 'Amazon',
      startDate: 'Ene 2018',
      endDate: 'Dic 2019',
      description: 'Varios',
    });
  });

  it('debería parsear correctamente el archivo Education.csv', async () => {
    const csvContent =
      '"School Name","Degree Name","Field Of Study","Start Date","End Date"\n"Universidad X","Ingeniería","Computación","2010","2015"';
    const educationFile = new File([csvContent], 'Education.csv', { type: 'text/csv' });

    await parseLinkedInExport([educationFile]);

    expect(mockAddEducation).toHaveBeenCalledWith({
      degree: 'Ingeniería - Computación',
      institution: 'Universidad X',
      startDate: '2010',
      endDate: '2015',
    });
  });

  it('debería parsear correctamente el archivo Skills.csv', async () => {
    const csvContent = '"Name"\n"React"\n"Node.js"';
    const skillsFile = new File([csvContent], 'Skills.csv', { type: 'text/csv' });

    await parseLinkedInExport([skillsFile]);

    expect(mockSetSkills).toHaveBeenCalledWith(['React', 'Node.js']);
  });
});
