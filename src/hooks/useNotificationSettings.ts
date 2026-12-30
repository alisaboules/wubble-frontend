'use client';

import { useEffect, useState } from 'react';
import { notificationService } from '@/services/notification.services';
import { telegramService } from '@/services/telegram.services';
import { NotificationSettings } from '@/types/notification.types';
import { errorCatch } from '@/api/api.helper';
import { notify } from '@/components/ui/toast/notify';

export function useNotificationSettings(monitorId: string) {
  const [settings, setSettings] = useState<NotificationSettings | null>(null);
  const [telegramConnected, setTelegramConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const loadSettings = async () => {
      setIsLoading(true);
      setError('');
      setSettings(null);
      try {
        const [notifications, telegram] = await Promise.all([
          notificationService.getSettings(monitorId, controller.signal),
          telegramService.getStatus(controller.signal),
        ]);
        if (controller.signal.aborted) return;
        setSettings(notifications);
        setTelegramConnected(telegram.connected);
      } catch (e) {
        if (!controller.signal.aborted) {
          setError(errorCatch(e));
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };
    loadSettings();
    return () => controller.abort();
  }, [monitorId]);

  const saveNotifications = async (settings: NotificationSettings) => {
    if (!settings) {
      throw new Error('Монитор не найден');
    }
    const updatedSettings = await notificationService.updateSettings(monitorId, settings);
    setSettings(updatedSettings);
    notify.success('Настройки уведомлений сохранены');
  };

  return {
    settings,
    setSettings,
    telegramConnected,
    isLoading,
    error,
    saveNotifications
  };
}
