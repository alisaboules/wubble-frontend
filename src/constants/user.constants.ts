export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;
export const AVATAR_TYPES = ['image/png', 'image/jpeg'];

export const NAME_MAX = 80;

export const PROFILE_QUERY_KEYS = {
  user: ['profile', 'user'] as const,
  avatar: ['profile', 'avatar'] as const,
};