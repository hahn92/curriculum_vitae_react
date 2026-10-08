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
