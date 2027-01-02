'use client';

import { Button } from '@/components/ui/button/Button';
import { Heading } from '@/components/ui/Heading';
import { USER_PAGE } from '@/config/user-page.config';
import { MONITOR_ROLES } from '@/constants/monitorMembers.constants';
import { useMonitorInvitation } from '@/hooks/useMonitorInvitation';
import { formatDateTime } from '@/utils/formatDateTime';
import { getInvitationAuthHash } from '@/utils/invitation';


export function Invite({ monitorId }: { monitorId: string }) {
  const { state, isAccepting, error, accept } = useMonitorInvitation(monitorId);

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-8">
      <div className="flex w-full max-w-115 flex-col rounded-3xl bg-background px-6 py-7 md:px-10 shadow-[0_0_50px_0_#00000040]">
        <Heading className="mb-5 text-foreground">Приглашение в монитор</Heading>
        {state.status === 'loading' && (
          <p role="status" className="text-sm text-border">Проверяем приглашение...</p>
        )}
        {state.status === 'login' && (
          <>
            <p className="text-sm">Войдите или зарегистрируйтесь, чтобы принять приглашение.</p>
            <Button href={`${USER_PAGE.LOGIN}${getInvitationAuthHash(monitorId, state.token)}`}
              variant="primary" className="mt-6 text-center">
              Войти
            </Button>
            <Button href={`${USER_PAGE.REGISTER}${getInvitationAuthHash(monitorId, state.token)}`}
              variant="tertiary" className="mt-3 text-center">
              Зарегистрироваться
            </Button>
          </>
        )}
        {state.status === 'error' && (
          <>
            <p role="alert" className="text-sm text-border">{state.message}</p>
            <Button href={USER_PAGE.DASHBOARD} variant="primary" className="mt-6 text-center">
              К мониторам
            </Button>
          </>
        )}
        {state.status === 'ready' && (
          <>
            <p className="mb-2 wrap-break-word font-medium">{state.preview.monitorName}</p>
            <p className="text-sm">Роль: {MONITOR_ROLES[state.preview.role]}</p>
            {state.preview.alreadyMember ? (
              <>
                <p className="mt-3 text-sm text-border">Вы уже являетесь участником этого монитора.</p>
                <Button href={USER_PAGE.MONITOR_DETAILS(monitorId)} variant="primary" className="mt-6 text-center">
                  Открыть монитор
                </Button>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm text-border">Действует до {formatDateTime(state.preview.expiresAt)}</p>
                {error && <p role="alert" className="mt-3 text-sm text-error">{error}</p>}
                <Button type="button" variant="primary" onClick={accept} disabled={isAccepting} className="mt-6">
                  {isAccepting ? 'Присоединяемся…' : 'Принять приглашение'}
                </Button>
                <Button href={USER_PAGE.DASHBOARD} variant="tertiary" className="mt-3 text-center">
                  Отмена
                </Button>
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}
