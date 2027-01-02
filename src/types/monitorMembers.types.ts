import { MonitorRole } from './monitors.types';

export type MemberRole = Exclude<MonitorRole, 'Owner'>;

export interface MonitorMember {
  userId: string;
  displayName: string;
  role: MonitorRole;
}

export interface MonitorInvitation {
  id: string;
  monitorId: string;
  role: MemberRole;
  expiresAt: string;
  token: string;
  url: string;
}

export interface InvitationPreview {
  monitorName: string;
  role: MemberRole;
  expiresAt: string;
  alreadyMember: boolean;
}
