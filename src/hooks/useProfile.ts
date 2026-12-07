
'use client';

import { useCallback, useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services/auth.services';
import type { TUser } from '@/types/user.types';
import { errorCatch } from '@/api/api.helper';
import { userService } from '@/services/user.services';
import { notify } from '@/components/ui/toast/notify';
import { AVATAR_MAX_BYTES, AVATAR_TYPES, NAME_MAX, PROFILE_QUERY_KEYS } from '@/constants/user.constants';
import { useRouter } from 'next/navigation';

export function useProfile() {
  const queryClient = useQueryClient();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const [, setIsLoggingOut] = useState(false);
  const userQuery = useQuery({
    queryKey: PROFILE_QUERY_KEYS.user,
    queryFn: async () => {
      const { data } = await authService.getMe();
      return data;
    },
  });

  const avatarQuery = useQuery({
    queryKey: PROFILE_QUERY_KEYS.avatar,
    queryFn: () => userService.getAvatar(),
  });

  const user = userQuery.data ?? null;

  useEffect(() => {
    if (!avatarQuery.data) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAvatarUrl(null);
      return;
    }
    const url = URL.createObjectURL(avatarQuery.data);
    setAvatarUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [avatarQuery.data]);

  const clearMessages = useCallback(() => {
    setError(null);
  }, []);

  const saveMutation = useMutation({
    mutationFn: async (values: { name: string; email: string }) => {
      if (!user) throw new Error('Пользователь не найден.');
      const name = values.name.trim();
      const email = values.email.trim();
      let updatedUser: TUser | null = null;
      if (name !== (user.username ?? '')) {
        const { data } = await userService.updateName(name);
        updatedUser = data;
        queryClient.setQueryData<TUser>(
          PROFILE_QUERY_KEYS.user,
          (prev) => (prev ? { ...prev, ...data } : data),
        );
      }

      if (email.toLowerCase() !== user.email.toLowerCase()) {
        await userService.requestEmailChange(email);
      }

      return updatedUser;
    },
  });

  const avatarMutation = useMutation({
    mutationFn: (file: File) => userService.uploadAvatar(file),
    onSuccess: (_, file) => {
      queryClient.setQueryData<Blob>(
        PROFILE_QUERY_KEYS.avatar,
        file,
      );
    },
  });

  const saveProfile = useCallback(
    async (values: { name: string; email: string }): Promise<boolean> => {
      if (!user) return false;
      const name = values.name.trim();
      const email = values.email.trim();
      if (!name) {
        setError('Введите имя.');
        return false;
      }

      if (name.length > NAME_MAX) {
        setError(`Имя не длиннее ${NAME_MAX} символов.`);
        return false;
      }

      if (!email) {
        setError('Введите почту.');
        return false;
      }

      clearMessages();

      try {
        await saveMutation.mutateAsync({ name, email });
        notify.success('Профиль успешно обновлён');
        return true;
      } catch (e) {
        const message = errorCatch(e);
        setError(message);
        notify.error(message);
        return false;
      }
    },
    [user, clearMessages, saveMutation],
  );

  const uploadAvatar = useCallback(
    async (file: File): Promise<boolean> => {
      if (!AVATAR_TYPES.includes(file.type)) {
        notify.error('Нужен PNG или JPEG.');
        return false;
      }

      if (file.size > AVATAR_MAX_BYTES) {
        notify.error('Файл больше 2 МБ.');
        return false;
      }

      clearMessages();

      try {
        await avatarMutation.mutateAsync(file);
        notify.success('Профиль успешно обновлён');
        return true;
      } catch (e) {
        const message = errorCatch(e);
        setError(message);
        notify.error(message);
        return false;
      }
    },
    [clearMessages, avatarMutation],
  );

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await authService.logout();
      notify.success('Вы вышли из аккаунта');
      router.replace('/auth');
    } catch {
      notify.error('Не удалось выйти из аккаунта');
      setIsLoggingOut(false);
    }
  };

  const queryError = userQuery.error ?? avatarQuery.error;

  return {
    user,
    avatarUrl,
    isLoading: userQuery.isLoading || avatarQuery.isLoading,
    isSaving: saveMutation.isPending,
    isAvatarUploading: avatarMutation.isPending,
    isUserLoading: userQuery.isLoading,
    error: error ?? (queryError ? errorCatch(queryError) : null),
    clearMessages,
    saveProfile,
    uploadAvatar,
    handleLogout
  };
}
