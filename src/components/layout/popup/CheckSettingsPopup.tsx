'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { errorCatch } from '@/api/api.helper';
import { Button } from '@/components/ui/button/Button';
import { Popup } from '@/components/ui/popup/Popup';
import { ConfirmPopup } from '@/components/ui/popup/ConfirmPopup';
import { CheckFormFields } from '../fields/CheckFormFields';
import type { CheckFormData } from '@/types/check';

interface CheckSettingsPopupProps {
  check: CheckFormData;
  canDelete: boolean;
  onClose: () => void;
  onSave: (data: CheckFormData) => Promise<void>;
  onDelete: () => Promise<void>;
}

export function CheckSettingsPopup({
  check,
  canDelete,
  onClose,
  onSave,
  onDelete,
}: CheckSettingsPopupProps) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const {register, control, handleSubmit, setError, clearErrors, formState: { errors, isSubmitting }} = useForm<CheckFormData>({
    mode: 'onChange',
    defaultValues: {
      name: check.name,
      url: check.url,
      intervalSeconds: check.intervalSeconds,
      timeoutSeconds: check.timeoutSeconds,
      expectedStatusCode: check.expectedStatusCode,
      failureThreshold: check.failureThreshold,
      recoveryThreshold: check.recoveryThreshold,
    },
  });

  const isBusy = isSubmitting || isDeleting;

  const onSubmit = async (data: CheckFormData) => {
    clearErrors('root');
    try {
      await onSave({
        ...data,
        name: data.name.trim(),
        url: data.url.trim(),
      });
      onClose();
    } catch (e) {
      setError('root', {
        message: errorCatch(e),
      });
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    clearErrors('root');
    try {
      await onDelete();
      onClose();
    } catch (e) {
      setIsDeleteOpen(false);
      setError('root', {
        message: errorCatch(e),
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Popup title="Настройки проверки" onClose={() => {if (!isBusy) onClose()}} className="max-w-100 md:max-w-330 md:min-h-110">
        <form
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => clearErrors('root')}
          className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 md:overflow-visible overflow-y-auto">
            <fieldset disabled={isBusy} className="grid grid-cols-1 items-start gap-x-10 md:grid-cols-3">
              <CheckFormFields register={register} control={control} errors={errors} />
            </fieldset>
          </div>

          {errors.root && (
            <p role="alert" className="mt-3 text-sm text-red-500">
              {errors.root.message}
            </p>
          )}

          <div className="mt-6 flex shrink-0 flex-col gap-3 md:mt-10 md:flex-row md:items-center md:gap-5">
            {canDelete && (
              <button type="button" disabled={isBusy} onClick={() => setIsDeleteOpen(true)}
                className="order-3 rounded-[14px] border-2 border-delete px-6 py-2.5 text-delete bg-transparent hover:bg-delete/10 transition-colors md:order-1 md:mr-auto">
                Удалить проверку
              </button>
            )}

            <Button
              type="button"
              variant="tertiary"
              disabled={isBusy}
              onClick={onClose}
              className="order-2 w-full md:ml-auto md:w-auto">
              Отмена
            </Button>

            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              disabled={isBusy}
              className="order-1 w-full md:order-3 md:w-auto">
              Сохранить изменения
            </Button>
          </div>
        </form>
      </Popup>

      {isDeleteOpen && (
        <ConfirmPopup
          message="Вы уверены, что хотите удалить эту проверку? История и инциденты также будут удалены."
          onClose={() => {
            if (!isDeleting) setIsDeleteOpen(false);
          }}
          onConfirm={handleDelete}
          isLoading={isDeleting}
        />
      )}
    </>
  );
}
