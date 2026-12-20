'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import Moon from '@/assets/moon.svg';
import Sun from '@/assets/sun.svg';
import { SkeletonLoader } from '../SkeletonLoader';
import { cn } from '@/utils/cn';

export function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return <SkeletonLoader className="h-7 w-14" />;
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Тёмная тема"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn('relative flex h-7.5 w-14.5 items-center justify-between hover:border-[#8096C4] rounded-full bg-background px-1.5 border border-transparent transition-colors shadow-[0_0_5px_0_#00000030]', isDark && 'shadow-[0_0_5px_0_#8096C4]')}>
      <Sun className="text-border block shrink-0" />
      <Moon className="text-border" />

      <span
        className={`absolute left-1 top-1 size-5 rounded-full
          bg-switcher transition-transform duration-300
          ${isDark ? 'translate-x-7' : 'translate-x-0'}`}
      />
    </button>
  );
}