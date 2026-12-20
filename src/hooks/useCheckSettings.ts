'use client';

import { notify } from '@/components/ui/toast/notify';
import { USER_PAGE } from '@/config/user-page.config';
import { checkService } from '@/services/check.services';
import type { Check, CheckFormData } from '@/types/check';
import { useRouter } from 'next/navigation';

export function useCheckSettings(check: Check | undefined, reload: () => void) {
  const router = useRouter();
  const saveCheck = async (form: CheckFormData) => {
    if (!check) {
      throw new Error('Проверка не найдена');
    }
    await checkService.update(check.monitorId, check.id, {
      ...form,
      name: form.name.trim(),
      url: form.url.trim(),
      method: check.method,
      bodyContains: check.bodyContains,
      isEnabled: check.isEnabled,
    });
    notify.success('Настройки проверки сохранены');
    reload();
  };

  const deleteCheck = async () => {
    if (!check) {
      throw new Error('Проверка не найдена');
    }
    await checkService.delete(check.monitorId, check.id);
    notify.success('Проверка удалена');
    router.replace(USER_PAGE.MONITOR_DETAILS(check.monitorId));
  };

  return {saveCheck, deleteCheck};
}