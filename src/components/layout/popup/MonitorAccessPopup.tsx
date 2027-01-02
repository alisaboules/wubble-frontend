'use client';

import { errorCatch } from '@/api/api.helper';
import { Button } from '@/components/ui/button/Button';
import { ConfirmPopup } from '@/components/ui/popup/ConfirmPopup';
import { Popup } from '@/components/ui/popup/Popup';
import { USER_PAGE } from '@/config/user-page.config';
import { MONITOR_ROLES } from '@/constants/monitorMembers.constants';
import { useMonitorMembers } from '@/hooks/useMonitorMembers';
import { MemberRole, MonitorMember } from '@/types/monitorMembers.types';
import { MonitorRole } from '@/types/monitors.types';
import { Pencil, Trash2, UserRoundPlus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { EditMemberRolePopup } from './EditMemberRolePopup';
import { InviteMemberPopup } from './InviteMemberPopup';

interface MonitorAccessPopupProps {
  monitorId: string;
  monitorName: string;
  role: MonitorRole;
  userId?: string;
  onClose: () => void;
}

type AccessAction =
  | { type: 'invite' }
  | { type: 'edit'; member: MonitorMember & { role: MemberRole } }
  | { type: 'remove'; member: MonitorMember }
  | { type: 'leave' };

export function MonitorAccessPopup({ monitorId, monitorName, role, userId, onClose }: MonitorAccessPopupProps) {
  const { members, isLoading, isUnavailable, error, refetch, updateRole, removeMember, leaveMonitor } =
    useMonitorMembers(monitorId);
  const router = useRouter();
  const [action, setAction] = useState<AccessAction | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const [confirmError, setConfirmError] = useState('');
  const self = members.find((member) => member.userId === userId);
  const isOwner = (self?.role ?? role) === 'Owner';

  const closeAction = () => {
    setAction(null);
    setConfirmError('');
  };

  const handleConfirm = async () => {
    if (!action || (action.type !== 'leave' && action.type !== 'remove')) return;
    setIsConfirming(true);
    setConfirmError('');
    try {
      if (action.type === 'remove') {
        await removeMember(action.member.userId);
        closeAction();
      } else if (userId) {
        await leaveMonitor(userId);
        onClose();
        router.replace(USER_PAGE.DASHBOARD);
      }
    } catch (e) {
      setConfirmError(errorCatch(e));
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <>
      <Popup title={`Общий доступ · ${monitorName}`} onClose={onClose} className="max-w-100 md:max-w-200">
        {isLoading ? (
          <p role="status" className="text-sm text-border">Загрузка участников...</p>
        ) : isUnavailable ? (
          <>
            <p className="text-sm text-border">Монитор не найден или у вас нет доступа.</p>
            <Button type="button" variant="primary" className="self-start mt-6"
              onClick={() => router.replace(USER_PAGE.DASHBOARD)}>
              К мониторам
            </Button>
          </>
        ) : error ? (
          <>
            <p role="alert" className="text-sm text-error">{error}</p>
            <Button type="button" variant="tertiary" className="self-start mt-5" onClick={() => void refetch()}>
              Повторить
            </Button>
          </>
        ) : (
          <>
            <ul className="min-h-0 overflow-y-auto custom-scrollbar divide-y divide-border/40 pr-1">
              {members.map((member) => {
                const isSelf = member.userId === userId || (isOwner && member.role === 'Owner');
                const memberRole = member.role;
                const canManage = isOwner && memberRole !== 'Owner' && !isSelf;
                return (
                  <li key={member.userId} className="grid grid-cols-[minmax(0,1fr)_auto_6.75rem] md:grid-cols-[minmax(0,1fr)_auto_8rem] items-center gap-2 min-h-8 py-1 text-sm">
                    <span className="min-w-0 wrap-break-word text-foreground font-medium">{member.displayName}</span>
                    <div className="flex items-center justify-end gap-1 min-w-10">
                      {isSelf ? (
                        <span className="text-border">Вы</span>
                      ) : canManage ? (
                        <>
                          <button type="button" onClick={() => setAction({ type: 'remove', member })}
                            className="flex size-7 items-center justify-center rounded-md transition-colors hover:text-delete">
                            <Trash2 className="size-4" strokeWidth={1.5} />
                          </button>
                          <button type="button" onClick={() => setAction({ type: 'edit', member: { ...member, role: memberRole } })}
                            className="flex size-7 items-center justify-center rounded-md transition-colors hover:text-gpurple">
                            <Pencil className="size-4" strokeWidth={1.5} />
                          </button>
                        </>
                      ) : null}
                    </div>
                    <span className="text-end text-gpurple">{MONITOR_ROLES[member.role]}</span>
                  </li>
                );
              })}
            </ul>
            {isOwner && members.length === 1 && (
              <p className="mt-2 text-sm text-border">
                Других участников пока нет. Пригласите коллег для совместной работы.
              </p>
            )}
            {isOwner ? (
              <Button type="button" variant="primary" onClick={() => setAction({ type: 'invite' })}
                className="mt-6 shrink-0 self-start flex items-center justify-center gap-2 text-sm">
                <UserRoundPlus className="size-5" strokeWidth={1.5} />
                Пригласить участника
              </Button>
            ) : (
              <button type="button" onClick={() => setAction({ type: 'leave' })} disabled={!self}
                className="rounded-[14px] mt-6 shrink-0 border-2 border-delete px-6 py-2.5 text-delete bg-transparent hover:bg-delete/10 transition-colors md:mr-auto">
                Покинуть монитор
              </button>
            )}
          </>
        )}
      </Popup>

      {action?.type === 'invite' && (
        <InviteMemberPopup monitorId={monitorId} monitorName={monitorName} onClose={() => {
          closeAction();
          void refetch();
        }} />
      )}
      {action?.type === 'edit' && (
        <EditMemberRolePopup memberName={action.member.displayName} role={action.member.role}
          onClose={closeAction} onSave={(newRole) => updateRole(action.member.userId, newRole)} />
      )}
      {(action?.type === 'remove' || action?.type === 'leave') && (
        <ConfirmPopup
          message={action.type === 'remove' ? 'Вы уверены, что хотите исключить этого участника?' : 'Вы уверены, что хотите покинуть этот монитор?'}
          confirmText={action.type === 'remove' ? 'Исключить' : 'Покинуть'}
          loadingText={action.type === 'remove' ? 'Исключаем…' : 'Выходим…'}
          error={confirmError}
          onClose={closeAction}
          onConfirm={handleConfirm}
          isLoading={isConfirming}
        />
      )}
    </>
  );
}
