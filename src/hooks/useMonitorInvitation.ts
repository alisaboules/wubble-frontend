'use client';

import { errorCatch } from '@/api/api.helper';
import { notify } from '@/components/ui/toast/notify';
import { USER_PAGE } from '@/config/user-page.config';
import { monitorMembersService } from '@/services/monitorMembers.services';
import { InvitationPreview } from '@/types/monitorMembers.types';
import { getInvitationToken, isValidMonitorInvitation } from '@/utils/invitation';

import { isAxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type InvitationState =
  | { status: 'loading' }
  | { status: 'login'; token: string }
  | { status: 'ready'; token: string; preview: InvitationPreview }
  | { status: 'error'; message: string };

function getInvitationError(e: unknown) {
  if (isAxiosError(e)) {
    if (e.response?.data?.code === 'invitation_used') return 'Приглашение уже использовано.';
    if (e.response?.data?.code === 'invitation_expired') return 'Срок действия приглашения истёк.';
    if (e.response?.status === 404) return 'Приглашение недоступно или было отозвано.';
  }
  return errorCatch(e);
}

export function useMonitorInvitation(monitorId: string) {
  const router = useRouter();
  const [state, setState] = useState<InvitationState>({ status: 'loading' });
  const [isAccepting, setIsAccepting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const load = async () => {
      const token = getInvitationToken(window.location.hash);
      if (!isValidMonitorInvitation(monitorId, token)) {
        setState({ status: 'error', message: 'Ссылка-приглашение неполная или некорректная.' });
        return;
      }

      try {
        const preview = await monitorMembersService.previewInvitation(monitorId, token, signal);
        if (!signal.aborted) setState({ status: 'ready', token, preview });
      } catch (e) {
        if (signal.aborted) return;
        if (isAxiosError(e) && e.response?.status === 401) {
          setState({ status: 'login', token });
        } else {
          setState({ status: 'error', message: getInvitationError(e) });
        }
      }
    };
    void load();
    return () => controller.abort();
  }, [monitorId]);

  const accept = async () => {
    if (state.status !== 'ready' || state.preview.alreadyMember) return;
    setIsAccepting(true);
    setError('');
    try {
      await monitorMembersService.acceptInvitation(monitorId, state.token);
      notify.success('Вы присоединились к монитору');
      router.replace(USER_PAGE.MONITOR_DETAILS(monitorId));
    } catch (e) {
      const status = isAxiosError(e) ? e.response?.status : undefined;
      if (status === 409) {
        router.replace(USER_PAGE.MONITOR_DETAILS(monitorId));
      } else if (status === 401) {
        setState({ status: 'login', token: state.token });
      } else if (status === 404) {
        setState({ status: 'error', message: getInvitationError(e) });
      } else {
        setError(getInvitationError(e));
      }
    } finally {
      setIsAccepting(false);
    }
  };

  return {
    state,
    isAccepting,
    error,
    accept,
  };
}
