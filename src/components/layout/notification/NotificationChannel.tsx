import { Checkbox } from '@/components/ui/button/Checkbox';
import { cn } from '@/utils/cn';
import type { LucideIcon } from 'lucide-react';

interface NotificationChannelProps {
  title: string;
  description: string;
  icon: LucideIcon;
  checked: boolean;
  available: boolean;
  availableText: string;
  unavailableText: string;
  onChange: (checked: boolean) => void;
}

export function NotificationChannel({
  title,
  description,
  icon: Icon,
  checked,
  available,
  availableText,
  unavailableText,
  onChange,
}: NotificationChannelProps) {
  return (
    <div>
      <label className="flex cursor-pointer items-center gap-2">
        <Checkbox
          checked={checked}
          disabled={!available && !checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <Icon className="size-4" />
        <span className="text-sm">{title}</span>
      </label>

      <p className="mt-1 text-sm text-border">
        {description}
      </p>

      <p className={cn('mt-1 text-sm', available ? 'text-success' : 'text-error')} >
        {available ? availableText : unavailableText}
      </p>
    </div>
  );
}