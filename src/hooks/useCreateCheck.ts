'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { errorCatch } from '@/api/api.helper';
import { notify } from '@/components/ui/toast/notify';
import { checkService } from '@/services/check.services';
import { CHECK_DEFAULT_VALUES } from '@/constants/check.constants';
import type { CheckFormData } from '@/types/check';

export function useCreateCheck(monitorId: string) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckFormData>({
    mode: 'onChange',
    defaultValues: CHECK_DEFAULT_VALUES,
  });

  const clearMessages = () => {
    clearErrors('root');
  };

  const handleCancel = () => {
    router.back();
  };

  const onSubmit = async (form: CheckFormData) => {
    clearMessages();

    try {
      await checkService.create(monitorId, {
        ...form,
        name: form.name.trim(),
        url: form.url.trim(),
        method: 'GET',
        bodyContains: null,
        isEnabled: true,
      });
      notify.success('Проверка создана');
      router.back();
    } catch (e) {
      notify.error('Не удалось создать проверку. Попробуйте позже');
      setError('root', {
        message: errorCatch(e),
      });
    }
  };

  return {
    register,
    control,
    errors,
    isSubmitting,
    clearMessages,
    handleCancel,
    handleCreate: handleSubmit(onSubmit),
  };
}