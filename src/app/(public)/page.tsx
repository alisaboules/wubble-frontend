'use client';

import { Logo } from '@/components/layout/content/Logo';
import { Heading } from '@/components/ui/Heading';
import { ArrowRight } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Fragment, useEffect, useState } from 'react';
import PreviewLight from '@/assets/previewLight.svg';
import PreviewDark from '@/assets/previewDark.svg';
import { Button } from '@/components/ui/button/Button';
import { PUBLIC_PAGE } from '@/config/public-page.config';

const STEPS = [
  { title: 'Создайте монитор', text: 'Добавьте URL и настройте проверки' },
  { title: 'Добавьте HTTP-проверку', text: 'Укажите параметры и интервал' },
  { title: 'Просматривайте результаты', text: 'Следите за статусом и получайте уведомления' },
];

export default function MainPage() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <div className="px-4 pb-10 sm:px-6">
      <div className="mx-auto mt-5 w-full max-w-7xl">
        <div className="flex min-w-0 flex-col items-center gap-8 md:flex-row md:items-center md:gap-10 xl:gap-22">
          <div className="flex w-full flex-col items-center text-center md:w-1/2 md:items-start md:text-left xl:w-2/5">
            <Logo />
            <Heading isPageHeading className="mt-15 md:mt-10">
              Следите за доступностью своих сайтов и API
            </Heading>
            <p className="leading-relaxed text-foreground md:line-clamp-3 xl:text-xl">
              Добавьте адрес ресурса и настройте проверки по расписанию. Wubble сохранит результаты
              и поможет заметить проблемы в работе сервиса
            </p>
            <div className="mt-6 flex w-full items-center justify-center gap-3 md:mt-10 md:justify-start md:gap-5">
              <Button
                variant="primary"
                href={`${PUBLIC_PAGE.AUTH}?mode=register`}
                className="max-w-52 flex-1 text-center md:w-50 md:flex-none">
                Создать аккаунт
              </Button>
              <Button
                variant="quaternary"
                href={`${PUBLIC_PAGE.AUTH}?mode=login`}
                className="max-w-36 flex-1 text-center md:w-35 md:flex-none">
                Войти
              </Button>
            </div>
          </div>
          <div className="hidden min-w-0 md:flex md:w-1/2 xl:w-3/5 [&>svg]:h-auto [&>svg]:w-full">
            {mounted && (isDark ? <PreviewDark /> : <PreviewLight />)}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-15 md:mt-0 w-full max-w-7xl rounded-3xl bg-background px-5 py-7.5 text-foreground shadow-[0_0_50px_0_#00000040] md:px-11">
        <Heading isH1 className="mb-4 text-center md:text-start text-foreground md:mb-0">
          Как это работает?
        </Heading>

        <ol className="flex flex-col items-center gap-5 text-center md:flex-row md:items-center md:justify-between md:gap-8 md:text-left">
          {STEPS.map((step, i) => (
            <Fragment key={step.title}>
              <li className="w-full md:w-auto md:max-w-64">
                <Heading className="mb-0 text-center md:text-left">{step.title}</Heading>
                <p className="mx-auto mt-2 max-w-50 text-balance text-center text-sm md:mx-0 md:text-left md:text-base">
                  {step.text}
                </p>
              </li>
              {i < STEPS.length - 1 && (
                <li aria-hidden className="shrink-0">
                  <ArrowRight
                    size={28}
                    strokeWidth={1.25}
                    className="rotate-90 text-gpurple md:rotate-0"
                  />
                </li>
              )}
            </Fragment>
          ))}
        </ol>
      </div>
    </div>
  );
}
