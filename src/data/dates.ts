/** Dates are stored as "YYYY/MM/DD", the format shown in the design. */
export function formatDate(d: Date) {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}/${two(d.getMonth() + 1)}/${two(d.getDate())}`;
}

export function parseDate(value: string): Date | null {
  const m = /^(\d{4})\/(\d{2})\/(\d{2})$/.exec(value);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}

/** Six weeks of days covering the month, starting on a Monday. */
export function monthGrid(month: Date): Date[] {
  const y = month.getFullYear();
  const m = month.getMonth();
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;
  return Array.from({ length: 42 }, (_, i) => new Date(y, m, 1 - lead + i));
}
