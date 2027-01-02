import { USER_PAGE } from '@/config/user-page.config';

const MONITOR_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const INVITATION_TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/;

export function isValidMonitorInvitation(monitorId: string, token: string) {
  return MONITOR_ID_PATTERN.test(monitorId) && INVITATION_TOKEN_PATTERN.test(token);
}

export function getInvitationToken(hash: string) {
  return new URLSearchParams(hash.replace(/^#/, '')).get('token') ?? '';
}

export function getInvitationAuthHash(monitorId: string, token: string) {
  if (!isValidMonitorInvitation(monitorId, token)) return '';
  return `#${new URLSearchParams({ invite: monitorId, token }).toString()}`;
}

export function getInvitationReturnPath(hash: string) {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const monitorId = params.get('invite') ?? '';
  const token = params.get('token') ?? '';
  if (!isValidMonitorInvitation(monitorId, token)) return null;

  return `${USER_PAGE.INVITE(monitorId)}#token=${token}`;
}

export function preserveInvitationHash(path: string, hash: string) {
  return getInvitationReturnPath(hash) ? `${path}${hash}` : path;
}
