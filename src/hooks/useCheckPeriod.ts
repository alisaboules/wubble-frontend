import { useState, type SubmitEventHandler } from 'react';
import { notify } from '@/components/ui/toast/notify';
import type { Period } from '@/types/check';

export function useCheckPeriod() {
  const [period, setPeriod] = useState<Period>({ hours: 24 });
  const [custom, setCustom] = useState(false);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const selectPeriod = (hours: number) => {
    setCustom(false);
    setPeriod({ hours });
  };

  const toggleCustom = () => {
    setCustom((prev) => !prev);
  };

  const applyPeriod: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const start = new Date(from);
    const end = new Date(to);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      notify.error('Укажите корректный период.');
      return;
    }

    if (start >= end) {
      notify.error('Начало периода должно быть раньше конца.');
      return;
    }

    setPeriod({
      from: start.toISOString(),
      to: end.toISOString(),
    });
  };

  return {
    period,
    custom,
    from,
    to,
    setFrom,
    setTo,
    selectPeriod,
    toggleCustom,
    applyPeriod,
  };
}