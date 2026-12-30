'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { useProfile } from '@/hooks/useProfile';
import { LogOut } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { ProfileSkeleton } from './ProfileSkeleton';
import { ProfileAvatar } from './profileAvatar';
import { ProfileFields } from '@/components/layout/fields/ProfileFields';
import { ThemeSwitcher } from '@/components/ui/theme-switcher/ThemeSwitcher';
import { TelegramSettings } from '@/components/layout/content/TelegramSettings';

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

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileForm>({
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
            <LogOut size={25} className="hover:text-red-700 text-gpurple hover:rotate-15 transform transition-all" />
          </button>
        )}
      </div>
      {isUserLoading ? (
        <ProfileSkeleton />
      ) : (
        <>
          <ProfileAvatar
            avatarUrl={avatarUrl}
            isEditing={isEditing}
            isUploading={isAvatarUploading}
            emailConfirmed={user?.emailConfirmed ?? false}
            onUpload={uploadAvatar}
          />

          <div className="mt-4 flex flex-col text-lg">
            <ProfileFields
              name={user?.displayName || user?.username || '—'}
              email={user?.email ?? '—'}
              isEditing={isEditing}
              register={register}
              errors={errors}
            />

            <TelegramSettings isEditing={isEditing}/>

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
                isLoading={isSaving}>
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
