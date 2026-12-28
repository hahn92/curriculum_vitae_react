import { Fragment } from 'react';

interface DateRangeProps {
  start: string;
  end: string;
  className?: string;
  /** Fechas a la derecha del cargo: no lo estrujan y, si son largas, bajan a dos líneas. */
  aside?: boolean;
}

/**
 * Rango "inicio – fin"; no se pinta si no hay fechas. Cada fecha es un bloque en línea:
 * se mantiene entera si cabe, el salto cae entre las dos fechas (el guion se queda con la
 * primera) y, si una fecha no cabe en su columna, se parte dentro de ella. Nunca se fuerza
 * a una sola línea: en columnas estrechas eso la montaba sobre el texto vecino.
 */
export function DateRange({ start, end, className = '', aside }: DateRangeProps) {
  const dates = [start, end].map((date) => date.trim()).filter(Boolean);
  if (dates.length === 0) return null;
  return (
    <span className={`${aside ? 'ml-auto max-w-[45%] shrink-0 text-right ' : ''}${className}`}>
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

/** Email que, si no cabe en su columna, parte primero por la arroba y no a mitad de palabra. */
export function Email({ address }: { address: string }) {
  const at = address.indexOf('@');
  if (at < 0) return <>{address}</>;
  return (
    <>
      {address.slice(0, at)}
      <wbr />
      {address.slice(at)}
    </>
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
        <span key={i}>
          <span className={keepTogether ? 'inline-block max-w-full' : ''}>
            {item}
            {i < items.length - 1 && (
              <span className={separatorClassName}>
                {/* En sans: en algunas serif (Hoefler) este espacio es mucho más ancho */}
                <span className="font-sans">{'\u00A0'}</span>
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
