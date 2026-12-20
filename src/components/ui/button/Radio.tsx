import { cn } from '@/utils/cn';
import type { ComponentProps } from 'react';

type RadioProps = Omit<ComponentProps<'input'>, 'type'>;

export function Radio({ className, ...props }: RadioProps) {
  return (
    <span className={cn('relative inline-flex size-4 shrink-0 items-center justify-center', className)}>
      <input
        {...props}
        type="radio"
        className="peer size-full cursor-pointer appearance-none
          rounded-full border border-gpurple bg-transparent
          focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-gpurple disabled:cursor-not-allowed"
      />

      <span className="pointer-events-none absolute size-2
        rounded-full bg-gpurple opacity-0
        transition-opacity peer-checked:opacity-100"
      />
    </span>
  );
}