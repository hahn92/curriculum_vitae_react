import { describe, it, expect } from 'vitest';
import { formatDateRange, getInitials } from './utils';

describe('formatDateRange', () => {
  it('une inicio y fin con un guion largo', () => {
    expect(formatDateRange('Ago 2021', 'Presente')).toBe('Ago 2021 – Presente');
  });

  it('no deja un guion suelto si falta una de las fechas', () => {
    expect(formatDateRange('2019', '')).toBe('2019');
    expect(formatDateRange('', '2021')).toBe('2021');
  });

  it('devuelve cadena vacía si no hay fechas', () => {
    expect(formatDateRange(' ', '')).toBe('');
  });
});

describe('getInitials', () => {
  it('toma la inicial del primer y el último nombre', () => {
    expect(getInitials('Ana María García Rodríguez')).toBe('AR');
  });

  it('funciona con un solo nombre y con espacios sobrantes', () => {
    expect(getInitials('  luis  ')).toBe('L');
  });

  it('devuelve cadena vacía sin nombre', () => {
    expect(getInitials('')).toBe('');
  });
});
