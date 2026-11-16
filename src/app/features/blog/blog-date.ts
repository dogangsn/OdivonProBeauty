/** "2026-11-16" → "16 Kasım 2026". */
export const formatBlogDate = (iso: string): string =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Istanbul',
  });
