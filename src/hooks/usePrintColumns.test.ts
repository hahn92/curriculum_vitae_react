import { describe, expect, it } from 'vitest';
import { mainOutlastsSide } from './usePrintColumns';

// A4: la primera página acaba en 287 mm y cada una de las siguientes añade 277 mm.
const layout = { sideBottom: 200, mainBottom: 250, sideBlock: 0, pageHeight: 297 };

describe('mainOutlastsSide', () => {
  it('no actúa si el CV cabe en una página', () => {
    expect(mainOutlastsSide(layout)).toBe(false);
    expect(mainOutlastsSide({ ...layout, mainBottom: 287 })).toBe(false);
  });

  it('actúa si la experiencia sigue cuando la lateral ya ha terminado', () => {
    expect(mainOutlastsSide({ ...layout, mainBottom: 400 })).toBe(true);
    expect(mainOutlastsSide({ ...layout, sideBottom: 400, mainBottom: 700 })).toBe(true);
  });

  it('no actúa si la lateral llega a la última página: añadiría una hoja en blanco', () => {
    expect(mainOutlastsSide({ ...layout, sideBottom: 300, mainBottom: 500 })).toBe(false);
    expect(mainOutlastsSide({ ...layout, sideBottom: 600, mainBottom: 300 })).toBe(false);
  });

  it('cuenta el hueco que deja un bloque de la lateral al pasar entero de página', () => {
    const tight = { ...layout, sideBottom: 540, mainBottom: 700 };
    expect(mainOutlastsSide(tight)).toBe(true);
    expect(mainOutlastsSide({ ...tight, sideBlock: 60 })).toBe(false);
  });

  it('usa el alto del papel elegido', () => {
    expect(mainOutlastsSide({ ...layout, mainBottom: 280 })).toBe(false);
    expect(mainOutlastsSide({ ...layout, mainBottom: 280, pageHeight: 279.4 })).toBe(true);
  });
});
