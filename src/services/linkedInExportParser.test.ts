import { describe, it, expect, vi, beforeEach } from 'vitest';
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
  beforeEach(() => {
    vi.clearAllMocks();
  });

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

  it('debería retornar array vacío para CSV con solo headers (sin filas)', async () => {
    const csvContent = '"First Name","Last Name","Headline","Summary"';
    const profileFile = new File([csvContent], 'Profile.csv', { type: 'text/csv' });

    await parseLinkedInExport([profileFile]);

    expect(mockSetPersonalInfo).not.toHaveBeenCalled();
  });

  it('debería retornar array vacío para CSV con una sola línea sin salto', async () => {
    const csvContent = 'x';
    const profileFile = new File([csvContent], 'Profile.csv', { type: 'text/csv' });

    await parseLinkedInExport([profileFile]);

    expect(mockSetPersonalInfo).not.toHaveBeenCalled();
  });

  it('debería parsear campos en español del archivo Profile.csv', async () => {
    const csvContent =
      '"Nombre","Apellido","Titular","Resumen"\n"Ana","García","Ingeniera de Software","Resumen test"';
    const profileFile = new File([csvContent], 'Profile.csv', { type: 'text/csv' });

    await parseLinkedInExport([profileFile]);

    expect(mockSetPersonalInfo).toHaveBeenCalledWith({
      name: 'Ana García',
      title: 'Ingeniera de Software',
      summary: 'Resumen test',
    });
  });

  it('debería usar "Presente" como endDate por defecto en Positions.csv', async () => {
    const csvContent =
      '"Title","Company Name","Started On","Description"\n"Dev","Google","Jan 2020","Coding"';
    const positionsFile = new File([csvContent], 'Positions.csv', { type: 'text/csv' });

    await parseLinkedInExport([positionsFile]);

    expect(mockAddExperience).toHaveBeenCalledWith(
      expect.objectContaining({ endDate: 'Presente' })
    );
  });

  it('debería omitir filas de Positions.csv sin título ni empresa', async () => {
    const csvContent =
      '"Title","Company Name","Started On","Finished On","Description"\n"","","Jan 2020","Dec 2020","desc"';
    const positionsFile = new File([csvContent], 'Positions.csv', { type: 'text/csv' });

    await parseLinkedInExport([positionsFile]);

    expect(mockAddExperience).not.toHaveBeenCalled();
  });

  it('debería parsear campos en español del archivo Education.csv', async () => {
    const csvContent =
      '"Nombre de la institución","Nombre del título","Campo de estudio","Fecha de inicio","Fecha de finalización"\n"Univ Y","Licenciatura","Física","2005","2010"';
    const educationFile = new File([csvContent], 'Education.csv', { type: 'text/csv' });

    await parseLinkedInExport([educationFile]);

    expect(mockAddEducation).toHaveBeenCalledWith({
      degree: 'Licenciatura - Física',
      institution: 'Univ Y',
      startDate: '2005',
      endDate: '2010',
    });
  });

  it('debería omitir filas de Education.csv sin título ni institución', async () => {
    const csvContent =
      '"School Name","Degree Name","Field Of Study","Start Date","End Date"\n"","","Computación","2010","2015"';
    const educationFile = new File([csvContent], 'Education.csv', { type: 'text/csv' });

    await parseLinkedInExport([educationFile]);

    expect(mockAddEducation).not.toHaveBeenCalled();
  });

  it('debería parsear habilidades con header en español (Nombre)', async () => {
    const csvContent = '"Nombre"\n"Python"\n"Java"';
    const skillsFile = new File([csvContent], 'Skills.csv', { type: 'text/csv' });

    await parseLinkedInExport([skillsFile]);

    expect(mockSetSkills).toHaveBeenCalledWith(['Python', 'Java']);
  });

  it('no debería llamar setSkills si no hay habilidades válidas', async () => {
    const csvContent = '"Name"\n""\n""';
    const skillsFile = new File([csvContent], 'Skills.csv', { type: 'text/csv' });

    await parseLinkedInExport([skillsFile]);

    expect(mockSetSkills).not.toHaveBeenCalled();
  });

  it('debería manejar valores con comas dentro de comillas en CSV', async () => {
    const csvContent =
      '"Title","Company Name","Started On","Finished On","Description"\n"Dev, Senior","Google, Inc","Jan 2020","Dec 2020","Worked on many things"';
    const positionsFile = new File([csvContent], 'Positions.csv', { type: 'text/csv' });

    await parseLinkedInExport([positionsFile]);

    expect(mockAddExperience).toHaveBeenCalledWith(
      expect.objectContaining({ position: 'Dev, Senior', company: 'Google, Inc' })
    );
  });

  it('no debería fallar cuando no se pasan archivos reconocibles', async () => {
    const randomFile = new File(['data'], 'random.csv', { type: 'text/csv' });

    await expect(parseLinkedInExport([randomFile])).resolves.toBeUndefined();
  });

  it('debería manejar filas CSV con menos valores que headers', async () => {
    const csvContent =
      '"Title","Company Name","Started On","Finished On","Description"\n"Dev","Google"';
    const positionsFile = new File([csvContent], 'Positions.csv', { type: 'text/csv' });

    await parseLinkedInExport([positionsFile]);

    expect(mockAddExperience).toHaveBeenCalledWith(
      expect.objectContaining({
        position: 'Dev',
        company: 'Google',
        startDate: '',
        endDate: 'Presente',
      })
    );
  });

  it('debería parsear Education con solo school (sin degree)', async () => {
    const csvContent =
      '"School Name","Degree Name","Field Of Study","Start Date","End Date"\n"Universidad Z","","","2000","2004"';
    const educationFile = new File([csvContent], 'Education.csv', { type: 'text/csv' });

    await parseLinkedInExport([educationFile]);

    expect(mockAddEducation).toHaveBeenCalledWith({
      degree: '',
      institution: 'Universidad Z',
      startDate: '2000',
      endDate: '2004',
    });
  });

  it('debería usar string vacío cuando faltan fechas en Education.csv', async () => {
    const csvContent = '"School Name","Degree Name"\n"Universidad W","Doctorado"';
    const educationFile = new File([csvContent], 'Education.csv', { type: 'text/csv' });

    await parseLinkedInExport([educationFile]);

    expect(mockAddEducation).toHaveBeenCalledWith({
      degree: 'Doctorado',
      institution: 'Universidad W',
      startDate: '',
      endDate: '',
    });
  });

  it('debería usar string vacío cuando faltan nombre, headline y resumen en Profile.csv', async () => {
    const csvContent = '"Email"\n"test@example.com"';
    const profileFile = new File([csvContent], 'Profile.csv', { type: 'text/csv' });

    await parseLinkedInExport([profileFile]);

    expect(mockSetPersonalInfo).toHaveBeenCalledWith({
      name: '',
      title: '',
      summary: '',
    });
  });
});
