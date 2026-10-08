import { describe, it, expect, beforeEach } from 'vitest';
import { parseLinkedInExport } from './linkedInExportParser';
import { useCVStore } from '../store/useCVStore';

const csv = (name: string, lines: string[]) =>
  new File([lines.join('\n')], name, { type: 'text/csv' });

// Ficheros con la cabecera y el orden de columnas reales de la exportación de LinkedIn.
const PROFILE = csv('Profile.csv', [
  'First Name,Last Name,Maiden Name,Address,Birth Date,Headline,Summary,Industry,Zip Code,Geo Location,Twitter Handles,Websites,Instant Messengers',
  'Ana,García,,,,"Ingeniera de Software | React, Node.js","Más de 8 años construyendo productos web.',
  '',
  'Me apasiona el código limpio y el ""testing"".",Software Development,,"Bogotá, Colombia",,,',
]);

const POSITIONS = csv('Positions.csv', [
  'Company Name,Title,Description,Location,Started On,Finished On',
  'Globant,Senior Frontend Engineer,"Lideré la migración a React 19.',
  '- Reduje el tiempo de carga un 40%.',
  '- Mentoría a 4 desarrolladores.","Bogotá, Colombia",Aug 2021,',
  '"Rappi, Inc.",Frontend Developer,Desarrollo de la app web de pedidos.,Bogotá,Jan 2018,Jul 2021',
]);

const EDUCATION = csv('Education.csv', [
  'School Name,Start Date,End Date,Notes,Degree Name,Activities',
  'Universidad Nacional de Colombia,2012,2017,,Ingeniería de Sistemas,"Grupo de investigación, monitorías"',
  'SENA,,,,,',
]);

const SKILLS = csv('Skills.csv', ['Name', 'React', 'TypeScript', 'Node.js', '']);

const EMAILS = csv('Email Addresses.csv', [
  'Email Address,Confirmed,Primary,Updated On',
  'viejo@correo.com,Yes,No,"1/2/15, 9:00 AM"',
  'ana@correo.com,Yes,Yes,"3/14/20, 10:22 AM"',
]);

const PHONES = csv('PhoneNumbers.csv', ['Extension,Number,Type', ',+57 300 123 4567,Mobile']);

const state = () => useCVStore.getState();
const withoutIds = <T extends { id: string }>(items: T[]) =>
  items.map((item) => {
    const copy: Partial<T> = { ...item };
    delete copy.id;
    return copy;
  });

