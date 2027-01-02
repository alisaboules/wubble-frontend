'use client';

import { errorCatch } from '@/api/api.helper';
import { checkService } from '@/services/check.services';
import { monitorService } from '@/services/monitor.services';
import { Check, CheckResult } from '@/types/check';
import { Incident } from '@/types/incident.types';
import { Monitor } from '@/types/monitors.types';
import { isAxiosError } from 'axios';
import { useCallback, useEffect, useState } from 'react';

type MonitorDetails = {
  monitor: Monitor;
  checks: (Check & { lastResult?: CheckResult })[];
  incidents: Incident[];
  incidentCount: number;
};

export function useMonitorDetails(monitorId: string) {
  const [data, setData] = useState<MonitorDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refetch = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timer: ReturnType<typeof setTimeout>;

    async function load() {
      try {
        const [monitor, checks, incidents] = await Promise.all([
          monitorService.getById(monitorId, signal),
          checkService.getAll(monitorId, signal),
          monitorService.getOpenIncidents(monitorId, signal),
        ]);
        const withResults = await Promise.all(
          checks.map(async (c) =>
            c.isEnabled ? c : { ...c, lastResult: await checkService.getLastResult(monitorId, c.id, signal) },
          ),
        );
        setData({ monitor, checks: withResults, incidents: incidents.items, incidentCount: incidents.totalCount });
        setError(null);
      } catch (e) {
        if (signal.aborted) return;
        if (isAxiosError(e) &&
          (e.response?.status === 403 || e.response?.status === 404) &&
          e.config?.url === `/api/monitors/${monitorId}`) {
          setData(null);
          setError('Монитор не найден или у вас нет доступа.');
        } else {
          setError(errorCatch(e));
        }

      }
      if (!signal.aborted) timer = setTimeout(load, 30_000);
    }
    load();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [monitorId, refreshKey]);

  return { data, error, refetch };
}