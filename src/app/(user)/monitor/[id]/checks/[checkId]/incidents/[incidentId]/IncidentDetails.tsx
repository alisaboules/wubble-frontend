'use client';

import { errorCatch } from '@/api/api.helper';
import { Heading } from '@/components/ui/Heading';
import { Loader } from '@/components/ui/Loading';
import { RESULT } from '@/constants/monitor.constants';
import { checkService } from '@/services/check.services';
import { Check, CheckResult } from '@/types/check';
import type { Incident } from '@/types/incident.types';
import { failures } from '@/utils/failure';
import { formatReason } from '@/utils/formatReason';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Capa from '@/assets/capa.svg';
import { formatTime } from '@/utils/formatTime';
import { formatDateTime } from '@/utils/formatDateTime';

type Props = { monitorId: string; checkId: string; incidentId: string };

type IncidentDetails = {
  check: Check;
  incident: Incident;
  failureThreshold: number | null;
  results: CheckResult[];
};

export function IncidentDetails({ monitorId, checkId, incidentId }: Props) {
  const router = useRouter();
  const [data, setData] = useState<IncidentDetails | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timer: ReturnType<typeof setTimeout>;

    async function load() {
      try {
        const [check, incidentDetails] = await Promise.all([
          checkService.getById(monitorId, checkId, signal),
          checkService.getIncident(monitorId, checkId, incidentId, signal),
        ]);
        if (!incidentDetails?.incident) {
          setError('Инцидент не найден.');
          return;
        }
        setData({
          check,
          incident: incidentDetails.incident,
          failureThreshold: incidentDetails.failureThreshold,
          results: incidentDetails.results,
        });
        setError(null);
        if (!incidentDetails.incident.closedAt && !signal.aborted) {
          timer = setTimeout(load, 30_000);
        }
      } catch (e) {
        if (signal.aborted) return;
        setError(errorCatch(e));
        timer = setTimeout(load, 30_000);
      }
    }
    load();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [monitorId, checkId, incidentId]);

  if (!data) return error ? <p className="p-10 text-center text-red-500">{error}</p> : <Loader />;

  const { check, incident, results, failureThreshold } = data;
  const rows = [
    ['Адрес', check.url],
    ['Обнаружен', formatDateTime(incident.openedAt)],
    ['Причина', failureThreshold == null ? 'Не сохранён' : failures(failureThreshold)],
    ['Ответ', formatReason(incident.reason)],
    ['Восстановление', incident.closedAt ? formatDateTime(incident.closedAt) : 'Пока не зафиксировано'],
  ];

  return (
    <div className="mx-auto mb-10 mt-6 md:mb-20 w-full max-w-7xl rounded-3xl bg-background px-3 pt-7.5 pb-4 text-foreground shadow-[0_0_50px_0_#00000040] md:mt-10 md:px-11">
      <button
        type="button"
        onClick={() => router.back()}
        className="px-5 md:px-0 mb-2 flex items-center gap-1 text-foreground/50 md:hidden">
        <Capa />
        <span aria-hidden>{check.name}</span>
      </button>

      <Heading className="text-foreground px-5 md:px-0">Инцидент - {check.name}</Heading>
      <p className="my-4 px-5 md:px-0">{incident.closedAt ? 'Закрыт' : 'Открыт'}</p>
      {error && <p className="mb-3 text-sm text-red-500 px-5 md:px-0">{error}</p>}

      <dl className="max-w-2xl rounded-3xl bg-background px-8 py-4 shadow-[0_0_15px_0_#00000030] md:px-7 md:py-5">
        {rows.map(([label, value]) => (
          <div key={label} className="py-1.5 md:grid md:grid-cols-[11rem_1fr] md:py-0">
            <dt className="font-medium md:relative md:py-1 md:font-normal md:after:absolute md:after:top-0 md:after:right-0 md:after:h-full md:after:w-px md:after:bg-[linear-gradient(to_bottom,var(--color-border)_50%,transparent_50%)] md:after:bg-size-[1px_12px] md:after:bg-repeat-y">
              {label}
            </dt>
            <dd className="min-w-0 wrap-break-word md:py-1 md:pl-9">{value}</dd>
          </div>
        ))}
      </dl>

      <Heading className="mt-8 mb-4 text-foreground md:mb-5 px-5 md:px-0">
        Результаты, связанные с инцидентом
      </Heading>
      <div className="overflow-x-auto rounded-3xl bg-background px-4 py-4 shadow-[0_0_15px_0_#00000030] md:px-7 md:py-5">
        <table className="w-full text-left text-sm md:text-base">
          <thead className="align-top [&_th]:pr-2 [&_th]:font-normal [&_th]:leading-tight">
            <tr className="bg-[linear-gradient(to_right,var(--color-border)_50%,transparent_50%)] bg-size-[12px_1px] bg-bottom bg-repeat-x">
              <th className="py-3">
                Время
                <br className="md:hidden" /> проверки
              </th>
              <th className="py-3">Результат</th>
              <th className="py-3">Код</th>
              <th className="py-3 pr-0">
                Время
                <br className="md:hidden" /> ответа
              </th>
            </tr>
          </thead>
          <tbody className="[&_td]:whitespace-nowrap [&_td]:pt-3 [&_td]:pr-2 [&_td:last-child]:pr-0">
            {results.map((r) => (
              <tr key={r.id}>
                <td>{formatTime(r.completedAt)}</td>
                <td>{RESULT[r.outcome]}</td>
                <td>{r.statusCode ?? '—'}</td>
                <td>{Math.round(r.durationMs)} мс</td>
              </tr>
            ))}
          </tbody>
        </table>
        {results.length === 0 && <p className="py-3">Результатов нет.</p>}
      </div>
    </div>
  );
}
