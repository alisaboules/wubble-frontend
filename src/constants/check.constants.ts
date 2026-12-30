import { CheckFormData } from "@/types/check";

export const CHECK_NAME_MAX = 25;
export const CHECK_URL_MAX = 2048;
export const CHECK_DEFAULT_PERIOD_HOURS = 24;
export const CHECK_HISTORY_LIMIT = 10;
export const CHECK_RESULTS_LIMIT = 1000;

export const CHECK_NAME_RULES = {
  validate: (value: string) =>
    value.trim().length > 0 || 'Введите название.',
  maxLength: {
    value: CHECK_NAME_MAX,
    message: `Максимум ${CHECK_NAME_MAX} символов.`,
  },
};

export const CHECK_URL_RULES = {
  required: 'Введите URL.',
  pattern: {
    value: /^\s*https?:\/\/\S+\s*$/i,
    message: 'Адрес должен начинаться с http:// или https://',
  },
  maxLength: {
    value: CHECK_URL_MAX,
    message: 'Слишком длинный адрес.',
  },
};

export const CHECK_STATUS_CODE_RULES = {
  valueAsNumber: true,
  required: 'Введите код.',
  min: {
    value: 100,
    message: 'От 100 до 599.',
  },
  max: {
    value: 599,
    message: 'От 100 до 599.',
  },
  validate: (value: number) =>
    Number.isInteger(value) || 'Введите целое число.',
};

export const CHECK_DEFAULT_VALUES: CheckFormData = {
  name: '',
  url: '',
  intervalSeconds: 300,
  timeoutSeconds: 10,
  expectedStatusCode: 200,
  failureThreshold: 3,
  recoveryThreshold: 1,
};