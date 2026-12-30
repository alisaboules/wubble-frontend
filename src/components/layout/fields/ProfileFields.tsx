import { Field } from '@/components/ui/field/Field';
import { USER_EMAIL_RULES, USER_NAME_RULES } from '@/constants/user.constants';
import { ProfileForm } from '@/types/user.types';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';

interface ProfileFieldsProps {
  name: string;
  email: string;
  isEditing: boolean;
  register: UseFormRegister<ProfileForm>;
  errors: FieldErrors<ProfileForm>;
}

export function ProfileFields({ name, email, isEditing, register, errors }: ProfileFieldsProps) {
  if (!isEditing) {
    return (
      <>
        <div>
          <h3 className="font-medium text-foreground">
            Имя пользователя
          </h3>
          <p className="font-normal text-border">{name}</p>
        </div>

        <div className='my-4'>
          <h3 className="font-medium text-foreground">
            Почта
          </h3>
          <p className="text-border">{email}</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Field
        label="Имя пользователя"
        registration={register('name', USER_NAME_RULES)}
        error={errors.name?.message}
      />

      <Field
        label="Почта"
        type="email"
        registration={register('email', USER_EMAIL_RULES)}
        error={errors.email?.message}
      />
    </>
  );
}