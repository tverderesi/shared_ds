/** Convert Gregorian civil dates to a local calendar day, never a UTC instant. */
export function parseCivilDate(value: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000-')) return;
  const [year, month, day] = value.split('-').map(Number);
  const local = new Date(2000, 0, 1, 12);
  // setFullYear, unlike the numeric Date constructor, accepts years 1–99 literally.
  local.setFullYear(year, month - 1, day);
  return formatCivilDate(local) === value ? local : undefined;
}

export function formatCivilDate(date: Date): string {
  return [String(date.getFullYear()).padStart(4, '0'), String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')].join('-');
}
