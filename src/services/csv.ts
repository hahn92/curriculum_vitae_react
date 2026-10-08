/**
 * Parser CSV según RFC 4180, que es lo que exporta LinkedIn.
 *
 * Recorre el texto carácter a carácter (no por líneas) porque los campos entre
 * comillas pueden contener comas, comillas escapadas (`""`) y saltos de línea:
 * el resumen del perfil y las descripciones de los puestos casi siempre los traen.
 */
export const parseCSVRows = (text: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  const endField = () => {
    row.push(field);
    field = '';
  };
  const endRow = () => {
    endField();
    // Las líneas en blanco no son filas.
    if (row.length > 1 || row[0] !== '') rows.push(row);
    row = [];
  };

  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const char = src[i];

    if (inQuotes) {
      if (char === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else if (char === '\r') {
        // CRLF y CR dentro de un campo se normalizan a \n.
        field += '\n';
        if (src[i + 1] === '\n') i++;
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      endField();
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && src[i + 1] === '\n') i++;
      endRow();
    } else {
      field += char;
    }
  }
  if (field !== '' || row.length > 0) endRow();

  return rows;
};

/**
 * Convierte el CSV en objetos indexados por cabecera. Los valores se recortan;
 * los que faltan en filas cortas quedan como cadena vacía.
 */
export const parseCSV = (text: string): Record<string, string>[] => {
  const [header, ...rows] = parseCSVRows(text);
  if (!header || rows.length === 0) return [];

  const keys = header.map((h) => h.trim());
  return rows.map((values) =>
    keys.reduce<Record<string, string>>((obj, key, i) => {
      obj[key] = (values[i] ?? '').trim();
      return obj;
    }, {})
  );
};
