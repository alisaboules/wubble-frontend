import { NotificationSettings } from '@/types/notification.types';
import { Mail, Send } from 'lucide-react';
import { NotificationChannel } from '../notification/NotificationChannel';
import { RadioOption } from '../notification/RadioOption';
import { Check } from '@/types/check';
import { CheckboxOption } from '../notification/CheckboxOption';

interface NotificationSettingsProps {
  value: NotificationSettings;
  onChange: (value: NotificationSettings) => void;
  emailConfirmed: boolean;
  telegramConnected: boolean;
  checks: Pick<Check, 'id' | 'name' | 'url'>[];
}

export function MonitorNotificationSettings({ value, onChange, emailConfirmed, telegramConnected, checks }: NotificationSettingsProps) {
  const enabled = value.emailEnabled || value.telegramEnabled;
  const update = (patch: Partial<NotificationSettings>) => {
    onChange({ ...value, ...patch });
  };
  const toggleCheck = (id: string) => {
    const ids = value.checkIds ?? [];
    update({ checkIds: ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id] });
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-border">
        Настройте, о каких событиях монитора вы хотите получать сообщения.
      </p>
      <div className="grid gap-6 rounded-2xl bg-background px-5 py-5 shadow-[0_0_15px_0_#00000030] md:grid-cols-2 md:gap-10">
        <div className="flex flex-col gap-5">
          <section>
            <p className="mb-4 font-medium">Каналы уведомлений</p>
            <div className="flex flex-col gap-4">
              <NotificationChannel
                title="Электронная почта"
                description="На подтверждённый адрес вашего аккаунта"
                icon={Mail}
                checked={value.emailEnabled}
                available={emailConfirmed}
                availableText="Подтверждена"
                unavailableText="Почта не подтверждена"
                onChange={(checked) => update({ emailEnabled: checked })}
              />
              <NotificationChannel
                title="Telegram"
                description="Через Telegram-бота Wubble"
                icon={Send}
                checked={value.telegramEnabled}
                available={telegramConnected}
                availableText="Подключён"
                unavailableText="Telegram не подключён"
                onChange={(checked) => update({ telegramEnabled: checked })}
              />
            </div>
          </section>

          <fieldset disabled={!enabled} className="disabled:opacity-50">
            <legend className="mb-3 font-medium">О каких событиях сообщать</legend>
            <div className="flex flex-col gap-3">
              <CheckboxOption
                title="Обнаружен сбой"
                description="Когда открылся инцидент"
                checked={value.onFailure}
                onChange={(checked) => update({ onFailure: checked })}
              />
              <CheckboxOption
                title="Сервис восстановился"
                description="Когда инцидент закрылся"
                checked={value.onRecovery}
                onChange={(checked) => update({ onRecovery: checked })}
              />
            </div>
          </fieldset>
        </div>

        <fieldset disabled={!enabled} className="min-w-0 disabled:opacity-50">
          <legend className="mb-3 font-medium">Для каких проверок</legend>
          <div className="flex flex-col gap-2">
            <RadioOption
              name="checkScope"
              title="Все проверки"
              checked={value.checkIds === null}
              onChange={() => update({ checkIds: null })}
            />
            <RadioOption
              name="checkScope"
              title="Выбранные проверки"
              checked={value.checkIds !== null}
              onChange={() => update({ checkIds: [] })}
            />
          </div>

          {value.checkIds !== null && (
            <div className="custom-scrollbar mt-4 flex max-h-48 flex-col gap-3 overflow-y-auto pl-6">
              {checks.map((check) => (
                <CheckboxOption
                  key={check.id}
                  title={check.name}
                  description={check.url}
                  checked={value.checkIds?.includes(check.id) ?? false}
                  onChange={() => toggleCheck(check.id)}
                />
              ))}
            </div>
          )}
        </fieldset>
      </div>
    </div>
  );
}
