'use client';

import { errorCatch } from '@/api/api.helper';
import Capa from '@/assets/capa.svg';
import { ResponseChart } from '@/components/layout/content/ResponseChart';
import { CheckSettingsPopup } from '@/components/layout/popup/CheckSettingsPopup';
import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { Loader } from '@/components/ui/Loading';
import { notify } from '@/components/ui/toast/notify';
import { PERIODS, RESULT } from '@/constants/monitor.constants';
import { useCheckDetails } from '@/hooks/useCheckDetails';
import { useCheckSettings } from '@/hooks/useCheckSettings';
import { checkService } from '@/services/check.services';
import { Period } from '@/types/check';
import { formatReason } from '@/utils/formatReason';
import { formatTime } from '@/utils/formatTime';
import { Dot } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { SyntheticEvent } from 'react';

export function CheckDetails({ monitorId, checkId }: { monitorId: string; checkId: string }) {
  const router = useRouter();
  const [period, setPeriod] = useState<Period>({ hours: 24 });
  const [custom, setCustom] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [busy, setBusy] = useState(false);
  const { data, error, reload } = useCheckDetails(monitorId, checkId, period);
  const { saveCheck, deleteCheck } = useCheckSettings(data?.check, reload);

  if (!data) return error ? <p className="p-10 text-center text-red-500">{error}</p> : <Loader />;

  const { monitor, check, last, results, truncated, incidents } = data;
  const canEdit = monitor.role !== 'Viewer';
  const canDelete = canEdit;
  const act = async (action: () => Promise<void>, successMessage?: string) => {
    setBusy(true);
    try {
      await action();
      if (successMessage) notify.info(successMessage);
      reload();
    } catch (e) {
      notify.error(errorCatch(e));
    } finally {
      setBusy(false);
    }
  };

  const apply = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (new Date(from) >= new Date(to)) {
      return notify.error('Начало периода должно быть раньше конца.');
    }
    setPeriod({ from: new Date(from).toISOString(), to: new Date(to).toISOString() });
    setPeriod({
      from: new Date(from).toISOString(),
      to: new Date(to).toISOString(),
    });
  };

  return (
    <div className="mx-auto mt-6 mb-7 w-full max-w-7xl rounded-3xl bg-background px-3 py-7.5 text-foreground shadow-[0_0_50px_0_#00000040] md:mt-10 md:mb-20 md:px-11">
      <div className="flex items-start justify-between gap-4 px-5 md:px-0">
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => router.back()}
            className="mb-2 flex items-center gap-1 text-foreground/50 md:hidden">
            <Capa />
            <span aria-hidden>{monitor.name}</span>
          </button>

          <div className="flex items-center gap-2 text-foreground">
            <Heading className="mb-0">{check.name}</Heading>
            <Dot />
            <Heading className="mb-0">HTTP</Heading>
          </div>

          <div className="mt-3 flex flex-col md:flex-row md:flex-wrap md:items-center md:gap-1">
            <span className="break-all md:break-normal">
              {check.method} {check.url}
            </span>
            <Dot className="hidden shrink-0 md:block" />
            <span>{check.isEnabled ? 'Включена' : 'На паузе'}</span>
          </div>

          {last ? (
            <div className="mt-2 flex flex-wrap items-center gap-x-1 font-medium md:mt-0">
              <span className="basis-full font-normal md:basis-auto">Последний результат:</span>
              <span>{formatTime(last.completedAt)}</span>
              <Dot className="shrink-0" />
              <span>{RESULT[last.outcome]}</span>
              <Dot className="shrink-0" />
              <span>{last.statusCode ?? '—'}</span>
              <Dot className="shrink-0" />
              <span>{Math.round(last.durationMs)} мс</span>
            </div>
          ) : (
            <p className="mt-2 md:mt-0">Последний результат: ещё не запускалась</p>
          )}
        </div>

        {canEdit && (
          <div className="hidden md:block">
            <Button variant="primary" onClick={() => setIsSettingsOpen(true)} type="button">
              Настройки
            </Button>
          </div>
        )}
      </div>

      {error && <p className="mt-3 px-5 text-sm text-red-500 md:px-0">{error}</p>}

      <div className="mt-6 grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="min-w-0">
          <div className="rounded-3xl bg-background p-4 shadow-[0_0_15px_0_#00000030] md:p-5">
            <div className="mb-4 flex flex-wrap justify-center gap-3 md:justify-start">
              {PERIODS.map((p) => (
                <button
                  key={p.hours}
                  type="button"
                  onClick={() => {
                    setCustom(false);
                    setPeriod({ hours: p.hours });
                  }}
                  className={`cursor-pointer rounded-xl px-3 py-1 text-sm shadow-[0_0_8px_0_#00000030] md:px-4 md:text-base ${
                    !custom && 'hours' in period && period.hours === p.hours
                      ? 'bg-[#5b57ee] text-white'
                      : ''
                  }`}>
                  {p.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCustom(!custom)}
                className={`cursor-pointer rounded-xl px-3 py-1 text-sm shadow-[0_0_8px_0_#00000030] transition-colors md:px-4 md:text-base ${custom ? 'bg-[#5b57ee] text-white' : ''}`}>
                Свой период
              </button>
            </div>

            {custom && (
              <form
                onSubmit={apply}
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

            <p className="mb-2 text-sm">Время ответа, мс</p>
            <ResponseChart results={results} from={data.from} to={data.to} />
            {truncated && (
              <p className="text-sm text-border">
                Показаны только последние 1000 запусков периода.
              </p>
            )}
          </div>

          {canEdit && (
            <div className="mx-auto mt-5 grid w-fit gap-3 md:mx-0 md:flex md:w-auto md:flex-wrap md:gap-5">
              <Button
                variant="primary"
                disabled={busy}
                onClick={() =>
                  act(() => checkService.run(monitorId, checkId), 'Проверка запущена')
                }>
                Запустить вручную
              </Button>
              <Button
                variant="primary"
                disabled={busy}
                onClick={() =>
                  act(
                    () => checkService.setState(monitorId, checkId, !check.isEnabled),
                    check.isEnabled ? 'Проверка приостановлена' : 'Проверка возобновлена',
                  )
                }>
                {check.isEnabled ? 'Приостановить' : 'Возобновить'}
              </Button>
            </div>
          )}
        </div>

        <section>
          <Heading className="mb-4 px-5 text-foreground md:mb-5 md:px-0">Инциденты</Heading>
          {incidents.length === 0 && <p className="px-5 md:px-0">Открытых инцидентов нет.</p>}
          <div className="space-y-4">
            {incidents.map((i) => (
              <div
                key={i.id}
                className="rounded-3xl bg-background p-5 shadow-[0_0_15px_0_#00000030]">
                <p className="font-medium">{check.name}</p>
                <p>Обнаружен в {formatTime(i.openedAt)}</p>
                <p>{formatReason(i.reason)}</p>
                <div className="mt-3">
                  <Button
                    variant="primary"
                    onClick={() =>
                      router.push(`/monitors/${monitorId}/checks/${checkId}/incidents/${i.id}`)
                    }>
                    Подробнее
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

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
            {results.slice(0, 10).map((r) => (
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

      {canEdit && (
        <div className="mt-8 flex justify-center md:hidden">
          <Button type="button" variant="primary" onClick={() => setIsSettingsOpen(true)}>
            Настройки
          </Button>
        </div>
      )}

      {isSettingsOpen && canEdit && (
        <CheckSettingsPopup
          check={check}
          canDelete={canDelete}
          onClose={() => setIsSettingsOpen(false)}
          onSave={saveCheck}
          onDelete={deleteCheck}
        />
      )}
    </div>
  );
}
