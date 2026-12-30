'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button/Button';
import { Popup } from '@/components/ui/popup/Popup';
import { ConfirmPopup } from '@/components/ui/popup/ConfirmPopup';
import { MonitorNotificationSettings } from './MonitorNotificationSettings';
import { cn } from '@/utils/cn';
import { MonitorFormFields } from '../fields/MonitorFormFields';
import { useForm } from 'react-hook-form';
import { Monitor, MonitorFormData } from '@/types/monitors.types';
import { Check } from '@/types/check';
import { errorCatch } from '@/api/api.helper';
import { useNotificationSettings } from '@/hooks/useNotificationSettings';

type SettingsTab = 'general' | 'notifications';

interface MonitorSettingsPopupProps {
  monitor: Pick<Monitor, 'id' | 'name' | 'description'>;
  checks: Pick<Check, 'id' | 'name' | 'url'>[];
  canEdit: boolean;
  canDelete: boolean;
  emailConfirmed: boolean;
  onClose: () => void;
  onSaveGeneral: (data: MonitorFormData) => Promise<void>;
  onDelete: () => Promise<void>;
}

export function MonitorSettingsPopup({
  monitor,
  checks,
  canEdit,
  canDelete,
  emailConfirmed,
  onClose,
  onSaveGeneral,
  onDelete,
}: MonitorSettingsPopupProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>(canEdit ? 'general' : 'notifications');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MonitorFormData>({
    mode: 'onChange',
    defaultValues: {
      name: monitor.name,
      description: monitor.description ?? '',
    },
  });

  const {
    settings: notifications,
    setSettings: setNotifications,
    telegramConnected,
    isLoading: isNotificationsLoading,
    error: notificationsError,
    saveNotifications
  } = useNotificationSettings(monitor.id);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setError('');
    setIsSaving(true);
    try {
      if (activeTab === 'general' && canEdit) {
        await handleSubmit(async ({ name, description }: MonitorFormData) => {
          await onSaveGeneral({
            name: name.trim(),
            description: description.trim(),
          });
          onClose();
        })();
      } else {
        if (!notifications) return;
        await saveNotifications(notifications);
        onClose();
      }
    } catch (e) {
      setError(errorCatch(e));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    setError('');
    try {
      await onDelete();
      onClose();
    } catch (e) {
      setIsDeleteOpen(false);
      setError(errorCatch(e));
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Popup title="Настройки монитора" onClose={onClose} className="max-w-100 md:max-w-235 min-h-100 md:h-144">
        <div className="mb-5 flex shrink-0 gap-6 md:gap-12">
          {canEdit && (
            <button  type="button" onClick={() => setActiveTab('general')}
              className={cn('border-b-2 pb-0.5 text-sm md:text-base transition-colors', activeTab === 'general' ? 'border-gpurple text-foreground' : 'border-transparent text-border hover:text-foreground',
              )}>
              Основные
            </button>
          )}
          <button type="button" onClick={() => setActiveTab('notifications')}
            className={cn('border-b-2 pb-0.5 text-sm md:text-base transition-colors', activeTab === 'notifications' ? 'border-gpurple text-foreground' : 'border-transparent text-border hover:text-foreground' )}>
            Мои уведомления
          </button>
        </div>
        <div
          className="custom-scrollbar min-h-0 flex-1 overflow-y-auto px-2 -mx-2 pb-3">
          {activeTab === 'general' ? (
            <div className="flex w-full flex-col md:max-w-[52%]">
              <MonitorFormFields register={register} errors={errors} />
            </div>
          ) : isNotificationsLoading ? (
            <p className="text-sm text-border">Загрузка настроек...</p>
          ) : notificationsError ? (
            <p className="text-sm text-error">{notificationsError}</p>
          ) : notifications ? (
            <MonitorNotificationSettings
              value={notifications}
              onChange={setNotifications}
              checks={checks}
              emailConfirmed={emailConfirmed}
              telegramConnected={telegramConnected}
            />
          ) : null}
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm text-error">
            {error}
          </p>
        )}
        <div
          className="mt-6 flex shrink-0 flex-col
          gap-3 md:flex-row md:items-center md:gap-5">
          {activeTab === 'general' && canDelete && (
            <button
              type="button"
              onClick={() => setIsDeleteOpen(true)}
              className="order-3 rounded-[14px] border-2 border-delete px-6 py-2.5 text-delete bg-transparent hover:bg-delete/10 transition-colors md:order-1 md:mr-auto">
              Удалить монитор
            </button>
          )}
          <Button
            type="button"
            variant="tertiary"
            onClick={onClose}
            className="order-2 w-full md:ml-auto md:w-auto">
            Отмена
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={handleSave}
            isLoading={isSaving}
            disabled={ isSaving ||  isDeleting ||
              (activeTab === 'notifications' && (isNotificationsLoading || !notifications || !!notificationsError))
            }
            className="order-1 w-full md:order-3 md:w-auto">
            Сохранить изменения
          </Button>
        </div>
      </Popup>

      {isDeleteOpen && (
        <ConfirmPopup
          message="Вы уверены, что хотите удалить этот монитор? История и проверки также будут удалены."
          onClose={() => setIsDeleteOpen(false)}
          onConfirm={handleDelete}
          isLoading={isDeleting}
        />
      )}
    </>
  );
}
