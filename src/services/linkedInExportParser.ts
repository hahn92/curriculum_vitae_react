import { useCVStore, type CVContent } from '../store/useCVStore';
import { parseCSV } from './csv';

type Row = Record<string, string>;

/**
 * Ficheros de la exportación de LinkedIn que se usan, por nombre normalizado
 * (sin extensión, sin sufijo " (1)" del navegador, solo letras en minúscula).
 * Se compara el nombre exacto: con "contiene", `Profile Summary.csv` o
 * `Job Applicant Saved Skills.csv` se tomaban por `Profile.csv` o `Skills.csv`.
 */
const LINKEDIN_FILES = {
  profile: 'profile',
  positions: 'positions',
  education: 'education',
  skills: 'skills',
  emails: 'emailaddresses',
  phones: 'phonenumbers',
} as const;

type LinkedInFile = keyof typeof LINKEDIN_FILES;

export interface CSVSource {
  name: string;
  text: string;
}

const normalizeFileName = (name: string) =>
  name
    .toLowerCase()
    .replace(/\.csv$/, '')
    .replace(/\s*\(\d+\)$/, '')
    .replace(/[^a-z]/g, '');

/** Primer valor no vacío entre varias cabeceras alternativas (inglés / español). */
const pick = (row: Row, ...headers: string[]) =>
  headers.map((h) => row[h]).find((value) => value) ?? '';

const MONTHS_ES: Record<string, string> = {
  jan: 'Ene',
  feb: 'Feb',
  mar: 'Mar',
  apr: 'Abr',
  may: 'May',
  jun: 'Jun',
  jul: 'Jul',
  aug: 'Ago',
  sep: 'Sep',
  oct: 'Oct',
  nov: 'Nov',
  dec: 'Dic',
};

/** LinkedIn exporta las fechas como "Aug 2021"; el CV está en español. */
const formatDate = (raw: string) => {
  const match = raw.match(/^([A-Za-z]{3})[A-Za-z]*\.?\s+(\d{4})$/);
  const month = match && MONTHS_ES[match[1].toLowerCase()];
  return month ? `${month} ${match[2]}` : raw;
};

const isYes = (value: string) => /^(yes|s[ií]|true)$/i.test(value);

const parseProfile = (rows: Row[]) => {
  const row = rows[0];
  if (!row) return {};
  const firstName = pick(row, 'First Name', 'Nombre');
  const lastName = pick(row, 'Last Name', 'Apellido', 'Apellidos');
  return {
    name: `${firstName} ${lastName}`.trim(),
    title: pick(row, 'Headline', 'Titular'),
    summary: pick(row, 'Summary', 'Resumen', 'Extracto'),
  };
};

const parseEmail = (rows: Row[]) => {
  const emails = rows.filter((row) => pick(row, 'Email Address', 'Correo electrónico'));
  const primary =
    emails.find((row) => isYes(pick(row, 'Primary', 'Principal'))) ??
    emails.find((row) => isYes(pick(row, 'Confirmed', 'Confirmado'))) ??
    emails[0];
  return primary ? pick(primary, 'Email Address', 'Correo electrónico') : '';
};

const parsePhone = (rows: Row[]) =>
  rows.map((row) => pick(row, 'Number', 'Número')).find(Boolean) ?? '';

const parsePositions = (rows: Row[]): CVContent['experience'] =>
  rows
    .map((row) => {
      const startDate = formatDate(pick(row, 'Started On', 'Fecha de inicio'));
      const finishedOn = formatDate(pick(row, 'Finished On', 'Fecha de finalización'));
      return {
        position: pick(row, 'Title', 'Título', 'Cargo'),
        company: pick(row, 'Company Name', 'Nombre de la empresa', 'Empresa'),
        startDate,
        // Sin fecha de fin es el puesto actual, pero solo si hay fecha de inicio.
        endDate: finishedOn || (startDate ? 'Presente' : ''),
        description: pick(row, 'Description', 'Descripción'),
      };
    })
    .filter((exp) => exp.position || exp.company);

const parseEducation = (rows: Row[]): CVContent['education'] =>
  rows
    .map((row) => {
      const degree = pick(row, 'Degree Name', 'Nombre del título', 'Título');
      const field = pick(row, 'Field Of Study', 'Campo de estudio');
      return {
        degree: [degree, field].filter(Boolean).join(' - '),
        institution: pick(row, 'School Name', 'Nombre de la institución', 'Institución'),
        startDate: formatDate(pick(row, 'Start Date', 'Fecha de inicio')),
        endDate: formatDate(pick(row, 'End Date', 'Fecha de finalización')),
      };
    })
    .filter((edu) => edu.degree || edu.institution);

const parseSkills = (rows: Row[]) => [
  ...new Set(rows.map((row) => pick(row, 'Name', 'Nombre')).filter(Boolean)),
];

/**
 * Construye el contenido del CV a partir de los CSV de la exportación de LinkedIn.
 * No todos los ficheros son obligatorios; lo que falte queda vacío.
 * Lanza un error si no reconoce ninguno, para no vaciar el CV por un fichero equivocado.
 */
export const extractLinkedInExport = (sources: CSVSource[]): CVContent => {
  const found = new Map<LinkedInFile, Row[]>();
  for (const source of sources) {
    const normalized = normalizeFileName(source.name);
    const kind = (Object.keys(LINKEDIN_FILES) as LinkedInFile[]).find(
      (key) => LINKEDIN_FILES[key] === normalized
    );
    if (kind && !found.has(kind)) found.set(kind, parseCSV(source.text));
  }

  if (found.size === 0) {
    throw new Error(
      'No se reconoció ningún archivo de la exportación de LinkedIn. ' +
        'Sube Profile.csv, Positions.csv, Education.csv o Skills.csv sin cambiarles el nombre.'
    );
  }

  const rows = (kind: LinkedInFile) => found.get(kind) ?? [];
  const profile = parseProfile(rows('profile'));

  return {
    personalInfo: {
      name: profile.name ?? '',
      title: profile.title ?? '',
      email: parseEmail(rows('emails')),
      phone: parsePhone(rows('phones')),
      summary: profile.summary ?? '',
    },
    experience: parsePositions(rows('positions')),
    education: parseEducation(rows('education')),
    skills: parseSkills(rows('skills')),
  };
};

/**
 * Lee los CSV de la exportación de LinkedIn y sustituye con ellos el contenido del CV.
 */
export const parseLinkedInExport = async (files: FileList | File[]): Promise<void> => {
  const sources = await Promise.all(
    Array.from(files).map(async (file) => ({ name: file.name, text: await file.text() }))
  );
  useCVStore.getState().loadCV(extractLinkedInExport(sources));
};
