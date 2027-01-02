import { authService } from '@/services/auth.services';
import type { TAuthFormData } from '@/types/auth.types';
import { useMutation } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { SubmitEventHandler, useRef, useTransition } from 'react';
import reCAPTCHA from 'react-google-recaptcha';
import { useForm, type SubmitHandler } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { setAuthData } from '@/store/auth.slice';
import { useAppDispatch } from '@/store';
import { USER_PAGE } from '@/config/user-page.config';
import { notify } from '@/components/ui/toast/notify';
import { getInvitationReturnPath, preserveInvitationHash } from '@/utils/invitation';

export function useAuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isLogin = searchParams.get('mode') === 'login';
  const type = isLogin ? 'login' : 'register';
  const dispatch = useAppDispatch();
  const [isPending, startTransition] = useTransition();
  const recaptchaRef = useRef<reCAPTCHA>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<TAuthFormData>({
    mode: 'onChange',
    shouldUnregister: true,
  });

  const handleAuth: SubmitEventHandler<HTMLFormElement> = (event) => {
    return handleSubmit(onSubmit)(event);
  };

  const toggleAuthMode = () => {
    clearErrors();
    recaptchaRef.current?.reset();
    router.replace(isLogin ? USER_PAGE.REGISTER : USER_PAGE.LOGIN);
  };

  const { mutateAsync, isPending: isAuthPending } = useMutation({
    mutationKey: [type],
    mutationFn: async ({ data, recaptchaToken }: { data: TAuthFormData; recaptchaToken: string }) => {
      await authService.main(type, data, recaptchaToken);
      if (type === 'login') {
        const { data: user } = await authService.getMe();
        dispatch(setAuthData(user));
        return user;
      }
    },
  });

  const onSubmit: SubmitHandler<TAuthFormData> = ({ username, email, password }) => {
    const token = recaptchaRef.current?.getValue();
    if (!token) {
      notify.info('Пройдите проверку recaptcha!', { id: 'recaptcha' });
      return;
    }

    const invitationHash = window.location.hash;
    toast.promise(mutateAsync({ data: { email, password, username }, recaptchaToken: token }), {
      loading: type === 'login' ? 'Входим...' : 'Создаём аккаунт...',
      success: () => {
        startTransition(() => {
          reset();
          if (type === 'login') {
            const invitationPath = getInvitationReturnPath(invitationHash);
            router.refresh();
            if (invitationPath) {
              router.replace(invitationPath);
            } else {
              router.push(USER_PAGE.HOME);
            }
          } else {
            router.replace(preserveInvitationHash(USER_PAGE.LOGIN, invitationHash));
          }
        });

        return isLogin ? 'Вы успешно вошли в систему' : 'Аккаунт успешно создан'
      },
      error: (e) => {
        if (axios.isAxiosError(e)) {
          if (e.response?.status === 409) {
            setError('email', {
              type: 'server',
              message: 'Пользователь с такой почтой уже существует.',
            });
            return 'Пользователь с такой почтой уже существует.';
          }
          if (e.response?.data?.code === 'invalid_recaptcha') {
            recaptchaRef.current?.reset();
            return 'Проверка CAPTCHA не пройдена. Попробуйте ещё раз.';
          }
          return e.response?.data?.message || 'Произошла ошибка.';
        }

        return 'Произошла неизвестная ошибка.';
      },
    });
  };

  const isLoading = isPending || isAuthPending;

  return {
    isLogin,
    register,
    errors,
    clearErrors,
    recaptchaRef,
    isLoading,
    toggleAuthMode,
    handleAuth,
  };
}
