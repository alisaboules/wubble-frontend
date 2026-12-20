import { Button } from '@/components/ui/button/Button';
import { PERIODS } from '@/constants/monitor.constants';
import type { Period } from '@/types/check';
import { cn } from '@/utils/cn';
import type { SubmitEventHandler } from 'react';

interface CheckPeriodSelectorProps {
  period: Period;
  custom: boolean;
  from: string;
  to: string;
  setFrom: (value: string) => void;
  setTo: (value: string) => void;
  selectPeriod: (hours: number) => void;
  toggleCustom: () => void;
  applyPeriod: SubmitEventHandler<HTMLFormElement>;
}

const periodButtonClass =
  'cursor-pointer rounded-xl px-3 py-1 text-sm shadow-[0_0_8px_0_#00000030] transition-colors md:px-4 md:text-base';

export function CheckPeriod({
  period,
  custom,
  from,
  to,
  setFrom,
  setTo,
  selectPeriod,
  toggleCustom,
  applyPeriod,
}: CheckPeriodSelectorProps) {
  return (
    <>
      <div className="mb-4 flex flex-wrap justify-center gap-3 md:justify-start">
        {PERIODS.map((p) => (
          <button
            key={p.hours}
            type="button"
            onClick={ () => selectPeriod(p.hours)}
            className={cn(periodButtonClass, !custom && 'hours' in period && period.hours === p.hours && 'bg-gpurple text-white' )}>
            {p.label}
          </button>
        ))}
        <button
          type="button"
          onClick={toggleCustom}
          className={`cursor-pointer rounded-xl px-3 py-1 text-sm shadow-[0_0_8px_0_#00000030] transition-colors md:px-4 md:text-base ${custom ? 'bg-[#5b57ee] text-white' : ''}`}>
          Свой период
        </button>
      </div>

      {custom && (
        <form
          onSubmit={applyPeriod}
          className="mb-4 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
          <label className="flex items-center justify-between gap-2 md:justify-start">
            <span>С:</span>
            <input
              type="datetime-local"
              required
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="min-w-0 rounded-lg border border-border px-2"
            />
          </label>
          <label className="flex items-center justify-between gap-2 md:justify-start">
            <span>По:</span>
            <input
              type="datetime-local"
              required
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="min-w-0 rounded-lg border border-border px-2"
            />
          </label>
          <div className="flex justify-center md:block">
            <Button type="submit" variant="primary">
              Применить
            </Button>
          </div>
        </form>
      )}
    </>
  );
}
