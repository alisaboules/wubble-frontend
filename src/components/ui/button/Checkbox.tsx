import { cn } from '@/utils/cn';
import { Check } from 'lucide-react';
import type { ComponentProps } from 'react';

type CheckboxProps = Omit<ComponentProps<'input'>, 'type'>;

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <span className={cn('relative inline-flex size-4 shrink-0 items-center justify-center', className)}>
      <input {...props} type="checkbox" className="peer size-full cursor-pointer appearance-none
          rounded-full border border-gpurple bg-transparent
          transition-colors checked:bg-gpurple
          focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-gpurple
          disabled:cursor-not-allowed disabled:opacity-50"
      />

      <Check aria-hidden="true" className="pointer-events-none absolute size-3 text-background opacity-0 transition-opacity peer-checked:opacity-100" strokeWidth={2.5} />
    </span>
  );
}