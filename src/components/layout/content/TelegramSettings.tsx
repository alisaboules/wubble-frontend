'use client';

import { Button } from '@/components/ui/button/Button';
import { useTelegram } from '@/hooks/useTelegram';

interface TelegramSettingsProps {
  isEditing: boolean;
}

export function TelegramSettings({isEditing}: TelegramSettingsProps) {
  const {
    status,
    isLoading,
    isConnecting,
    isDisconnecting,
    error,
    connect,
    disconnect,
  } = useTelegram();

  return (
     <div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex w-full min-w-0 flex-col gap-1">
          <span>Telegram</span>
          <div className='flex justify-between items-center gap-3'>
            <span className="truncate text-border">
              {isLoading ? 'Загрузка...' : status?.connected ? status.username ? `@${status.username}` : 'Подключён'  : 'Не подключён'}
            </span>
            {!isLoading && (
            status?.connected ? (
              isEditing && (
                <Button variant='secondary' type="button" onClick={disconnect} disabled={isDisconnecting} className="p-0 m-0 h-auto leading-none text-start text-base">
                  {isDisconnecting ? 'Отключение...' : 'Отключить'}
                </Button>
              )
            ) : (
              <Button variant='secondary' type="button" onClick={connect} disabled={!status?.configured || isConnecting} className="p-0 m-0 h-auto leading-none text-start text-base">
                {isConnecting ? 'Подключение...' : 'Подключить'}
              </Button>
            ))}
            </div>
        </div>
      </div>
      {status && !status.configured && !status.connected && (
        <p className="mt-1 text-sm text-border">
          Telegram пока недоступен
        </p>
      )}
      {error && (
        <p role="alert" className="mt-1 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}