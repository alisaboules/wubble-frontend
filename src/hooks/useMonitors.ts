'use client';

import { useEffect, useState } from 'react';

import { monitorService } from '@/services/monitor.services';
import { errorCatch } from '@/api/api.helper';
import { Monitor } from '@/types/monitors.types';

export function useMonitors() {
  const [monitors, setMonitors] = useState<Monitor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        setMonitors(await monitorService.getAll(controller.signal));
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(errorCatch(e));
      }
      setLoading(false);
    }
    load();
    return () => controller.abort();
  }, []);

  return { monitors, loading, error };
}
