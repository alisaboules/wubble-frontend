import { useState } from 'react';
import { errorCatch } from '@/api/api.helper';
import { notify } from '@/components/ui/toast/notify';
import { checkService } from '@/services/check.services';

export function useCheckActions( monitorId: string, checkId: string, reload: () => void | Promise<void> ) {
  const [busy, setBusy] = useState(false);

  const act = async (action: () => Promise<unknown>, successMessage: string,) => {
    setBusy(true);
    try {
      await action();
      notify.info(successMessage);
      await reload();
    } catch (e) {
      notify.error(errorCatch(e));
    } finally {
      setBusy(false);
    }
  };

  const runCheck = () => act(() => checkService.run(monitorId, checkId), 'Проверка запущена',);

  const toggleCheck = (isEnabled: boolean) => act(() => checkService.setState(monitorId, checkId, !isEnabled), isEnabled ? 'Проверка приостановлена' : 'Проверка возобновлена');
  
  return { busy, runCheck, toggleCheck };
}