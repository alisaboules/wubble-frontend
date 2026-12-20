'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { errorCatch } from '@/api/api.helper';
import { notify } from '@/components/ui/toast/notify';
import { monitorService } from '@/services/monitor.services';
import { MONITOR_DEFAULT_VALUES } from '@/constants/monitor.constants';
import type { MonitorFormData } from '@/types/monitors.types';

export function useCreateMonitor() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<MonitorFormData>({
    mode: 'onChange',
    defaultValues: MONITOR_DEFAULT_VALUES,
  });

  const clearMessages = () => {
    clearErrors('root');
  };

  const handleCancel = () => {
    router.back();
  };

  const onSubmit = async ({ name, description }: MonitorFormData) => {
    clearMessages();
    try {
      await monitorService.create({
        name: name.trim(),
        description: description.trim() || null,
        emailNotificationsEnabled: false,
      });
      notify.success('Монитор создан');
      router.back();
    } catch (e) {
      notify.error('Не удалось создать монитор. Попробуйте позже');
      setError('root', {
        message: errorCatch(e),
      });
    }
  };

  return {
    register,
    errors,
    isSubmitting,
    clearMessages,
    handleCancel,
    handleCreate: handleSubmit(onSubmit),
  };
}