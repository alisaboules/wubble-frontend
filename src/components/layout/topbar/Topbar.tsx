'use client';

import UserCircle from '@/assets/userCircle.svg';
import Link from 'next/link';
import { USER_PAGE } from '@/config/user-page.config';
import { Logo } from '../content/Logo';
import { usePathname } from 'next/navigation';
import { CheckTopBar } from './CheckTopBar';
import Monitors from '@/assets/monitors.svg';

export function TopBar() {
  const pathname = usePathname();
  const isProfilePage = pathname === USER_PAGE.PROFILE;
  const checkMatch = pathname.match(
    /^\/monitor\/([^/]+)\/checks\/([^/]+)(?:\/incidents\/([^/]+))?$/,
  );

  const monitorId = checkMatch?.[1];
  const checkId = checkMatch?.[2];
  const isIncidentPage = Boolean(checkMatch?.[3]);
  const isMonitorPage = /^\/monitor\/[^/]+$/.test(pathname);
  const showMyMonitors = isProfilePage || isMonitorPage;
  const href = showMyMonitors ? USER_PAGE.DASHBOARD : USER_PAGE.PROFILE;

  return (
    <div className="flex justify-between items-center">
      <Logo />
      {monitorId && checkId ? (
        <CheckTopBar monitorId={monitorId} checkId={checkId} isIncidentPage={isIncidentPage} />
      ) : (
        <Link href={href} className="flex gap-3 items-center bg-background px-6 py-4 rounded-3xl">
          {!showMyMonitors ? <UserCircle className="text-foreground cursor-pointer" /> : <Monitors />}
          <span className="text-foreground text-xl font-medium">
            {showMyMonitors ? 'Мои мониторы' : 'Мой профиль'}
          </span>
        </Link>
      )}
    </div>
  );
}
