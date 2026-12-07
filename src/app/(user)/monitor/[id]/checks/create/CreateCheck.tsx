'use client';
import { errorCatch } from '@/api/api.helper';
import { Button } from '@/components/ui/button/Button';
import { Field } from '@/components/ui/field/Field';
import { SelectField } from '@/components/ui/field/SelectField';
import { Heading } from '@/components/ui/Heading';
import { notify } from '@/components/ui/toast/notify';
import { INTERVALS, THRESHOLDS, TIMEOUTS } from '@/constants/monitor.constants';
import { checkService } from '@/services/check.services';
import { CheckFormData } from '@/types/check';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';

export function CreateCheck({ monitorId }: { monitorId: string }) {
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
    defaultValues: {
      name: '',
      url: '',
      intervalSeconds: 300,
      timeoutSeconds: 10,
      expectedStatusCode: 200,
      failureThreshold: 3,
      recoveryThreshold: 1,
    },
  });

  const onSubmit = async (form: CheckFormData) => {
    clearErrors('root');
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
      notify.error('Не удалось создать проверку. Попробуйте позже')
      setError('root', { message: errorCatch(e) });
    }
  };

  return (
    <div className="w-full md:mb-20 mt-10 md:mt-20 md:min-h-0 mx-auto max-w-7xl rounded-3xl md:max-h-120 min-h-screen bg-background px-8 py-6 shadow-[0_0_50px_0_#00000040]">
      <div className="flex flex-col items-center gap-2 text-center mb-8">
        <Heading className="justify-center text-foreground mb-2">Создание проверки</Heading>
        <span className="text-border">Настройте параметры проверки для вашего монитора</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} onChange={() => clearErrors('root')}>
        <div className="grid grid-cols-1 gap-x-10 md:grid-cols-3 items-start">
          <div className="order-1 md:order-1">
            <Field
              label="Название"
              type="text"
              placeholder="Введите название проверки"
              registration={register('name', {
                validate: (v) => v.trim().length > 0 || 'Введите название.',
                maxLength: { value: 25, message: 'Максимум 25 символов.' },
              })}
              error={errors.name?.message}
            />
          </div>

          <div className="order-2 md:order-4">
            <Field
              label="URL"
              type="url"
              placeholder="https://example.com"
              registration={register('url', {
                required: 'Введите URL.',
                pattern: {
                  value: /^\s*https?:\/\/\S+\s*$/i,
                  message: 'Адрес должен начинаться с http:// или https://',
                },
                maxLength: { value: 2048, message: 'Слишком длинный адрес.' },
              })}
              error={errors.url?.message}
            />
          </div>

          <div className="order-3 md:order-2">
            <Controller
              name="intervalSeconds"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Интервал"
                  options={INTERVALS}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                />
              )}
            />
          </div>

          <div className="order-4 md:order-5">
            <Controller
              name="timeoutSeconds"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Таймаут"
                  options={TIMEOUTS}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                />
              )}
            />
          </div>

          <div className="order-5 md:order-3">
            <Field
              label="Ожидаемый HTTP-код"
              type="number"
              placeholder="200"
              registration={register('expectedStatusCode', {
                valueAsNumber: true,
                required: 'Введите код.',
                min: { value: 100, message: 'От 100 до 599.' },
                max: { value: 599, message: 'От 100 до 599.' },
                validate: (value) => Number.isInteger(value) || 'Введите целое число.',
              })}
              error={errors.expectedStatusCode?.message}
            />
          </div>

          <div className="order-6 md:order-6">
            <Controller
              name="failureThreshold"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Неуспешных проверок для открытия инцидента"
                  options={THRESHOLDS}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                />
            )}/>
          </div>

          <div className='order-7 md:order-7'>
            <Controller
              name="recoveryThreshold"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Успешных проверок для закрытия инцидента"
                  options={THRESHOLDS}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                />
              )}
            />
          </div>

          <div className="order-8 flex w-full md:mb-4 flex-col gap-4 md:mt-0 mt-2 md:col-start-3 md:row-start-2 md:row-span-2 md:self-end">
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting}
              disabled={isSubmitting}
              className="w-full">
              Создать проверку
            </Button>
            <Button
              type="button"
              variant="tertiary"
              onClick={() => router.back()}
              className="w-full border border-current">
              Отмена
            </Button>
          </div>
        </div>

        {errors.root && (
          <p className="mt-4 text-center text-sm text-red-500">{errors.root.message}</p>
        )}
      </form>
    </div>
  );
}
