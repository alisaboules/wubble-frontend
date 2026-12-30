'use client';

import { CheckHistoryTable } from '@/components/layout/content/CheckHistoryTable';
import { ResponseChart } from '@/components/layout/content/ResponseChart';
import { CheckSettingsPopup } from '@/components/layout/popup/CheckSettingsPopup';
import { Button } from '@/components/ui/button/Button';
import { Loader } from '@/components/ui/Loading';
import { useCheckDetails } from '@/hooks/useCheckDetails';
import { useCheckPeriod } from '@/hooks/useCheckPeriod';
import { useCheckSettings } from '@/hooks/useCheckSettings';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CheckPeriod } from './CheckPeriod';
import { useCheckActions } from '@/hooks/useCheckActions';
import { USER_PAGE } from '@/config/user-page.config';
import { CheckIncidents } from './CheckIncidents';
import { CheckHeader } from './CheckHeader';
import { CHECK_RESULTS_LIMIT } from '@/constants/check.constants';

export function CheckDetails({ monitorId, checkId }: { monitorId: string; checkId: string }) {
  const router = useRouter();
  const periodControls = useCheckPeriod();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const openSettings = () => setIsSettingsOpen(true);
  const { data, error, reload } = useCheckDetails(monitorId, checkId, periodControls.period);
  const { saveCheck, deleteCheck } = useCheckSettings(data?.check, reload);
  const { busy, runCheck, toggleCheck } = useCheckActions(monitorId, checkId, reload);
  const openIncident = (incidentId: string) => {
    router.push(USER_PAGE.INCIDENT_DETAILS(monitorId, checkId, incidentId));
  };
  if (!data) return error ? <p className="p-10 text-center text-error">{error}</p> : <Loader />;

  const { monitor, check, last, results, truncated, incidents } = data;
  const canEdit = monitor.role !== 'Viewer';
  const canDelete = canEdit;

  return (
    <div className="mx-auto mt-6 mb-7 w-full max-w-7xl rounded-3xl bg-background px-3 py-7.5 text-foreground shadow-[0_0_50px_0_#00000040] md:mt-10 md:mb-20 md:px-11">
      <CheckHeader
        monitorName={monitor.name}
        check={check}
        last={last}
        canEdit={canEdit}
        onBack={() => router.back()}
        onOpenSettings={openSettings}
      />

      {error && <p className="mt-3 px-5 text-sm text-error md:px-0">{error}</p>}

      <div className="mt-6 grid grid-cols-1 gap-8 md:gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="min-w-0">
          <div className="rounded-3xl bg-background p-4 shadow-[0_0_15px_0_#00000030] md:p-5">
            <CheckPeriod {...periodControls} />
            <p className="mb-2 text-sm">Время ответа, мс</p>
            <ResponseChart results={results} from={data.from} to={data.to} />
            {truncated && (
              <p className="text-sm text-border">
                Показаны только последние {CHECK_RESULTS_LIMIT} запусков периода.
              </p>
            )}
          </div>

          {canEdit && (
            <div className="mx-auto mt-5 grid w-fit gap-3 md:mx-0 md:flex md:w-auto md:flex-wrap md:gap-5">
              <Button variant="primary" disabled={busy} onClick={runCheck}>
                Запустить вручную
              </Button>
              <Button
                variant="primary"
                disabled={busy}
                onClick={() => toggleCheck(check.isEnabled)}>
                {check.isEnabled ? 'Приостановить' : 'Возобновить'}
              </Button>
            </div>
          )}
        </div>
        <CheckIncidents
          checkName={check.name}
          incidents={incidents}
          onIncidentClick={openIncident}
        />
      </div>

      <CheckHistoryTable results={results} />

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
