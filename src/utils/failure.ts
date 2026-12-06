export function failures(n: number) {
  if (n === 1) return '1 неуспешная проверка';
  return n < 5 ? `${n} неуспешные проверки подряд` : `${n} неуспешных проверок подряд`;
}