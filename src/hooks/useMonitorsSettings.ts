'use client';

import { notify } from '@/components/ui/toast/notify';
import { USER_PAGE } from '@/config/user-page.config';
import { monitorService } from '@/services/monitor.services';
import { Monitor, MonitorFormData } from '@/types/monitors.types';
import { NotificationSettings } from '@/types/notification.types';
import { useRouter } from 'next/navigation';

export function useMonitorSettings(monitor: Monitor | undefined, refetch: () => void) {
  const router = useRouter();

  const saveGeneral = async ({ name, description }: MonitorFormData) => {
    if (!monitor) return;
    await monitorService.update(monitor.id, {
      name: name.trim(),
      description: description.trim() || null,
      emailNotificationsEnabled: monitor.emailNotificationsEnabled,
    });
    notify.success('Настройки монитора сохранены');
    refetch();
  };

  const deleteMonitor = async () => {
    if (!monitor) return;
    await monitorService.delete(monitor.id);
    notify.success('Монитор удалён');
    router.replace(USER_PAGE.DASHBOARD);
  };

  const saveNotifications = async (settings: NotificationSettings) => {
  if (!monitor) {
    throw new Error('Монитор не найден');
  }

  await monitorService.update(monitor.id, {
    name: monitor.name,
    description: monitor.description,
    emailNotificationsEnabled: settings.enabled,
  });

  notify.success('Настройки уведомлений сохранены');
  refetch();
};

  return {
    saveGeneral,
    deleteMonitor,
    saveNotifications
  };
}