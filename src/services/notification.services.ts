import { instance } from '@/api/axios';
import { NotificationChannel, NotificationSettings } from '@/types/notification.types';

export const notificationService = {
  async getSettings(monitorId: string, signal?: AbortSignal) {
    const { data } = await instance.get<NotificationSettings>(`/api/monitors/${monitorId}/notifications`, { signal });
    return data;
  },

  async updateSettings(monitorId: string, body: NotificationSettings) {
    const { data } = await instance.put<NotificationSettings>(`/api/monitors/${monitorId}/notifications`, body);
    return data;
  },

  async test(monitorId: string, channel: NotificationChannel) {
    await instance.post(`/api/monitors/${monitorId}/notifications/test`, null, { params: { channel } });
  },
};