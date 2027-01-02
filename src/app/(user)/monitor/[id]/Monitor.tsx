'use client';

import { WubbleAiChat } from '@/components/layout/ai/WubbleAiChat';
import { IncidentCard } from '@/components/layout/content/IncidentCard';
import { IncidentsPopup } from '@/components/layout/popup/IncidentsPopup';
import { MonitorAccessPopup } from '@/components/layout/popup/MonitorAccessPopup';
import { MonitorSettingsPopup } from '@/components/layout/popup/MonitorSettingsPopup';
import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { Loader } from '@/components/ui/Loading';
import { USER_PAGE } from '@/config/user-page.config';
import { RESULT } from '@/constants/monitor.constants';
import { useMonitorDetails } from '@/hooks/useMonitorsDetails';
import { useMonitorSettings } from '@/hooks/useMonitorsSettings';
import { useProfile } from '@/hooks/useProfile';
import { formatTime } from '@/utils/formatTime';
import { Dot, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export function Monitor({ monitorId }: { monitorId: string }) {
  const { data, error, refetch } = useMonitorDetails(monitorId);
  const { user } = useProfile();
  const [isAccessOpen, setIsAccessOpen] = useState(false);
  const [isIncidentsPopupOpen, setIsIncidentsPopupOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { saveGeneral, deleteMonitor } = useMonitorSettings(data?.monitor, refetch);
  if (!data) {
    return <Loader />;
  }
  const { monitor, checks, incidents, incidentCount } = data;
  const openIncidents = incidents.filter((incident) => incident.closedAt === null);
  const canEdit = monitor.role !== 'Viewer';
  const canDelete = monitor.role === 'Owner';
  return (
    <div className="w-full mx-auto max-w-7xl rounded-3xl bg-background md:px-11 px-8 md:py-7.5 py-6 shadow-[0_0_50px_0_#00000040] md:mb-15 mb-7 mt-10 md:mt-20">
      {error && <p className="mb-3 text-sm text-error">Не удалось обновить данные: {error}</p>}
      <div className="flex md:justify-between md:items-center md:flex-row flex-col">
        <Heading className="md:mb-5 mb-2 text-foreground">{monitor.name}</Heading>
        <div className="hidden md:flex gap-4">
          {canEdit && (
            <Button variant="primary" type="button" onClick={() => setIsSettingsOpen(true)}>
              Настройки
            </Button>
          )}
          <Button variant="primary" type="button" onClick={() => setIsAccessOpen(true)}>Общий доступ</Button>
        </div>
      </div>
      <p className="md:mt-5 my-0 md:max-w-1/3 wrap-break-word text-sm md:text-base">
        {monitor.description || 'Без описания'}
      </p>
      <div className="flex mt-1 flex-wrap md:gap-7 gap-x-3 gap-y-1 text-sm md:text-base">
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
                const incident = openIncidents.find((i) => i.checkId === check.id);
                const last = check.lastResult;
                return (
                  <div
                    key={check.id}
                    className="flex flex-col items-start rounded-2xl bg-background shadow-[0_0_15px_0_#00000030] transition-shadow hover:shadow-[0_0_20px_0_#00000040] md:grid gap-1 px-4 py-3 md:rounded-3xl md:items-center md:gap-2 md:px-5 md:py-3 md:grid-cols-[1.5fr_1fr_1.7fr]">
                    <Link href={USER_PAGE.CHECK_DETAILS(monitorId, check.id)} className="min-w-0">
                      <h3 className="text-base md:text-lg font-medium">{check.name}</h3>
                      <p className="truncate text-sm md:mb-0 mb-1">{check.url}</p>
                    </Link>

                    <span className="truncate leading-none">
                      {check.isEnabled ? 'Включена' : 'На паузе'}
                    </span>

                    <div className="flex flex-col items-start md:items-center gap-0 justify-center">
                      {check.isEnabled ? (
                        <div className="flex md:gap-2 gap-0.5 items-center">
                          <span className="truncate">
                            {RESULT[check.status as keyof typeof RESULT]}{' '}
                          </span>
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
                        <Button
                          href={USER_PAGE.INCIDENT_DETAILS(
                            monitorId,
                            incident.checkId,
                            incident.id,
                          )}
                          variant="secondary"
                          className="font-normal m-0 p-0 h-auto leading-none">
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
              <Button
                href={USER_PAGE.CREATE_CHECK(monitorId)}
                variant="primary"
                className="mt-5 inline-flex items-center gap-2">
                <Plus className="size-5" />
                {checks.length === 0 ? 'Добавить первую проверку' : 'Добавить проверку'}
              </Button>
            </div>
          )}
        </section>

        <section className="min-w-0">
          <div className="flex justify-between items-start">
            <Heading className="mb-5">Инциденты</Heading>
            <Button
              type="button"
              onClick={() => setIsIncidentsPopupOpen(true)}
              variant="secondary"
              className="p-0 pt-2 m-0 h-auto leading-none text-start">
              Подробнее
            </Button>
          </div>
          <div className="flex flex-col gap-4">
            {openIncidents.length === 0 ? (
              <p className="text-muted-foreground">Открытых инцидентов нет</p>
            ) : (
              openIncidents
                .slice(0, 3)
                .map((incident) => (
                  <IncidentCard
                    key={incident.id}
                    incident={incident}
                    monitorId={monitorId}
                    checkName={checks.find((c) => c.id === incident.checkId)?.name}
                  />
                ))
            )}
          </div>
        </section>
        <div className="flex justify-center gap-3 md:hidden">
          {canEdit && (
            <Button variant="primary" type="button" onClick={() => setIsSettingsOpen(true)}>
              Настройки
            </Button>
          )}
          <Button variant="primary" type="button" onClick={() => setIsAccessOpen(true)}>
            Общий доступ
          </Button>
        </div>
      </div>
      {isIncidentsPopupOpen && (
        <IncidentsPopup
          monitorId={monitorId}
          incidents={incidents}
          checks={checks}
          onClose={() => setIsIncidentsPopupOpen(false)}
        />
      )}
      {isSettingsOpen && (
        <MonitorSettingsPopup
          monitor={monitor}
          checks={checks}
          canEdit={canEdit}
          canDelete={canDelete}
          emailConfirmed={user?.emailConfirmed || false}
          onClose={() => setIsSettingsOpen(false)}
          onSaveGeneral={saveGeneral}
          onDelete={deleteMonitor}
        />
      )}
      {isAccessOpen && (
        <MonitorAccessPopup
          monitorId={monitorId}
          monitorName={monitor.name}
          role={monitor.role}
          userId={user?.id}
          onClose={() => setIsAccessOpen(false)}
        />
      )}
      <WubbleAiChat key={monitorId} monitorId={monitorId} monitorName={monitor.name} />
    </div>
  );
}
