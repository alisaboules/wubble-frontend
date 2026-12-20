import { Field } from "@/components/ui/field/Field";
import { Textarea } from "@/components/ui/textarea/Textarea";
import { MONITOR_DESCRIPTION_RULES, MONITOR_NAME_RULES } from "@/constants/monitor.constants";
import type { MonitorFormData } from '@/types/monitors.types';
import type { UseFormRegister, FieldErrors } from 'react-hook-form';

interface MonitorFormFieldsProps {
  register: UseFormRegister<MonitorFormData>;
  errors: FieldErrors<MonitorFormData>;
}

export function MonitorFormFields({register, errors}: MonitorFormFieldsProps) {
  return (
    <>
      <Field
        label="Название"
        type="text"
        placeholder="Введите название монитора"
        registration={register('name', MONITOR_NAME_RULES)}
        error={errors.name?.message}
      />

      <Textarea
        label="Описание"
        placeholder="Введите описание монитора"
        registration={register('description', MONITOR_DESCRIPTION_RULES)}
        error={errors.description?.message}
      />
    </>
  );
}
