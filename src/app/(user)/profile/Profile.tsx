'use client';

import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { useProfile } from '@/hooks/useProfile';
import Image from 'next/image';
import { LogOut, Pencil } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Field } from '@/components/ui/field/Field';
import { NAME_MAX } from '@/constants/user.constants';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { ThemeSwitcher } from '@/components/ui/theme-switcher/ThemeSwitcher';

interface ProfileForm {
  name: string;
  email: string;
}

export function Profile() {
  const {
    user,
    avatarUrl,
    isSaving,
    isAvatarUploading,
    isUserLoading,
    clearMessages,
    saveProfile,
    uploadAvatar,
    handleLogout,
  } = useProfile();

  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {register, handleSubmit, reset, formState: { errors }} = useForm<ProfileForm>({
    defaultValues: { name: '', email: '' },
  });

  const startEditing = () => {
    if (!user) return;
    reset({
      name: user.displayName ?? user.username ?? '',
      email: user.email,
    });
    clearMessages();
    setIsEditing(true);
  };

  const handleAvatarChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) await uploadAvatar(file);
  };

  const onSubmit = async (data: ProfileForm) => {
    if (await saveProfile(data)) {
      setIsEditing(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="md:mx-auto w-full rounded-3xl bg-background px-12.5 py-7.5 shadow-[0_0_50px_0_#00000040] md:mb-15 mb-7 md:mt-0">
      <div className="flex justify-between items-start">
        <Heading className="md:mb-5 mb-7 text-foreground">Мой профиль</Heading>
        {!isUserLoading && (
          <button type="button" className="mb-7 mt-1" onClick={handleLogout}>
            <LogOut
              size={25}
              className="hover:text-red-700 text-gpurple hover:rotate-15 transform transition-all"
            />
          </button>
        )}
      </div>
      {isUserLoading ? (
        <>
          <div className="flex justify-center">
            <SkeletonLoader className="size-37.5 rounded-full" />
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <SkeletonLoader className="h-6 w-40" />
            <SkeletonLoader className="h-5 w-2/3" />
            <SkeletonLoader className="mt-3 h-6 w-40" />
            <SkeletonLoader className="h-5 w-2/3" />
            <SkeletonLoader className="mt-6 h-12 w-full" />
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-center">
            <div className="relative size-37.5">
              <button
                type="button"
                disabled={!isEditing || isAvatarUploading}
                onClick={() => fileInputRef.current?.click()}
                aria-label="Сменить аватар"
                className="group relative size-37.5 overflow-hidden rounded-full bg-white/80 shadow-[0_0_15px_0_#00000030] disabled:cursor-default">
                {avatarUrl && (
                  <Image
                    src={avatarUrl}
                    alt="Аватар"
                    width={180}
                    height={180}
                    unoptimized
                    className="size-full object-cover"
                  />
                )}

                {isEditing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                    {isAvatarUploading ? (
                      <span className="text-sm">Загрузка…</span>
                    ) : (
                      <Pencil size={28} />
                    )}
                  </div>
                )}
              </button>
              {!user?.emailConfirmed && (
                <div className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-border px-3 py-1.5 text-xs font-medium text-white shadow-md">
                  Профиль не подтверждён
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </div>

          <div className="mt-4 flex flex-col text-lg">
            <div>
              {isEditing ? (
                <Field
                  label="Имя пользователя"
                  registration={register('name', {
                    required: 'Введите имя',
                    maxLength: {
                      value: NAME_MAX,
                      message: `Максимум ${NAME_MAX} символов`,
                    },
                  })}
                  error={errors.name?.message}
                />
              ) : (
                <>
                  <h3 className="font-medium text-foreground">Имя пользователя</h3>
                  <p className="text-border font-normal">{user?.displayName || user?.username}</p>
                </>
              )}
            </div>

            <div>
              {isEditing ? (
                <Field
                  label="Почта"
                  type="email"
                  registration={register('email', {
                    required: 'Введите почту',
                    maxLength: {
                      value: 256,
                      message: 'Максимум 256 символов',
                    },
                  })}
                  error={errors.email?.message}
                />
              ) : (
                <>
                  <h3 className="mt-4 font-medium text-foreground">Почта</h3>
                  <p className="text-border">{user?.email ?? '—'}</p>
                </>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span>Тема</span>
              <ThemeSwitcher />
            </div>
          </div>

          {isEditing ? (
            <div className="mt-4 flex flex-col gap-3">
              <Button
                type="submit"
                variant="primary"
                className="w-full rounded-[14px]"
                disabled={isSaving}
                isLoading={isSaving}
                >
                Сохранить
              </Button>

              <Button
                variant="tertiary"
                type="button"
                onClick={() => {
                  clearMessages();
                  reset();
                  setIsEditing(false);
                }}>
                Отмена
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              variant="primary"
              className="w-full mt-4 rounded-[14px]"
              onClick={startEditing}
              disabled={!user}>
              Редактировать
            </Button>
          )}
        </>
      )}
    </form>
  );
}
