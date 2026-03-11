import * as pdfjsLib from 'pdfjs-dist';
import { useCVStore } from '../store/useCVStore';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).href;

/**
 * Extracts text lines from a LinkedIn PDF.
 * LinkedIn PDFs use a two-column layout on page 1 (sidebar x≈22, main content x≈224).
 * Pages 2+ are single-column (x≈224).
 * Returns { main, sidebar } line arrays.
 */
const extractAllLines = async (file: File): Promise<{ main: string[]; sidebar: string[] }> => {
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const mainLines: string[] = [];
  const sidebarLines: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const items = content.items as Array<{ str: string; transform: number[] }>;

    // Detect two-column layout: sidebar exists when some items have very low x (< 100)
    const xValues = items.filter((i) => i.str.trim()).map((i) => i.transform[4]);
    const minX = xValues.length ? Math.min(...xValues) : 999;
    const hasTwoColumns = minX < 100;

    const mainMap = new Map<number, string[]>();
    const sidebarMap = new Map<number, string[]>();

    for (const item of items) {
      if (!item.str.trim()) continue;
      const x = item.transform[4];
      const y = Math.round(item.transform[5]);
      if (y < 20) continue; // skip page number footer

      const map = hasTwoColumns && x < 150 ? sidebarMap : mainMap;
      if (!map.has(y)) map.set(y, []);
      map.get(y)!.push(item.str);
    }

    for (const y of Array.from(mainMap.keys()).sort((a, b) => b - a)) {
      const line = mainMap.get(y)!.join(' ').trim();
      if (line) mainLines.push(line);
    }
    for (const y of Array.from(sidebarMap.keys()).sort((a, b) => b - a)) {
      const line = sidebarMap.get(y)!.join(' ').trim();
      if (line) sidebarLines.push(line);
    }
  }

  return { main: mainLines, sidebar: sidebarLines };
};

// LinkedIn PDF section headers (EN + ES), including two-column sidebar headers
const SECTION_MAP: Record<string, string[]> = {
  summary: ['Summary', 'Resumen', 'Extracto'],
  experience: ['Experience', 'Experiencia', 'Work Experience'],
  education: ['Education', 'Educación', 'Formación académica'],
  skills: [
    'Skills',
    'Aptitudes',
    'Aptitudes y conocimientos',
    'Skills & Endorsements',
    'Aptitudes principales',
  ],
  languages: ['Languages', 'Idiomas'],
  certifications: ['Certifications', 'Certificaciones', 'Licenses & Certifications'],
  volunteer: ['Volunteer Experience', 'Experiencia de voluntariado'],
  projects: ['Projects', 'Proyectos'],
  recommendations: ['Recommendations', 'Recomendaciones'],
  honors: ['Honors & Awards', 'Distinciones y premios'],
  courses: ['Courses', 'Cursos'],
  organizations: ['Organizations', 'Organizaciones'],
  publications: ['Publications', 'Publicaciones'],
};

const ALL_SECTION_LABELS = new Set(
  Object.values(SECTION_MAP)
    .flat()
    .map((s) => s.toLowerCase())
);

const getSectionKey = (line: string): string | null => {
  const lower = line.trim().toLowerCase();
  for (const [key, labels] of Object.entries(SECTION_MAP)) {
    if (labels.some((l) => l.toLowerCase() === lower)) return key;
  }
  return null;
};

// Spanish full month names + abbreviated (EN/ES)
const MONTH_PATTERN =
  'enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|ene|abr|ago|dic';

// Matches "julio de 2023 - marzo de 2026", "Jan 2020 - Present", etc.
const DATE_RANGE_RE = new RegExp(`^(${MONTH_PATTERN})[\\w.]*\\s+(de\\s+)?\\d{4}\\s*[-–]`, 'i');

// Matches "2018 - 2022", "2020 - Present"
const YEAR_RANGE_RE = /^\d{4}\s*[-–]\s*(\d{4}|present|actualidad|presente|current)/i;

// Duration lines like "3 años 9 meses", "1 yr 3 mos"
const DURATION_RE = /^\d+\s*(yr|year|año|mes|month|mo)/i;

// Location lines: end with a country/region name
const LOCATION_RE =
  /(Colombia|Argentina|España|Mexico|México|United States|Remote|D\.C\.|Cundinamarca|Bogotá|Medellín|Cali|Barranquilla|Lima|Buenos Aires|Santiago|Madrid|Barcelona)$/i;

