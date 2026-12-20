import { cn } from '@/utils/cn';
import Link from 'next/link';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  children: ReactNode;
  variant: 'primary' | 'secondary' | 'tertiary' | 'quaternary';
  className?: string;
  href?: string;
}

export function Button({ children, isLoading, variant = 'primary', className, href, ...props }: Props) {
  const styles = cn('py-2 px-5 h-11 font-medium rounded-2xl transition-colors', className,
    variant === 'primary' && ['bg-gpurple text-white', 'hover:bg-[#8380F5]'],
    variant === 'secondary' && ['bg-background text-gpurple'],
    variant === 'tertiary' && ['bg-background text-gpurple border border-gpurple', 'hover:bg-gpurple/10'],
    variant === 'quaternary' && ['bg-[#fff] text-gpurple border border-2 border-gpurple hover:bg-[#fff]/70'],
  );
  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={styles}>
      {isLoading ? 'Loading...' : children}
    </button>
  );
}
