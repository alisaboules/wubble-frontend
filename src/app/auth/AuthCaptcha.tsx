'use client';

import { useEffect, useState } from 'react';
import type { Ref } from 'react';
import { useTheme } from 'next-themes';
import ReCAPTCHA from 'react-google-recaptcha';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';

interface AuthCaptchaProps {
  recaptchaRef: Ref<ReCAPTCHA>;
}

export function AuthCaptcha({ recaptchaRef }: AuthCaptchaProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-20 mb-4">
      {!mounted && <SkeletonLoader className="absolute inset-0 h-20" />}

      {mounted && (
        <ReCAPTCHA
          key={isDark ? 'dark' : 'light'}
          ref={recaptchaRef}
          size="normal"
          theme={isDark ? 'light' : 'light'}
          sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string}
          className={isDark ? 'recaptcha1' : 'recaptcha2'}
          hl="en"
        />
      )}
    </div>
  );
}
