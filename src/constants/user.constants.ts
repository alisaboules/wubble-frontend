export const AVATAR_MAX_BYTES = 5 * 1024 * 1024;
export const AVATAR_TYPES = ['image/png', 'image/jpeg'];

export const NAME_MAX = 80;
export const EMAIL_MAX = 256;

export const PROFILE_QUERY_KEYS = {
  user: ['profile', 'user'] as const,
  avatar: ['profile', 'avatar'] as const,
};

export const USER_NAME_RULES = {
  required: 'Введите имя',
  maxLength: {
    value: NAME_MAX,
    message: `Максимум ${NAME_MAX} символов`,
  },
};

export const USER_EMAIL_RULES = {
  required: 'Введите почту',
  maxLength: {
    value: EMAIL_MAX,
    message: `Максимум ${EMAIL_MAX} символов`,
  },
};