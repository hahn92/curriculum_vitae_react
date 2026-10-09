import { Fragment } from 'react';

interface DateRangeProps {
  start: string;
  end: string;
  className?: string;
}

/**
 * Rango "inicio – fin"; no se pinta si no hay fechas. Cada fecha es un bloque en línea:
 * se mantiene entera si cabe, el salto cae entre las dos fechas (el guion se queda con la
 * primera) y, si una fecha no cabe en su columna, se parte dentro de ella. Nunca se fuerza
 * a una sola línea: en columnas estrechas eso la montaba sobre el texto vecino.
 */
export function DateRange({ start, end, className = '' }: DateRangeProps) {
  const dates = [start, end].map((date) => date.trim()).filter(Boolean);
  if (dates.length === 0) return null;
  return (
    <span className={className}>
      {dates.map((date, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="inline-block max-w-full">
            {date}
            {i < dates.length - 1 && '\u00A0–'}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

interface InlineListProps {
  items: string[];
  separator: string;
  separatorClassName?: string;
  /** Mantener cada elemento en una línea mientras quepa (para habilidades). */
  keepTogether?: boolean;
}

/**
 * Lista en línea "a · b · c". El separador va pegado al elemento anterior con un espacio
 * no separable, así una línea nunca empieza por el separador.
 */
export function InlineList({
  items,
  separator,
  separatorClassName = '',
  keepTogether,
}: InlineListProps) {
  return (
    <>
      {items.map((item, i) => (
        <span key={item}>
          <span className={keepTogether ? 'inline-block max-w-full' : ''}>
            {item}
            {i < items.length - 1 && (
              <span className={separatorClassName}>
                {'\u00A0'}
                {separator}
              </span>
            )}
          </span>
          {i < items.length - 1 && ' '}
        </span>
      ))}
    </>
  );
}
