export type PaperId = 'a4' | 'letter';

export interface Paper {
  label: string;
  widthMm: number;
  heightMm: number;
}

export const PAPERS: Record<PaperId, Paper> = {
  a4: { label: 'A4', widthMm: 210, heightMm: 297 },
  letter: { label: 'Carta', widthMm: 215.9, heightMm: 279.4 },
};

/** Países donde el papel habitual es Carta (Letter); en el resto se usa A4. */
const LETTER_REGIONS = new Set([
  'US',
  'CA',
  'MX',
  'CO',
  'CL',
  'VE',
  'PH',
  'PR',
  'DO',
  'CR',
  'GT',
  'PA',
  'SV',
  'HN',
  'NI',
  'BZ',
]);

/** Papel por defecto según la región del idioma del navegador ("es-CO" → Carta). */
export const defaultPaper = (locale: string | undefined): PaperId => {
  try {
    const region = new Intl.Locale(locale ?? '').maximize().region;
    return region && LETTER_REGIONS.has(region) ? 'letter' : 'a4';
  } catch {
    return 'a4';
  }
};

/** Ancho del papel en px CSS (96 px por pulgada). */
export const paperWidthPx = (paper: Paper) => (paper.widthMm / 25.4) * 96;
