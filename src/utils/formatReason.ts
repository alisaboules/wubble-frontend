export function formatReason(reason: string) {
  const match = reason.match(/^Expected HTTP (\d+), received (\d+)\.$/);
  if (match) return `Ожидался ${match[1]}, получен ${match[2]}`;
  if (reason.startsWith('Target did not respond')) return 'Превышено время ожидания';
  if (reason === 'Expected text was not found.') return 'Ожидаемый текст не найден';
  if (reason === 'HTTP request to target failed.') return 'Не удалось выполнить запрос';
  return reason;
}
