import { instance } from '@/api/axios';
import {
  TelegramLink,
  TelegramStatus,
} from '@/types/telegram.types';

export const telegramService = {
  async getStatus(signal?: AbortSignal) {
    const { data } = await instance.get<TelegramStatus>(
      '/api/telegram',
      { signal },
    );

    return data;
  },

  async link() {
    const { data } = await instance.post<TelegramLink>(
      '/api/telegram/link',
    );

    return data;
  },

  async disconnect() {
    await instance.delete('/api/telegram');
  },
};