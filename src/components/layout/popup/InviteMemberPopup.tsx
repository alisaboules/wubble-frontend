'use client';

import { errorCatch } from '@/api/api.helper';
import { Button } from '@/components/ui/button/Button';
import { Radio } from '@/components/ui/button/Radio';
import { Popup } from '@/components/ui/popup/Popup';
import { MEMBER_ROLES, MONITOR_ROLES } from '@/constants/monitorMembers.constants';
import { monitorMembersService } from '@/services/monitorMembers.services';
import { MemberRole, MonitorInvitation } from '@/types/monitorMembers.types';
import { formatDateTime } from '@/utils/formatDateTime';
import { Check, Info, Link } from 'lucide-react';
import { useId, useState } from 'react';

interface InviteMemberPopupProps {
  monitorId: string;
  monitorName: string;
  onClose: () => void;
}

const ROLE_DESCRIPTIONS: Record<MemberRole, string> = {
  Editor: 'Просмотр данных и управление проверками',
  Viewer: 'Просмотр данных без возможности управления',
};

export function InviteMemberPopup({ monitorId, monitorName, onClose }: InviteMemberPopupProps) {
  const [role, setRole] = useState<MemberRole | null>(null);
  const [invitation, setInvitation] = useState<MonitorInvitation | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isRevoking, setIsRevoking] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState('');
  const radioName = useId();

  const isLoading = isCreating || isRevoking;

  const handleInvite = async () => {
    if (!role) return;

    setIsCreating(true);
    setIsCopied(false);
    setError('');

    try {
      setInvitation(await monitorMembersService.invite(monitorId, role));
    } catch (e) {
      setError(errorCatch(e));
    } finally {
      setIsCreating(false);
    }
  };

  const handleCopy = async () => {
    if (!invitation) return;

    try {
      await navigator.clipboard.writeText(invitation.url);
      setIsCopied(true);
      setError('');
    } catch {
      setError('Выделите ссылку и скопируйте её вручную.');
    }
  };

  const handleRevoke = async () => {
    if (!invitation) return;
    setIsRevoking(true);
    setError('');
    try {
      await monitorMembersService.revokeInvitation(monitorId, invitation.id);
      setInvitation(null);
    } catch (e) {
      setError(errorCatch(e));
    } finally {
      setIsRevoking(false);
    }
  };

  return (
    <Popup
      title={`${invitation ? 'Приглашение создано' : 'Пригласить участника'} · ${monitorName}`}
      onClose={() => !isLoading && onClose()}
      className={invitation ? 'max-w-90 md:max-w-120' : 'max-w-90 md:max-w-170'}>
      {invitation ? (
        <>
          <div className="flex flex-col justify-center items-center gap-5">
            <div className="flex flex-col items-center justify-center gap-2 rounded-3xl bg-background px-5 py-5 text-center shadow-[0_0_15px_0_#00000030] md:max-w-70">
              <span className="font-medium">{MONITOR_ROLES[invitation.role]}</span>
              <p className="max-w-55 text-sm leading-tight">{ROLE_DESCRIPTIONS[invitation.role]}</p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-background px-4 py-3 shadow-[0_0_15px_0_#00000030] md:max-w-70 hover:shadow-[0_0_15px_0_#00000050]">
              <input
                readOnly
                value={invitation.url}
                onFocus={(event) => event.currentTarget.select()}
                className="min-w-0 w-full bg-transparent text-sm outline-none"
              />
              <button
                type="button"
                onClick={handleCopy}
                disabled={isLoading}
                title={isCopied ? 'Ссылка скопирована' : 'Скопировать ссылку'}
                className="shrink-0 text-gpurple transition-colors">
                {isCopied ? (
                  <Check className="size-5 text-success" />
                ) : (
                  <Link className="size-5" />
                )}
              </button>
            </div>

            <p className="text-sm">Действует до: {formatDateTime(invitation.expiresAt)}</p>

            <div className="flex items-center gap-3">
              <Info className="size-9 shrink-0 text-gblue" strokeWidth={1.5} />
              <p className="text-sm leading-tight">
                Передайте ссылку тому, кого хотите пригласить. Присоединиться сможет один
                пользователь, получивший ссылку.
              </p>
            </div>

            {error && (
              <p role="alert" className="text-sm text-error">
                {error}
              </p>
            )}
          </div>
          <div className="flex items-center justify-between gap-3 mt-5">
            <button type="button"
              onClick={handleRevoke}
              className="rounded-[14px] border-2 border-delete px-6 py-2.5 text-delete bg-transparent hover:bg-delete/10 transition-colors md:mr-auto">
              {isRevoking ? 'Отзываем…' : 'Отозвать ссылку'}
            </button>
            <Button type="button" variant="primary" onClick={onClose} disabled={isLoading}>
              Готово
            </Button>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-5">
          <fieldset disabled={isLoading} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {MEMBER_ROLES.map((memberRole) => (
              <label
                key={memberRole}
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl bg-background px-5 py-5 text-center shadow-[0_0_15px_0_#00000030] transition-shadow hover:shadow-[0_0_20px_0_#00000040]">
                <div className="flex items-center gap-2">
                  <Radio
                    name={radioName}
                    value={memberRole}
                    checked={role === memberRole}
                    onChange={() => setRole(memberRole)}
                  />
                  <span className="font-medium">{MONITOR_ROLES[memberRole]}</span>
                </div>
                <p className="max-w-55 text-sm leading-tight">{ROLE_DESCRIPTIONS[memberRole]}</p>
              </label>
            ))}
          </fieldset>
          <div className="flex items-center gap-3">
            <Info className="size-9 shrink-0 text-gblue" strokeWidth={1.5} />
            <p className="text-sm leading-tight">
              Оба участника могут настраивать собственные уведомления. Управлять участниками может
              только владелец.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-sm">Срок действия</p>
            <p className="text-sm leading-tight">
              Ссылка действует 24 часа и позволяет присоединиться одному пользователю.
            </p>
          </div>

          {error && (
            <p role="alert" className="text-sm text-error">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="tertiary"
              onClick={onClose}
              disabled={isLoading}
              className="px-3 md:px-5">
              Отмена
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={handleInvite}
              disabled={isLoading || !role}
              className="px-3 md:px-5 disabled:opacity-50">
              {isCreating ? 'Создаём…' : 'Создать ссылку'}
            </Button>
          </div>
        </div>
      )}
    </Popup>
  );
}
