'use client';

import { AuthFormFields } from '@/components/layout/fields/AuthFormFields';
import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { useAuthForm } from '@/hooks/useAuthForm';
import { AuthCaptcha } from './AuthCaptcha';

export function Auth() {
  const {
    isLogin,
    register,
    errors,
    clearErrors,
    recaptchaRef,
    isLoading,
    toggleAuthMode,
    handleAuth,
  } = useAuthForm();

  return (
    <div className="w-screen min-h-dvh flex justify-center items-center overflow-x-hidden ">
      <div className="w-full md:w-1/2 lg:w-1/4 md:px-10 py-8.25 px-10 shadow-[0px_0px_50px_0px_#00000040] rounded-3xl bg-background flex-column justify-center">
        <Heading className="text-center">{isLogin ? 'Вход' : 'Регистрация'}</Heading>

        {isLoading ? (
          <SkeletonLoader count={4} className={'h-10'} />
        ) : (
          <form onSubmit={handleAuth}>
            <AuthFormFields
              isLogin={isLogin}
              register={register}
              errors={errors}
              clearErrors={clearErrors}
            />

            <AuthCaptcha recaptchaRef={recaptchaRef} />

            <div className="text-center">
              <Button isLoading={isLoading} type="submit" variant="primary" className="w-full">
                {isLogin ? 'Войти' : 'Зарегистрироваться'}
              </Button>
            </div>
          </form>
        )}

        <div className="flex justify-center mt-5 items-center gap-2">
          <span className="font-normal text-border">
            {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}
          </span>

          <Button
            type="button"
            variant="secondary"
            disabled={isLoading}
            onClick={toggleAuthMode}
            className="px-0 py-0 font-normal">
            {isLogin ? 'Регистрация' : 'Войти'}
          </Button>
        </div>
      </div>
    </div>
  );
}
