import { describe, it, expect } from 'vitest';
import { defaultPaper, paperWidthPx, PAPERS } from './paper';

describe('defaultPaper', () => {
  it('usa Carta en países donde es el papel habitual', () => {
    expect(defaultPaper('es-CO')).toBe('letter');
    expect(defaultPaper('en-US')).toBe('letter');
    expect(defaultPaper('es-MX')).toBe('letter');
  });

  it('usa A4 en el resto', () => {
    expect(defaultPaper('es-ES')).toBe('a4');
    expect(defaultPaper('es-AR')).toBe('a4');
    expect(defaultPaper('de')).toBe('a4');
  });

  it('deduce la región cuando el idioma no la trae', () => {
    expect(defaultPaper('en')).toBe('letter');
    expect(defaultPaper('es')).toBe('a4');
  });

  it('cae en A4 con un idioma inválido o ausente', () => {
    expect(defaultPaper('no es un idioma')).toBe('a4');
    expect(defaultPaper(undefined)).toBe('a4');
  });
});

describe('paperWidthPx', () => {
  it('convierte el ancho del papel a px CSS', () => {
    expect(paperWidthPx(PAPERS.a4)).toBeCloseTo(793.7, 1);
    expect(paperWidthPx(PAPERS.letter)).toBeCloseTo(816, 1);
  });
});
