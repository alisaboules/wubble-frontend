'use client';

import { errorCatch } from '@/api/api.helper';
import { notify } from '@/components/ui/toast/notify';
import { monitorMembersService } from '@/services/monitorMembers.services';
import { MemberRole, MonitorMember } from '@/types/monitorMembers.types';

import { isAxiosError } from 'axios';
import { useCallback, useEffect, useState } from 'react';

export function useMonitorMembers(monitorId: string) {
  const [members, setMembers] = useState<MonitorMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const [error, setError] = useState('');

  const refetch = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true);
    setError('');
    setIsUnavailable(false);
    try {
      const data = await monitorMembersService.getAll(monitorId, signal);
      if (!signal?.aborted) setMembers(data);
    } catch (e) {
      if (signal?.aborted) return;
      setMembers([]);
      const status = isAxiosError(e) ? e.response?.status : undefined;
      if (status === 403 || status === 404) {
        setIsUnavailable(true);
      } else {
        setError(errorCatch(e));
      }
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  }, [monitorId]);

  useEffect(() => {
    const controller = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refetch(controller.signal);
    return () => controller.abort();
  }, [refetch]);

  const updateRole = async (userId: string, role: MemberRole) => {
    await monitorMembersService.updateRole(monitorId, userId, role);
    notify.success('Роль участника изменена');
    await refetch();
  };

  const removeMember = async (userId: string) => {
    await monitorMembersService.remove(monitorId, userId);
    notify.success('Участник исключён');
    await refetch();
  };

  const leaveMonitor = async (userId: string) => {
    await monitorMembersService.remove(monitorId, userId);
    notify.success('Вы покинули монитор');
  };

  return {
    members,
    isLoading,
    isUnavailable,
    error,
    refetch,
    updateRole,
    removeMember,
    leaveMonitor,
  };
}
