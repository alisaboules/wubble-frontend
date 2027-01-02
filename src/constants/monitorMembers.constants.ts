import { MonitorRole } from '@/types/monitors.types';
import { MemberRole } from '@/types/monitorMembers.types';

export const MONITOR_ROLES: Record<MonitorRole, string> = {
  Owner: 'Владелец',
  Editor: 'Редактор',
  Viewer: 'Наблюдатель',
};

export const MEMBER_ROLES: MemberRole[] = ['Editor', 'Viewer'];
