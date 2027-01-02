import { Radio } from '@/components/ui/button/Radio';
import { MEMBER_ROLES, MONITOR_ROLES } from '@/constants/monitorMembers.constants';
import { MemberRole } from '@/types/monitorMembers.types';

interface MemberRoleFieldProps {
  value: MemberRole;
  onChange: (value: MemberRole) => void;
  disabled?: boolean;
}

export function MemberRoleField({ value, onChange, disabled }: MemberRoleFieldProps) {
  return (
    <fieldset disabled={disabled} className="flex flex-col gap-3">
      <legend className="mb-3 text-sm text-foreground">Роль участника</legend>
      {MEMBER_ROLES.map((role) => (
        <label key={role} className="flex items-start gap-2 cursor-pointer">
          <Radio value={role} checked={value === role} onChange={() => onChange(role)} className="mt-1" />
          <div className="min-w-0">
            <span className="text-sm md:text-base">{MONITOR_ROLES[role]}</span>
            <p className="text-sm text-foreground/65">
              {role === 'Editor' ? 'Может редактировать монитор и проверки' : 'Может просматривать монитор и результаты проверок'}
            </p>
          </div>
        </label>
      ))}
    </fieldset>
  );
}
