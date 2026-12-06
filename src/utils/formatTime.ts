export function formatTime(iso: string) {
  const date = new Date(iso);

  const today = date.toDateString() === new Date().toDateString();
  return date.toLocaleString('ru-RU', {
    ...(today ? {} : { day: '2-digit', month: '2-digit' }),
    hour: '2-digit',
    minute: '2-digit',
  });
}