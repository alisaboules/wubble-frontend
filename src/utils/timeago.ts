const rtf = new Intl.RelativeTimeFormat('ru', { numeric: 'auto' });

export function timeAgo(iso: string) {
  if (!iso) return 'Неизвестно';
  const timestamp = Date.parse(iso);
  if (Number.isNaN(timestamp)) return 'Неизвестно';
  const sec = Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 1000));
  if (sec < 60) return rtf.format(-sec, 'second');
  if (sec < 3600) return rtf.format(-Math.floor(sec / 60), 'minute');
  if (sec < 86400) return rtf.format(-Math.floor(sec / 3600), 'hour');
  return rtf.format(-Math.floor(sec / 86400), 'day');
}