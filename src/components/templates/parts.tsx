import { formatDateRange } from './utils';

interface DateRangeProps {
  start: string;
  end: string;
  className?: string;
}

/** Rango de fechas que no se parte en dos líneas y no se pinta si no hay fechas. */
export function DateRange({ start, end, className = '' }: DateRangeProps) {
  const range = formatDateRange(start, end);
  if (!range) return null;
  return <span className={`whitespace-nowrap ${className}`}>{range}</span>;
}

interface InlineListProps {
  items: string[];
  separator: string;
  separatorClassName?: string;
  /** No partir un elemento entre líneas (para listas de palabras cortas, como habilidades). */
  nowrap?: boolean;
}

/**
 * Lista en línea "a · b · c". El separador va pegado al elemento anterior con un espacio
 * no separable, así una línea nunca empieza por el separador.
 */
export function InlineList({ items, separator, separatorClassName = '', nowrap }: InlineListProps) {
  return (
    <>
      {items.map((item, i) => (
        <span key={item}>
          <span className={nowrap ? 'whitespace-nowrap' : ''}>
            {item}
            {i < items.length - 1 && (
              <span className={separatorClassName}>
                {' '}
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
