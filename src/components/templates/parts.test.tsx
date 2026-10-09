import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { DateRange } from './parts';

const NBSP = String.fromCharCode(0xa0);

describe('DateRange', () => {
  it('pega el guion a la fecha de inicio para que el salto caiga entre las dos fechas', () => {
    const { container } = render(<DateRange start="julio de 2023" end="marzo de 2026" />);

    expect(container.textContent).toBe(`julio de 2023${NBSP}– marzo de 2026`);
  });

  it('muestra solo la fecha disponible, sin guion suelto', () => {
    const { container } = render(<DateRange start="" end="2021" />);

    expect(container.textContent).toBe('2021');
  });

  it('no pinta nada sin fechas', () => {
    const { container } = render(<DateRange start=" " end="" />);

    expect(container.innerHTML).toBe('');
  });
});