const parseExperiences = (lines: string[]) => {
  // Pass 1: collect all entries (date index, position, company, headerStart)
  type Entry = {
    dateIdx: number;
    position: string;
    company: string;
    startDate: string;
    endDate: string;
    headerStart: number;
  };
  const entries: Entry[] = [];

  for (let i = 0; i < lines.length; i++) {
    if (!DATE_RANGE_RE.test(lines[i]) && !YEAR_RANGE_RE.test(lines[i])) continue;

    const d = i;
    // Strip parenthetical duration "(2 años 9 meses)" from date line before parsing
    const rawDate = lines[d].replace(/\s*\([^)]*\)\s*$/, '').trim();
    const dateMatch = rawDate.match(/^(.+?)\s*[-–]\s*(.+)$/);
    const startDate = dateMatch ? dateMatch[1].trim() : '';
    const rawEnd = dateMatch ? dateMatch[2].trim() : '';
    const endDate = /present|actual/i.test(rawEnd) ? 'Presente' : rawEnd;

    // Look back up to 5 lines to find position and company
    const headerRaw: Array<{ idx: number; line: string }> = [];
    let k = d - 1;
    while (k >= 0 && headerRaw.length < 5) {
      const l = lines[k].trim();
      // Stop if we hit another date line or section header
      if (DATE_RANGE_RE.test(lines[k]) || YEAR_RANGE_RE.test(lines[k])) break;
      if (getSectionKey(lines[k]) !== null) break;
      if (l) headerRaw.unshift({ idx: k, line: l });
      k--;
    }

    // Filter out duration and location lines
    const headerFiltered = headerRaw.filter(
      (h) => !DURATION_RE.test(h.line) && !LOCATION_RE.test(h.line)
    );

    const position = headerFiltered[headerFiltered.length - 1]?.line || '';
    const companyRaw = headerFiltered[headerFiltered.length - 2]?.line || '';

    // If the company candidate is very long (> 60 chars), it's a description line, not a company
    const isValidCompany = !!companyRaw && companyRaw.length <= 60;
    const company = isValidCompany ? companyRaw.split(/[·•]/)[0].trim() : '';

    // headerStart: where this entry's header begins (for the previous entry's description end)
    // Use company line if valid, otherwise fall back to position line
    const headerStartEntry = isValidCompany
      ? headerFiltered[headerFiltered.length - 2]
      : headerFiltered[headerFiltered.length - 1];
    const headerStart = headerStartEntry?.idx ?? d;

    entries.push({ dateIdx: d, position, company, startDate, endDate, headerStart });
  }

  // Pass 2: collect descriptions using headerStart of next entry as the stop boundary
  const results: {
    position: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string;
  }[] = [];

  for (let n = 0; n < entries.length; n++) {
    const { dateIdx: d, position, company, startDate, endDate } = entries[n];
    // Description ends at the position line of the next entry (exclusive)
    const descEnd = n + 1 < entries.length ? entries[n + 1].headerStart : lines.length;

    const descLines: string[] = [];
    for (let j = d + 1; j < descEnd; j++) {
      const l = lines[j].trim();
      if (!l) continue;
      if (DATE_RANGE_RE.test(lines[j]) || YEAR_RANGE_RE.test(lines[j])) break;
      if (getSectionKey(lines[j]) !== null) break;
      if (DURATION_RE.test(l) || LOCATION_RE.test(l)) continue;
      descLines.push(l);
    }

    if (position) {
      results.push({ position, company, startDate, endDate, description: descLines.join('\n') });
    }
  }

  // Propagate company forward for multi-role entries under same company
  let lastCompany = '';
  for (const r of results) {
    if (!r.company && lastCompany) {
      r.company = lastCompany;
    } else {
      lastCompany = r.company || lastCompany;
    }
  }

  return results;
};

const parseEducation = (lines: string[]) => {
  const results: {
    degree: string;
    institution: string;
    startDate: string;
    endDate: string;
  }[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.includes('·')) continue;

    const dotIdx = line.indexOf('·');
    const degreeEnd = line.substring(0, dotIdx).trim();
    const datesPart = line.substring(dotIdx + 1).trim();

    // Extract dates: "(febrero de 2020 - abril de 2024)" or "(2018 - 2019)"
    const datesMatch = datesPart.match(/\(([^)]+)\)/);
    const datesStr = datesMatch ? datesMatch[1] : datesPart;
    const dateSplit = datesStr.match(/^(.+?)\s*[-–]\s*(.+)$/);
    const startDate = dateSplit ? dateSplit[1].trim() : '';
    const rawEnd = dateSplit ? dateSplit[2].trim() : '';
    const endDate = /present|actual/i.test(rawEnd) ? 'Presente' : rawEnd;

    // Build full degree: check if previous line is a degree continuation (long line)
    let degree = degreeEnd;
    let institutionIdx = i - 1;
    if (i > 0) {
      const prevLine = lines[i - 1]?.trim() || '';
      // If previous line is long (>40 chars), it's a degree continuation, not institution
      if (
        prevLine.length > 40 &&
        !prevLine.includes('·') &&
        getSectionKey(prevLine) === null &&
        !DATE_RANGE_RE.test(prevLine) &&
        !YEAR_RANGE_RE.test(prevLine)
      ) {
        degree = prevLine + ' ' + degree;
        institutionIdx = i - 2;
      }
    }

    const institution = institutionIdx >= 0 ? lines[institutionIdx]?.trim() || '' : '';

    if (institution && !ALL_SECTION_LABELS.has(institution.toLowerCase())) {
      results.push({ degree: degree.trim(), institution, startDate, endDate });
    }
  }

  return results;
};

