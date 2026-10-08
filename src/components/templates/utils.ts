/** "Ago 2021 – Presente"; si falta una de las fechas, solo la otra; si faltan ambas, "". */
export const formatDateRange = (start: string, end: string) =>
  [start, end]
    .map((date) => date.trim())
    .filter(Boolean)
    .join(' – ');

/** Iniciales del primer y el último nombre: "Ana María García" → "AG". */
export const getInitials = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
};
