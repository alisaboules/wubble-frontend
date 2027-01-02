'use client';

import { errorCatch } from '@/api/api.helper';
import { Button } from '@/components/ui/button/Button';
import { Popup } from '@/components/ui/popup/Popup';
import { MemberRole } from '@/types/monitorMembers.types';
import { useState } from 'react';
import { MemberRoleField } from '../fields/MemberRoleField';

interface EditMemberRolePopupProps {
  memberName: string;
  role: MemberRole;
  onClose: () => void;
  onSave: (role: MemberRole) => Promise<void>;
}

export function EditMemberRolePopup({ memberName, role, onClose, onSave }: EditMemberRolePopupProps) {
  const [selectedRole, setSelectedRole] = useState(role);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    setIsSaving(true);
    setError('');
    try {
      await onSave(selectedRole);
      onClose();
    } catch (e) {
      setError(errorCatch(e));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Popup title="Изменить роль" onClose={() => !isSaving && onClose()} className="max-w-100 md:max-w-115">
      <p className="mb-4 wrap-break-word font-medium">{memberName}</p>
      <MemberRoleField value={selectedRole} onChange={setSelectedRole} disabled={isSaving} />
      {error && <p role="alert" className="mt-3 text-sm text-error">{error}</p>}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button type="button" variant="tertiary" onClick={onClose} disabled={isSaving}>
          Отмена
        </Button>
        <Button type="button" variant="primary" onClick={handleSave} disabled={isSaving || selectedRole === role}>
          {isSaving ? 'Сохраняем…' : 'Сохранить'}
        </Button>
      </div>
    </Popup>
  );
}