const splitSections = (lines: string[]): Record<string, string[]> => {
  const sections: Record<string, string[]> = {};
  let current = '';
  for (const line of lines) {
    const key = getSectionKey(line);
    if (key !== null) {
      current = key;
      sections[key] = [];
    } else if (current) {
      sections[current].push(line);
    }
  }
  return sections;
};

/** Parses a LinkedIn Profile.pdf and loads the data into the Zustand store. */
export const parseLinkedInPdf = async (file: File): Promise<void> => {
  const { main: lines, sidebar: sidebarLines } = await extractAllLines(file);
  const store = useCVStore.getState();

  // Clear existing data
  store.experience.forEach((e) => store.removeExperience(e.id));
  store.education.forEach((e) => store.removeEducation(e.id));
  store.setSkills([]);

  // Header: main-column lines before the first section header
  const headerLines: string[] = [];
  for (const line of lines) {
    if (getSectionKey(line) !== null) break;
    if (line.trim()) headerLines.push(line.trim());
  }

  // Build name: first line, possibly joined with second if it's a short name continuation
  let name = headerLines[0] || '';
  let titleStartIdx = 1;
  const secondLine = headerLines[1] || '';
  if (
    secondLine &&
    /^[A-Za-záéíóúüñÁÉÍÓÚÜÑ\s]+$/.test(secondLine) &&
    secondLine.split(' ').length <= 3 &&
    secondLine.length < 25
  ) {
    name += ' ' + secondLine;
    titleStartIdx = 2;
  }

  // Build title: lines after name that look like a job title (before location lines)
  const titleParts: string[] = [];
  for (let i = titleStartIdx; i < headerLines.length; i++) {
    const l = headerLines[i];
    // Stop at location line (City, Country format)
    if (/^[A-ZÁÉÍÓÚÑ][^|]+,\s+[A-ZÁÉÍÓÚÑ]/.test(l) && !l.includes('|')) break;
    titleParts.push(l);
  }
  // Join title parts; LinkedIn often ends intermediate title lines with "|"
  const title = titleParts
    .join(' ')
    .replace(/\|\s*\|/g, '|')
    .replace(/\s*\|\s*$/, '')
    .trim();

  // Extract email and phone from header lines
  let email = '';
  let phone = '';
  for (const l of headerLines) {
    if (!email) {
      const m = l.match(/[\w.+-]+@[\w-]+\.\w+/);
      if (m) email = m[0];
    }
    if (!phone) {
      const m = l.match(/\+?[\d][\d\s-]{7,}/);
      if (m) phone = m[0].trim();
    }
  }

  // Also check sidebar for email/phone
  for (const l of sidebarLines) {
    if (!email) {
      const m = l.match(/[\w.+-]+@[\w-]+\.\w+/);
      if (m) email = m[0];
    }
    if (!phone) {
      const m = l.match(/\+?[\d][\d\s-]{7,}/);
      if (m) phone = m[0].trim();
    }
  }

  store.setPersonalInfo({ name, title, email, phone });

  // Split main lines into sections
  const sections = splitSections(lines);

  // Summary
  const summaryLines = sections['summary'] || [];
  if (summaryLines.length) {
    store.setPersonalInfo({ summary: summaryLines.filter((l) => l.trim()).join(' ') });
  }

  // Experience
  const expLines = sections['experience'] || [];
  if (expLines.length) {
    parseExperiences(expLines).forEach((exp) => store.addExperience(exp));
  }

  // Education
  const eduLines = sections['education'] || [];
  if (eduLines.length) {
    parseEducation(eduLines).forEach((edu) => store.addEducation(edu));
  }

  // Skills: combine main-column skills section with sidebar "Aptitudes" section
  const mainSkillLines = sections['skills'] || [];
  const sidebarSections = splitSections(sidebarLines);
  const sidebarSkillLines = sidebarSections['skills'] || [];
  // Also grab sidebar certifications as additional skills context
  const allSkillLines = [...mainSkillLines, ...sidebarSkillLines];
  const skills = allSkillLines
    .flatMap((l) => l.split(/[,·•|]/))
    .map((s) => s.trim())
    .filter((s) => s.length > 1 && s.length < 60 && !ALL_SECTION_LABELS.has(s.toLowerCase()));
  if (skills.length) {
    store.setSkills(skills);
  }
};
