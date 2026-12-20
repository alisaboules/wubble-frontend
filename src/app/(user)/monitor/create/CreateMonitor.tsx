'use client';
import { MonitorFormFields } from '@/components/layout/fields/MonitorFormFields';
import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { useCreateMonitor } from '@/hooks/useCreateMonitor';

export function CreateMonitor() {
  const {
    register,
    errors,
    isSubmitting,
    clearMessages,
    handleCancel,
    handleCreate,
  } = useCreateMonitor();
  return (
    <div className="mx-auto flex min-h-115.5 w-[calc(100%-2rem)] max-w-91.5 flex-col items-center justify-center gap-7 rounded-3xl bg-background px-12 py-7 shadow-[0_0_50px_0_#00000040]">
      <div className="flex flex-col items-center justify-center text-center">
        <Heading className="mb-2">Создание монитора</Heading>
        <p className="max-w-60 text-border">Настройте мониторинг вашего веб-сервиса</p>
      </div>
      <form onSubmit={handleCreate} onChange={clearMessages} className="flex w-full flex-col">
        <MonitorFormFields errors={errors} register={register}/>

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
            onClick={handleCancel}
            className="w-full">
            Отмена
          </Button>
        </div>
      </form>
    </div>
  );
}
