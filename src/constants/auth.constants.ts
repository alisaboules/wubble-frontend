export enum EnumTokens {
  ACCESS_TOKEN = 'wubble_access',
  REFRESH_TOKEN = 'wubble_refresh',
}

export const STEPS = [
  { title: 'Создайте монитор', text: 'Добавьте URL и настройте проверки' },
  { title: 'Добавьте HTTP-проверку', text: 'Укажите параметры и интервал' },
  { title: 'Просматривайте результаты', text: 'Следите за статусом и получайте уведомления' },
];

export const USERNAME_MIN = 3;
export const USERNAME_MAX = 20;
export const PASSWORD_MIN = 8;

export const AUTH_USERNAME_RULES = {
  required: 'Введите имя пользователя',
  minLength: {
    value: USERNAME_MIN,
    message: `Минимум ${USERNAME_MIN} символа`,
  },
  maxLength: {
    value: USERNAME_MAX,
    message: `Максимум ${USERNAME_MAX} символов`,
  },
  pattern: {
    value: /^[a-zA-Z0-9_]+$/,
    message: 'Допустимы только латинские буквы, цифры и _',
  },
};

export const AUTH_EMAIL_RULES = {
  required: 'Введите почту',
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Введите корректный адрес почты',
  },
};

export const AUTH_PASSWORD_RULES = {
  required: 'Введите пароль',
  minLength: {
    value: PASSWORD_MIN,
    message: `Минимум ${PASSWORD_MIN} символов`,
  },
};