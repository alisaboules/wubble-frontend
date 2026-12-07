'use client';
import { errorCatch } from '@/api/api.helper';
import { Button } from '@/components/ui/button/Button';
import { Field } from '@/components/ui/field/Field';
import { Heading } from '@/components/ui/Heading';
import { Textarea } from '@/components/ui/textarea/Textarea';
import { notify } from '@/components/ui/toast/notify';
import { monitorService } from '@/services/monitor.services';
import { MonitorFormData } from '@/types/monitors.types';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

export function CreateMonitor() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<MonitorFormData>({ mode: 'onChange' });

  const onSubmit = async ({ name, description }: MonitorFormData) => {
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
      setError('root', { message: errorCatch(e) });
    }
  };
  return (
    <div className="mx-auto flex min-h-115.5 w-[calc(100%-2rem)] max-w-91.5 flex-col items-center justify-center gap-7 rounded-3xl bg-background px-12 py-7 shadow-[0_0_50px_0_#00000040]">
      <div className="flex flex-col items-center justify-center text-center">
        <Heading className="mb-2">Создание монитора</Heading>
        <p className="max-w-60 text-border">Настройте мониторинг вашего веб-сервиса</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col">
        <Field
          label="Название"
          type="text"
          placeholder="Введите название монитора"
          registration={register('name', {
            validate: (v) => v.trim().length > 0 || 'Введите название.',
            maxLength: { value: 20, message: 'Максимум 20 символов.' },
          })}
          error={errors.name?.message}
        />

        <Textarea
          label="Описание"
          placeholder="Введите описание монитора"
          registration={register('description', {
            maxLength: {
              value: 150,
              message: 'Максимум 150 символов.',
            },
          })}
          error={errors.description?.message}
        />

        <div className="flex flex-col gap-3">
          <Button
            isLoading={isSubmitting}
            disabled={isSubmitting}
            type="submit"
            variant="primary"
            className="w-full">
            Создать монитор
          </Button>
          <Button
            type="button"
            variant="tertiary"
            onClick={() => router.back()}
            className="w-full border border-current">
            Отмена
          </Button>
        </div>
      </form>
    </div>
  );
}
