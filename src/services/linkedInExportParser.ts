import { useCVStore } from '../store/useCVStore';

/**
 * Parsea un texto CSV en un array de objetos.
 * Maneja celdas con comas dentro de comillas.
 */
const parseCSV = (text: string): Record<string, string>[] => {
    const lines = text.trim().split('\n');
    if (lines.length < 2) return [];

    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));

    return lines.slice(1).map(line => {
        // Parseo robusto: respeta comas dentro de comillas
        const values: string[] = [];
        let current = '';
        let inQuotes = false;
        for (const char of line) {
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                values.push(current.trim());
                current = '';
            } else {
                current += char;
            }
        }
        values.push(current.trim());

        return headers.reduce<Record<string, string>>((obj, header, i) => {
            obj[header] = (values[i] || '').replace(/^"|"$/g, '');
            return obj;
        }, {});
    });
};

/**
 * Lee un File como texto
 */
const readFileText = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target?.result as string);
        reader.onerror = () => reject(new Error(`Error al leer el archivo: ${file.name}`));
        reader.readAsText(file, 'UTF-8');
    });

/**
 * Procesa los archivos CSV del Export de LinkedIn y los carga en el store de Zustand.
 * Se aceptan parcialmente: no todos los archivos son obligatorios.
 */
export const parseLinkedInExport = async (files: FileList | File[]): Promise<void> => {
    const store = useCVStore.getState();

    // Limpiar datos anteriores
    store.experience.forEach(e => store.removeExperience(e.id));
    store.education.forEach(e => store.removeEducation(e.id));

    const fileArray = Array.from(files);
    const findFile = (name: string) =>
        fileArray.find(f => f.name.toLowerCase().includes(name.toLowerCase()));

    // --- Profile.csv: Nombre, Headline, etc. ---
    const profileFile = findFile('Profile');
    if (profileFile) {
        const rows = parseCSV(await readFileText(profileFile));
        if (rows[0]) {
            const row = rows[0];
            const firstName = row['First Name'] || row['Nombre'] || '';
            const lastName = row['Last Name'] || row['Apellido'] || '';
            const headline = row['Headline'] || row['Titular'] || '';
            const summary = row['Summary'] || row['Resumen'] || '';

            store.setPersonalInfo({
                name: `${firstName} ${lastName}`.trim(),
                title: headline,
                summary: summary,
            });
        }
    }

    // --- Positions.csv: Experiencia Laboral ---
    const positionsFile = findFile('Positions');
    if (positionsFile) {
        const rows = parseCSV(await readFileText(positionsFile));
        rows.forEach(row => {
            const title = row['Title'] || row['Título'] || '';
            const company = row['Company Name'] || row['Nombre de la empresa'] || '';
            const startDate = row['Started On'] || row['Fecha de inicio'] || '';
            const endDate = row['Finished On'] || row['Fecha de finalización'] || 'Presente';
            const description = row['Description'] || row['Descripción'] || '';
            if (title || company) {
                store.addExperience({ position: title, company, startDate, endDate, description });
            }
        });
    }

    // --- Education.csv: Educación ---
    const educationFile = findFile('Education');
    if (educationFile) {
        const rows = parseCSV(await readFileText(educationFile));
        rows.forEach(row => {
            const degree = row['Degree Name'] || row['Nombre del título'] || '';
            const field = row['Field Of Study'] || row['Campo de estudio'] || '';
            const school = row['School Name'] || row['Nombre de la institución'] || '';
            const startDate = row['Start Date'] || row['Fecha de inicio'] || '';
            const endDate = row['End Date'] || row['Fecha de finalización'] || '';
            if (degree || school) {
                store.addEducation({
                    degree: [degree, field].filter(Boolean).join(' - '),
                    institution: school,
                    startDate,
                    endDate,
                });
            }
        });
    }

    // --- Skills.csv: Habilidades ---
    const skillsFile = findFile('Skills');
    if (skillsFile) {
        const rows = parseCSV(await readFileText(skillsFile));
        const skills = rows
            .map(row => row['Name'] || row['Nombre'] || '')
            .filter(Boolean);
        if (skills.length > 0) {
            store.setSkills(skills);
        }
    }
};
