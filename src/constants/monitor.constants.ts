import { MonitorFormData } from "@/types/monitors.types";

export const RESULT = {
  Up: 'Успешно',
  Down: 'Неуспешно',
  Error: 'Ошибка проверки',
  Unknown: 'Ещё не запускалась',
};

export const PERIODS = [
  { label: '1 час', hours: 1 },
  { label: '24 часа', hours: 24 },
  { label: '7 дней', hours: 168 },
  { label: '30 дней', hours: 720 },
];

export const INTERVALS = [
  { value: 60, label: '1 минута' },
  { value: 300, label: '5 минут' },
  { value: 600, label: '10 минут' },
  { value: 1800, label: '30 минут' },
  { value: 3600, label: '1 час' },
];

export const TIMEOUTS = [
  { value: 5, label: '5 секунд' },
  { value: 10, label: '10 секунд' },
  { value: 20, label: '20 секунд' },
  { value: 30, label: '30 секунд' },
];

export const THRESHOLDS = Array.from({ length: 10 }, (_, i) => ({ value: i + 1, label: String(i + 1) }));

export const MONITOR_NAME_MAX = 20;
export const MONITOR_DESCRIPTION_MAX = 150;

export const MONITOR_NAME_RULES = {
  validate: (value: string) =>
    value.trim().length > 0 || 'Введите название.',
  maxLength: {
    value: MONITOR_NAME_MAX,
    message: `Максимум ${MONITOR_NAME_MAX} символов.`,
  },
};

export const MONITOR_DESCRIPTION_RULES = {
  maxLength: {
    value: MONITOR_DESCRIPTION_MAX,
    message: `Максимум ${MONITOR_DESCRIPTION_MAX} символов.`,
  },
};

export const MONITOR_DEFAULT_VALUES: MonitorFormData = {
  name: '',
  description: '',
};