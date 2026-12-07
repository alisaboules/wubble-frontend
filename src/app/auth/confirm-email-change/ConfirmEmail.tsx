'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Heading } from '@/components/ui/Heading';
import { errorCatch } from '@/api/api.helper';
import { userService } from '@/services/user.services';

type Status = 'loading' | 'success' | 'error';

export function ConfirmEmailChange() {
  const params = useSearchParams();
  const email = params.get('email');
  const token = params.get('token');
  const [status, setStatus] = useState<Status>(email && token ? 'loading' : 'error');
  const [message, setMessage] = useState(email && token ? '' : 'Ссылка неполная или повреждена.');
  const started = useRef(false);
  useEffect(() => {
    if (!email || !token || started.current) return;
    started.current = true;
    userService
      .confirmEmailChange(email, token)
      .then(() => setStatus('success'))
      .catch((e) => {
        setStatus('error');
        setMessage(errorCatch(e));
      });
  }, [email, token]);

  return (
    <div className="md:mx-auto w-full rounded-3xl bg-background px-12.5 py-7.5 shadow-[0_0_50px_0_#00000040]">
      <Heading className="mb-5 text-foreground">Смена почты</Heading>
      {status === 'loading' && <p className="text-foreground">Подтверждаем…</p>}
      {status === 'success' && <p className="text-foreground">Почта изменена на {email}.</p>}
      {status === 'error' && <p className="text-red-500">{message}</p>}
      <Link href="/profile" className="mt-6 inline-block text-foreground underline">
        В профиль
      </Link>
    </div>
  );
}