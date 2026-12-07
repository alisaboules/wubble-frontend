// import type { Icon } from '@/types/sidebar.types';
import { cn } from '@/utils/cn';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  // IconMe?: Icon;
  isH1?: boolean;
  isPageHeading?: boolean;
  className?: string;
}

export function Heading({ children, isH1 = false, isPageHeading = false, className }: Props) {
  const text = cn('w-full'); 
  return (
    <div className={cn('mb-6 flex items-center gap-2', className)}>
      {isH1 ? (
        <h1 className={cn(text, 'text-2xl font-semibold')}>{children}</h1>
      ) : isPageHeading ? (
        <h1 className={cn(text, 'text-4xl font-bold')}>{children}</h1>
      ) : (
        <h2 className={cn(text, 'text-xl font-semibold')}>{children}</h2>
      )}
    </div>
  );
}
