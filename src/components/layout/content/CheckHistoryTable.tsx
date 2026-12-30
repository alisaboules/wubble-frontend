import { Heading } from '@/components/ui/Heading';
import { RESULT } from '@/constants/monitor.constants';
import { formatTime } from '@/utils/formatTime';
import type { CheckResult } from '@/types/check';
import { CHECK_HISTORY_LIMIT } from '@/constants/check.constants';

interface CheckHistoryTableProps {
  results: CheckResult[];
}

export function CheckHistoryTable({ results }: CheckHistoryTableProps) {
  return (
    <>
      <Heading className="mt-8 mb-4 px-5 text-foreground md:mb-5 md:px-0">История запусков</Heading>
      <div className="overflow-x-auto rounded-3xl bg-background px-4 py-4 shadow-[0_0_15px_0_#00000040] md:px-8 md:py-5">
        <table className="w-full text-left text-sm md:text-base">
          <thead className="align-top [&_th]:pr-2 [&_th]:font-normal [&_th]:leading-tight [&_th]:whitespace-nowrap">
            <tr className="bg-[linear-gradient(to_right,var(--color-border)_50%,transparent_50%)] bg-size-[12px_1px] bg-bottom bg-repeat-x">
              <th className="py-3 md:py-4">
                Время
                <br className="md:hidden" /> проверки
              </th>
              <th className="py-3 md:py-4">Результат</th>
              <th className="py-3 md:py-4">Код</th>
              <th className="py-3 pr-0 md:py-4">
                Время
                <br className="md:hidden" /> ответа
              </th>
            </tr>
          </thead>
          <tbody className="[&_td]:whitespace-nowrap [&_td]:pt-3 [&_td]:pr-2 [&_td:last-child]:pr-0">
            {results.slice(0, CHECK_HISTORY_LIMIT).map((r) => (
              <tr key={r.id}>
                <td>{formatTime(r.completedAt)}</td>
                <td>{RESULT[r.outcome]}</td>
                <td>{r.statusCode ?? '—'}</td>
                <td>{Math.round(r.durationMs)} мс</td>
              </tr>
            ))}
          </tbody>
        </table>
        {results.length === 0 && <p className="py-3">За этот период запусков нет.</p>}
      </div>
    </>
  );
}
