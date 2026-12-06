'use client';

import { errorCatch } from '@/api/api.helper';
import { checkService } from '@/services/check.services';
import { monitorService } from '@/services/monitor.services';
import { Check, CheckResult, Period } from '@/types/check';

import type { Incident } from '@/types/incident.types';
import { Monitor } from '@/types/monitors.types';
import { useEffect, useState } from 'react';

type CheckDetails = {
  monitor: Monitor;
  check: Check;
  last?: CheckResult;
  results: CheckResult[];
  truncated: boolean;
  incidents: Incident[];
  from: number;
  to: number;
};

export function useCheckDetails(monitorId: string, checkId: string, period: Period) {
  const [data, setData] = useState<CheckDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timer: ReturnType<typeof setTimeout>;

    async function load() {
      const to = 'hours' in period ? new Date() : new Date(period.to);
      const from = 'hours' in period ? new Date(to.getTime() - period.hours * 3_600_000) : new Date(period.from);
      try {
        const [monitor, check, last, history, incidents] = await Promise.all([
          monitorService.getById(monitorId, signal),
          checkService.getById(monitorId, checkId, signal),
          checkService.getLastResult(monitorId, checkId, signal),
          checkService.getResults(monitorId, checkId, from.toISOString(), to.toISOString(), signal),
          checkService.getOpenIncidents(monitorId, checkId, signal),
        ]);
        setData({
          monitor, check, last, incidents,
          results: history.items, truncated: history.truncated,
          from: from.getTime(), to: to.getTime(),
        });
        setError(null);
      } catch (e) {
        if (signal.aborted) return;
        setError(errorCatch(e));
      }
      if (!signal.aborted) timer = setTimeout(load, 30_000);
    }

    load();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [monitorId, checkId, period, version]);

  return { data, error, reload: () => setVersion((v) => v + 1) };
}