import { Checkbox } from '@/components/ui/button/Checkbox';
import { NotificationSettings } from '@/types/notification.types';
import { cn } from '@/utils/cn';
import { Mail } from 'lucide-react';

interface NotificationSettingsProps {
  value: NotificationSettings;
  onChange: (value: NotificationSettings) => void;
  emailConfirmed: boolean;
  checks: {
    id: string;
    name: string;
    url: string;
  }[];
}

export function MonitorNotificationSettings({
  value,
  onChange,
  emailConfirmed,
  checks,
}: NotificationSettingsProps) {
  const update = (patch: Partial<NotificationSettings>) => {
    onChange({ ...value, ...patch });
  };

  const toggleCheck = (id: string) => {
    update({
      selectedCheckIds: value.selectedCheckIds.includes(id)
        ? value.selectedCheckIds.filter((item) => item !== id)
        : [...value.selectedCheckIds, id],
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-border">
        Настройте, о каких событиях монитора вы хотите получать сообщения.
      </p>

      <label className="flex cursor-pointer items-center gap-2">
        <Checkbox
          checked={value.enabled}
          onChange={(event) => update({ enabled: event.target.checked })}
        />
        Получать уведомления
      </label>

      <fieldset
        disabled={!value.enabled}
        className="grid gap-6 rounded-2xl bg-background
          px-5 py-5 shadow-[0_0_15px_0_#00000030]
          disabled:opacity-50 md:grid-cols-2 md:gap-10">
        <div className="flex flex-col gap-5">
          <section>
            <h3 className="mb-4 font-medium">Канал уведомлений</h3>

            <div className="flex items-center gap-2">
              <Mail className="size-4" />
              <span className="text-sm">Электронная почта</span>
            </div>

            <p className="mt-1 text-sm text-border">На подтверждённый адрес вашего аккаунта</p>

            <p className={cn('mt-1 text-sm', emailConfirmed ? 'text-green-500' : 'text-red-500')}>
              {emailConfirmed ? 'Доступен' : 'Почта не подтверждена'}
            </p>
          </section>

          <section>
            <h3 className="mb-3 font-medium">О каких событиях сообщать</h3>

            <div className="flex flex-col gap-3">
              <label className="flex cursor-pointer items-start gap-2">
                <Checkbox
                  checked={value.notifyOnFailure}
                  onChange={(event) => update({ notifyOnFailure: event.target.checked })}
                  className="mt-1"
                />

                <div>
                  <p className="text-sm">Обнаружен сбой</p>
                  <p className="text-xs text-border">Когда открылся инцидент</p>
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-2">
                <Checkbox
                  checked={value.notifyOnRecovery}
                  onChange={(event) => update({ notifyOnRecovery: event.target.checked })}
                  className="mt-1"
                />

                <div>
                  <p className="text-sm">Сервис восстановился</p>
                  <p className="text-xs text-border">Когда инцидент закрылся</p>
                </div>
              </label>
            </div>
          </section>
        </div>

        <section className="min-w-0">
          <h3 className="mb-3 font-medium">Для каких проверок</h3>

          <div className="flex flex-col gap-2">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="checkScope"
                checked={value.checkScope === 'all'}
                onChange={() => update({ checkScope: 'all' })}
                className="size-4 accent-gpurple"
              />
              <span className="text-sm">Все проверки</span>
            </label>

            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="checkScope"
                checked={value.checkScope === 'selected'}
                onChange={() => update({ checkScope: 'selected' })}
                className="size-4 accent-gpurple"
              />
              <span className="text-sm">Выбранные проверки</span>
            </label>
          </div>

          {value.checkScope === 'selected' && (
            <div
              className="custom-scrollbar mt-4 flex max-h-48
              flex-col gap-3 overflow-y-auto pl-6">
              {checks.map((check) => (
                <label key={check.id} className="flex cursor-pointer items-start gap-2">
                  <Checkbox
                    checked={value.selectedCheckIds.includes(check.id)}
                    onChange={() => toggleCheck(check.id)}
                    className="mt-1"
                  />

                  <div className="min-w-0">
                    <p className="text-sm">{check.name}</p>
                    <p className="truncate text-xs text-border">{check.url}</p>
                  </div>
                </label>
              ))}
            </div>
          )}
        </section>
      </fieldset>
    </div>
  );
}
