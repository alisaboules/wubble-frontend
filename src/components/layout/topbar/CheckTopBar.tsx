'use client';

import { useMonitorDetails } from '@/hooks/useMonitorsDetails';
import { checkService } from '@/services/check.services';
import Link from 'next/link';
import Ellipse from '@/assets/ellipse.svg';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { useEffect, useState } from 'react';
import { Check } from '@/types/check';
import { USER_PAGE } from '@/config/user-page.config';
import UserCircle from '@/assets/userCircle.svg';

type Props = {
  monitorId: string;
  checkId: string;
  isIncidentPage: boolean;
};

export function CheckTopBar({ monitorId, checkId, isIncidentPage }: Props) {
  const { data } = useMonitorDetails(monitorId);
  const [check, setCheck] = useState<Check | null>(null);

  useEffect(() => {
    if (!isIncidentPage) return;
    const controller = new AbortController();

    checkService
      .getById(monitorId, checkId, controller.signal)
      .then(setCheck)
      .catch(() => {});
    return () => controller.abort();
  }, [monitorId, checkId, isIncidentPage]);

  const title = isIncidentPage ? check?.name : data?.monitor.name;
  const href = isIncidentPage ? USER_PAGE.CHECK_DETAILS(monitorId, checkId) : USER_PAGE.MONITOR_DETAILS(monitorId)
  return (
    <div className='flex gap-3 items-center'>
    <Link href={href} className="flex gap-3 items-center bg-background px-6 py-4 rounded-3xl">
      <Ellipse className="w-12 h-12 text-foreground" />
      <span className="text-foreground text-xl font-medium">
        {title ?? <SkeletonLoader className="h-10 w-15 mb-0" />}
      </span>
    </Link>
    <Link href={USER_PAGE.PROFILE} className='bg-background rounded-3xl px-4 py-4 h-20'>
      <UserCircle className="text-foreground cursor-pointer" />
    </Link>
    </div>
  );
}