import { Field } from '@/components/ui/field/Field';
import { SelectField } from '@/components/ui/field/SelectField';
import {
  CHECK_NAME_RULES,
  CHECK_STATUS_CODE_RULES,
  CHECK_URL_RULES,
} from '@/constants/check.constants';
import { INTERVALS, THRESHOLDS, TIMEOUTS } from '@/constants/monitor.constants';
import type { CheckFormData } from '@/types/check';
import { Controller, type Control, type FieldErrors, type UseFormRegister } from 'react-hook-form';

interface CheckFormFieldsProps {
  register: UseFormRegister<CheckFormData>;
  errors: FieldErrors<CheckFormData>;
  control: Control<CheckFormData>;
}

export function CheckFormFields({ register, errors, control }: CheckFormFieldsProps) {
  return (
    <>
      <div className="order-1 md:order-1 md:col-start-1 md:row-start-1">
        <Field
          label="Название"
          type="text"
          placeholder="Введите название проверки"
          registration={register('name', CHECK_NAME_RULES)}
          error={errors.name?.message}
        />
      </div>

      <div className="order-2 md:order-4 md:col-start-1 md:row-start-2">
        <Field
          label="URL"
          type="url"
          placeholder="https://example.com"
          registration={register('url', CHECK_URL_RULES)}
          error={errors.url?.message}
        />
      </div>

      <div className="order-3 md:order-2 md:col-start-2 md:row-start-1">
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

      <div className="order-4 md:order-5 md:col-start-2 md:row-start-2">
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

      <div className="order-5 md:order-3 md:col-start-3 md:row-start-1">
        <Field
          label="Ожидаемый HTTP-код"
          type="number"
          placeholder="200"
          registration={register('expectedStatusCode', CHECK_STATUS_CODE_RULES)}
          error={errors.expectedStatusCode?.message}
        />
      </div>

      <div className="order-6 md:order-6 md:col-start-1 md:row-start-3">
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
          )}
        />
      </div>

      <div className="order-7 md:order-7 md:col-start-2 md:row-start-3">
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
    </>
  );
}
