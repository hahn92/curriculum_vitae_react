import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { useCVStore, type CVContent } from '../../store/useCVStore';
import { templates } from './index';

const cv: CVContent = {
  personalInfo: {
    name: 'Ana García',
    title: 'Ingeniera',
    email: 'ana@example.com',
    phone: '+34 600 000 000',
    summary: 'Resumen de prueba.',
  },
  experience: [
    {
      position: 'Directora Técnica',
      company: 'Acme',
      startDate: 'septiembre de 2019',
      endDate: 'Presente',
      description: 'Primera línea.\nSegunda línea.',
    },
  ],
  education: [
    { degree: 'Grado en Física', institution: 'Universidad', startDate: '2010', endDate: '2014' },
  ],
  // LinkedIn puede exportar la misma habilidad dos veces.
  skills: ['React', 'React', 'Docker'],
};

const blank: CVContent = {
  personalInfo: { name: '', title: '', email: '', phone: '', summary: '' },
  experience: [],
  education: [],
  skills: [],
};

const classesOf = (root: HTMLElement) =>
  [...root.querySelectorAll('[class]')].flatMap((el) =>
    (el.getAttribute('class') ?? '').split(/\s+/)
  );

it('cada plantilla tiene un id y un nombre únicos', () => {
  expect(new Set(templates.map((t) => t.id)).size).toBe(templates.length);
  expect(new Set(templates.map((t) => t.name)).size).toBe(templates.length);
});

describe.each(templates)('plantilla $id', ({ component: Template }) => {
  const consoleError = vi.spyOn(console, 'error');

  beforeEach(() => {
    consoleError.mockReset();
    useCVStore.getState().loadCV(cv);
  });

  afterEach(cleanup);

  it('muestra todos los datos sin avisos de React', () => {
    const { container } = render(<Template />);

    const text = container.textContent ?? '';
    const { personalInfo, experience, education } = cv;
    for (const value of [
      ...Object.values(personalInfo),
      ...Object.values(experience[0]),
      ...Object.values(education[0]),
      'Docker',
    ]) {
      expect(text).toContain(value);
    }
    expect(consoleError).not.toHaveBeenCalled();
  });

  it('no añade comillas al resumen ni usa títulos en inglés', () => {
    const { container } = render(<Template />);

    expect(container.textContent).not.toMatch(/["“”]/);
    expect(container.textContent).not.toMatch(/skills|expertise|experience|education|about|stack/i);
  });

  it('cumple las reglas de impresión', () => {
    const { container } = render(<Template />);

    const classes = classesOf(container);
    // Chrome evalúa los media queries a ~730 px al imprimir.
    expect(classes.filter((c) => /^(sm|md|lg|xl|2xl):/.test(c))).toEqual([]);
    // Las sombras salen en el PDF como recuadros grises en varios visores.
    expect(classes.filter((c) => /^(shadow|ring)(-|$)/.test(c))).toEqual([]);
    expect(classes).toContain('print:pb-0');
    // break-after: avoid no se aplica a títulos en línea: se quedarían solos al pie de página.
    for (const title of container.querySelectorAll('h2, h3, h4')) {
      expect(title).not.toHaveClass('inline-block');
    }
    expect(container.querySelectorAll('.cv-entry').length).toBeGreaterThanOrEqual(2);
    expect(container.querySelector('.cv-entry .cv-desc')).toHaveClass('whitespace-pre-line');
  });

  it('apila secciones y registros en bloque, no en flex', () => {
    const { container } = render(<Template />);

    // Al partir una pila flex entre páginas, Chrome monta un bloque sobre el anterior y deja
    // títulos solos al pie. La separación va con space-y-*.
    const stacked = [...container.querySelectorAll('section, .cv-entry')].filter((el) =>
      el.parentElement?.classList.contains('flex-col')
    );
    expect(stacked.map((el) => el.parentElement?.className)).toEqual([]);
  });

  it('en dos columnas, la lateral va antes y los registros pueden rodearla', () => {
    const { container } = render(<Template />);
    const columns = container.querySelector('.cv-columns');
    if (!columns) return;

    expect([...columns.children].map((el) => el.classList[0])).toEqual(['cv-side', 'cv-main']);
    // Un registro flex no rodea el flotante: seguiría estrecho en las páginas sin lateral.
    for (const entry of columns.querySelectorAll('.cv-main .cv-entry')) {
      expect(entry).not.toHaveClass('flex');
    }
  });

  it('un CV en blanco enseña los textos de ejemplo y ninguna sección vacía', () => {
    useCVStore.getState().loadCV(blank);
    const { container } = render(<Template />);

    expect(container.textContent).toContain('Tu Nombre');
    expect(container.querySelector('.cv-entry')).toBeNull();
    expect(container.querySelector('h2, h3')).toBeNull();
  });
});
