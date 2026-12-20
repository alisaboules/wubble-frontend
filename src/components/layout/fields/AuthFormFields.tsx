import { Field } from '@/components/ui/field/Field';
import { AUTH_USERNAME_RULES, AUTH_EMAIL_RULES, AUTH_PASSWORD_RULES } from '@/constants/auth.constants';
import type { TAuthFormData } from '@/types/auth.types';
import type { FieldErrors, UseFormRegister, UseFormClearErrors } from 'react-hook-form';

interface AuthFormFieldsProps {
  isLogin: boolean;
  register: UseFormRegister<TAuthFormData>;
  errors: FieldErrors<TAuthFormData>;
  clearErrors: UseFormClearErrors<TAuthFormData>;
}

export function AuthFormFields({ isLogin, register, errors, clearErrors }: AuthFormFieldsProps) {
  return (
    <>
      {!isLogin && (
        <Field
          label="Имя пользователя"
          type="text"
          registration={register('username', AUTH_USERNAME_RULES)}
          error={errors.username?.message}
          placeholder="Введите имя"
        />
      )}

      <Field
        label="Почта"
        type="email"
        registration={register('email', {
          ...AUTH_EMAIL_RULES,
          onChange: () => clearErrors('email'),
        })}
        error={errors.email?.message}
        placeholder="Введите почту"
      />

      <Field
        label="Пароль"
        type="password"
        registration={register('password', AUTH_PASSWORD_RULES)}
        error={errors.password?.message}
        placeholder="Введите пароль"
      />
    </>
  );
}