describe('parseLinkedInExport', () => {
  beforeEach(() => {
    useCVStore.setState(useCVStore.getInitialState(), true);
  });

  describe('con una exportación real de LinkedIn', () => {
    it('importa el perfil completo, incluido el resumen multilínea con comillas', async () => {
      await parseLinkedInExport([PROFILE, EMAILS, PHONES]);

      expect(state().personalInfo).toEqual({
        name: 'Ana García',
        title: 'Ingeniera de Software | React, Node.js',
        email: 'ana@correo.com',
        phone: '+57 300 123 4567',
        summary:
          'Más de 8 años construyendo productos web.\n\nMe apasiona el código limpio y el "testing".',
      });
    });

    it('no convierte las líneas de una descripción multilínea en experiencias falsas', async () => {
      await parseLinkedInExport([POSITIONS]);

      expect(withoutIds(state().experience)).toEqual([
        {
          position: 'Senior Frontend Engineer',
          company: 'Globant',
          startDate: 'Ago 2021',
          endDate: 'Presente',
          description:
            'Lideré la migración a React 19.\n- Reduje el tiempo de carga un 40%.\n- Mentoría a 4 desarrolladores.',
        },
        {
          position: 'Frontend Developer',
          company: 'Rappi, Inc.',
          startDate: 'Ene 2018',
          endDate: 'Jul 2021',
          description: 'Desarrollo de la app web de pedidos.',
        },
      ]);
    });

    it('importa la educación aunque falten título o fechas', async () => {
      await parseLinkedInExport([EDUCATION]);

      expect(withoutIds(state().education)).toEqual([
        {
          degree: 'Ingeniería de Sistemas',
          institution: 'Universidad Nacional de Colombia',
          startDate: '2012',
          endDate: '2017',
        },
        { degree: '', institution: 'SENA', startDate: '', endDate: '' },
      ]);
    });

    it('importa las habilidades ignorando filas vacías', async () => {
      await parseLinkedInExport([SKILLS]);

      expect(state().skills).toEqual(['React', 'TypeScript', 'Node.js']);
    });

    it('no deja los datos de ejemplo cuando la exportación no trae email ni teléfono', async () => {
      await parseLinkedInExport([PROFILE]);

      expect(state().personalInfo.email).toBe('');
      expect(state().personalInfo.phone).toBe('');
    });

    it('elige Profile.csv aunque se suba la carpeta entera con otros ficheros parecidos', async () => {
      const decoy = csv('Profile Summary.csv', ['Profile Summary', 'Texto que no es el perfil']);
      const savedSkills = csv('Job Applicant Saved Skills.csv', ['Name', 'No es una aptitud']);

      await parseLinkedInExport([decoy, savedSkills, PROFILE, SKILLS]);

      expect(state().personalInfo.name).toBe('Ana García');
      expect(state().skills).toEqual(['React', 'TypeScript', 'Node.js']);
    });

    it('reconoce ficheros renombrados por el navegador al descargarlos dos veces', async () => {
      const renamed = new File([await SKILLS.text()], 'Skills (1).csv', { type: 'text/csv' });

      await parseLinkedInExport([renamed]);

      expect(state().skills).toEqual(['React', 'TypeScript', 'Node.js']);
    });

    it('tolera BOM y finales de línea de Windows (CRLF)', async () => {
      const text = '\uFEFFName\r\nReact\r\nDocker\r\n';
      const skills = new File([text], 'Skills.csv', { type: 'text/csv' });

      await parseLinkedInExport([skills]);

      expect(state().skills).toEqual(['React', 'Docker']);
    });
  });

  describe('al reimportar', () => {
    it('sustituye por completo los datos de la importación anterior', async () => {
      await parseLinkedInExport([PROFILE, POSITIONS, EDUCATION, SKILLS]);

      await parseLinkedInExport([csv('Skills.csv', ['Name', 'Go'])]);

      expect(state().experience).toEqual([]);
      expect(state().education).toEqual([]);
      expect(state().skills).toEqual(['Go']);
      expect(state().personalInfo.name).toBe('');
    });

    it('conserva la plantilla elegida', async () => {
      useCVStore.getState().setTemplate('academic');

      await parseLinkedInExport([SKILLS]);

      expect(state().templateId).toBe('academic');
    });
  });

  describe('compatibilidad', () => {
    it('acepta cabeceras en español', async () => {
      const profile = csv('Profile.csv', [
        '"Nombre","Apellido","Titular","Resumen"',
        '"Ana","García","Ingeniera de Software","Resumen test"',
      ]);
      const positions = csv('Positions.csv', [
        '"Título","Nombre de la empresa","Fecha de inicio","Fecha de finalización","Descripción"',
        '"Desarrollador","Amazon","Ene 2018","Dic 2019","Varios"',
      ]);
      const education = csv('Education.csv', [
        '"Nombre de la institución","Nombre del título","Campo de estudio","Fecha de inicio","Fecha de finalización"',
        '"Univ Y","Licenciatura","Física","2005","2010"',
      ]);
      const skills = csv('Skills.csv', ['"Nombre"', '"Python"', '"Java"']);

      await parseLinkedInExport([profile, positions, education, skills]);

      expect(state().personalInfo).toMatchObject({
        name: 'Ana García',
        title: 'Ingeniera de Software',
        summary: 'Resumen test',
      });
      expect(withoutIds(state().experience)).toEqual([
        {
          position: 'Desarrollador',
          company: 'Amazon',
          startDate: 'Ene 2018',
          endDate: 'Dic 2019',
          description: 'Varios',
        },
      ]);
      expect(withoutIds(state().education)).toEqual([
        {
          degree: 'Licenciatura - Física',
          institution: 'Univ Y',
          startDate: '2005',
          endDate: '2010',
        },
      ]);
      expect(state().skills).toEqual(['Python', 'Java']);
    });

    it('une el título y el campo de estudio de exportaciones antiguas', async () => {
      const education = csv('Education.csv', [
        '"School Name","Degree Name","Field Of Study","Start Date","End Date"',
        '"Universidad X","Ingeniería","Computación","2010","2015"',
      ]);

      await parseLinkedInExport([education]);

      expect(state().education[0].degree).toBe('Ingeniería - Computación');
    });

    it('no inventa "Presente" si el puesto no tiene ninguna fecha', async () => {
      const positions = csv('Positions.csv', [
        'Company Name,Title,Started On,Finished On',
        'Google,Dev,,',
      ]);

      await parseLinkedInExport([positions]);

      expect(state().experience[0]).toMatchObject({ startDate: '', endDate: '' });
    });

    it('omite filas de puestos sin cargo ni empresa', async () => {
      const positions = csv('Positions.csv', [
        'Company Name,Title,Started On,Finished On',
        ',,Jan 2020,Dec 2020',
      ]);

      await parseLinkedInExport([positions]);

      expect(state().experience).toEqual([]);
    });

    it('avisa y no toca el CV si ningún fichero es de la exportación', async () => {
      await parseLinkedInExport([PROFILE]);

      const result = parseLinkedInExport([csv('random.csv', ['data'])]);

      await expect(result).rejects.toThrow(/No se reconoció ningún archivo/);
      expect(state().personalInfo.name).toBe('Ana García');
    });

    it('no falla con ficheros que no reconoce ni con CSV vacíos', async () => {
      const files = [
        csv('random.csv', ['data']),
        csv('Profile.csv', ['First Name,Last Name']),
        csv('Skills.csv', ['x']),
      ];

      await expect(parseLinkedInExport(files)).resolves.toBeUndefined();
      expect(state().skills).toEqual([]);
    });
  });
});
