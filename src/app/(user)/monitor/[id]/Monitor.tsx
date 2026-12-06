'use client';

import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { Loader } from '@/components/ui/Loading';
import { USER_PAGE } from '@/config/user-page.config';
import { RESULT } from '@/constants/monitor.constants';
import { useMonitorDetails } from '@/hooks/useMonitorsDetails';
import { formatReason } from '@/utils/formatReason';
import { formatTime } from '@/utils/formatTime';
import { Dot, Plus } from 'lucide-react';
import Link from 'next/link';

export function Monitor({ monitorId }: { monitorId: string }) {
  const { data, error } = useMonitorDetails(monitorId);
  if (!data) {
    return <Loader />;
  }
  const { monitor, checks, incidents, incidentCount } = data;
  const canEdit = monitor.role !== 'Viewer';
  return (
    <div className="w-full mx-auto max-w-7xl rounded-3xl bg-background md:px-11 px-8 md:py-7.5 py-6 shadow-[0_0_50px_0_#00000040] md:mb-15 mb-7 mt-10 md:mt-20">
      {error && <p className="mb-3 text-sm text-red-500">Не удалось обновить данные: {error}</p>}
      <div className="flex md:justify-between md:items-center md:flex-row flex-col">
        <Heading className="md:mb-5 mb-2 text-foreground">{monitor.name}</Heading>
        <div className="hidden md:flex gap-4">
          {canEdit && <Button variant="primary">Настройки</Button>}
          <Button variant="primary">Общий доступ</Button>
        </div>
      </div>
      <p className="md:mt-5 my-0 wrap-break-word text-sm md:text-base">
        {monitor.description || 'Без описания'}
      </p>
      <div className="flex flex-wrap md:gap-7 gap-x-3 gap-y-1 text-sm md:text-base">
        <span>Проверок: {monitor.totalChecks}</span>
        <span>На паузе: {monitor.paused}</span>
        <span>Инцидентов: {incidentCount}</span>
      </div>

      <div className="md:mt-8 mt-3 grid grid-cols-1 md:gap-10 gap-5 lg:grid-cols-[2.1fr_1fr] lg:gap-16">
        <section className="min-w-0">
          <Heading className="mb-4">Проверки</Heading>
          <div className="flex flex-col gap-4">
            {checks.length === 0 ? (
              <p className="text-muted-foreground">В этом мониторе пока нет проверок</p>
            ) : (
              checks.map((check) => {
                const incident = incidents.find((i) => i.checkId === check.id);
                const last = check.lastResult;
                return (
                  <div
                    key={check.id}
                    className="flex flex-col items-start rounded-2xl bg-background shadow-[0_0_15px_0_#00000030] transition-shadow hover:shadow-[0_0_20px_0_#00000040] md:grid gap-1 px-4 py-3 md:rounded-3xl md:items-center md:gap-2 md:px-5 md:py-3 md:grid-cols-[1.5fr_1fr_1.7fr]">
                    <Link href={`/monitor/${monitorId}/checks/${check.id}`} className="min-w-0">
                      <h3 className="text-base md:text-lg font-medium">{check.name}</h3>
                      <p className="truncate text-sm md:mb-0 mb-1">{check.url}</p>
                    </Link>

                    <span className='truncate leading-none'>{check.isEnabled ? 'Включена' : 'На паузе'}</span>

                    {/* <div className="flex flex-col items-start rounded-2xl md:rounded-3xl bg-background shadow-[0_0_15px_0_#00000030] transition-shadow hover:shadow-[0_0_20px_0_#00000040] px-4 py-3 md:px-5"> */}
                    <div className="flex flex-col items-start md:items-center gap-0 justify-center">
                      {check.isEnabled ? (
                        <div className="flex md:gap-2 gap-0.5 items-center">
                          <span className='truncate'>{RESULT[check.status as keyof typeof RESULT]} </span>
                          {check.lastCheckedAt && (
                            <div className="flex md:gap-2 gap-0.5 items-center">
                              <Dot />
                              <span>{formatTime(check.lastCheckedAt)}</span>
                            </div>
                          )}
                        </div>
                      ) : last ? (
                        <>
                          <p>Последний результат: {RESULT[last.outcome].toLowerCase()}</p>
                          <p>Последний запуск: {formatTime(last.completedAt)}</p>
                        </>
                      ) : (
                        <p>Ещё не запускалась</p>
                      )}
                      {incident && (
                        <Button href={USER_PAGE.INCIDENT_DETAILS( monitorId, incident.checkId, incident.id )} variant="secondary" className="font-normal m-0 p-0 h-auto leading-none">
                          К инциденту
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {canEdit && (
            <div className="flex justify-center md:justify-start">
              <Button href={USER_PAGE.CREATE_CHECK(monitorId)} variant="primary" className="mt-5 inline-flex items-center gap-2">
                <Plus className="size-5" />
                {checks.length === 0 ? 'Добавить первую проверку' : 'Добавить проверку'}
              </Button>
            </div>
          )}
        </section>

        <section className="min-w-0">
          <Heading className="mb-5">Инциденты</Heading>
          <div className="flex flex-col gap-4">
            {incidents.length === 0 ? (
              <p className="text-muted-foreground">Открытых инцидентов нет</p>
            ) : (
              incidents.map((incident) => (
                <div key={incident.id} id={`incident-${incident.id}`} className="flex flex-col items-start rounded-3xl bg-background shadow-[0_0_15px_0_#00000030] transition-shadow hover:shadow-[0_0_20px_0_#00000040] px-5 py-3">
                  <h3 className="text-lg font-medium">
                    {checks.find((c) => c.id === incident.checkId)?.name ?? 'Проверка'}
                  </h3>
                  <p>Обнаружен в {formatTime(incident.openedAt)}</p>
                  <p>{formatReason(incident.reason)}</p>
                  <Button
                    variant="primary"
                    className="mt-3"
                    href={USER_PAGE.INCIDENT_DETAILS(monitorId, incident.checkId, incident.id)}>
                    Подробнее
                  </Button>
                </div>
              ))
            )}
          </div>
        </section>
        <div className="flex justify-center gap-3 md:hidden">
          {canEdit && <Button variant="primary">Настройки</Button>}
          <Button variant="primary">Общий доступ</Button>
        </div>
      </div>
    </div>
  );
}
