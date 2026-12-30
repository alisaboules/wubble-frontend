'use client';

import { useCallback, useEffect, useState } from 'react';
import { telegramService } from '@/services/telegram.services';
import { TelegramStatus } from '@/types/telegram.types';
import { notify } from '@/components/ui/toast/notify';
import { errorCatch } from '@/api/api.helper';

export function useTelegram() {
  const [status, setStatus] = useState<TelegramStatus | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);
  const [error, setError] = useState('');

  const refetch = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true);
    setError('');
    try {
      const data = await telegramService.getStatus(signal);
      if (!signal?.aborted) {
        setStatus(data);
      }
    } catch (e) {
      if (!signal?.aborted) {
        setError(errorCatch(e));
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refetch(controller.signal);
    return () => controller.abort();
  }, [refetch]);

  const connect = async () => {
    setIsConnecting(true);
    setError('');
    try {
      const { url } = await telegramService.link();
      console.log('Ответ сервера:', url);
      window.location.assign(url);
    } catch (e) {
      setError(errorCatch(e));
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = async () => {
    setIsDisconnecting(true);
    setError('');
    try {
      await telegramService.disconnect();
      notify.success('Telegram отключён');
      await refetch();
    } catch (e) {
      setError(errorCatch(e));
    } finally {
      setIsDisconnecting(false);
    }
  };

  return {
    status,
    isLoading,
    isConnecting,
    isDisconnecting,
    error,
    connect,
    disconnect,
    refetch,
  };
}