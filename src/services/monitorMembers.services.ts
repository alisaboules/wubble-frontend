import { instance } from '@/api/axios';
import { InvitationPreview, MemberRole, MonitorInvitation, MonitorMember } from '@/types/monitorMembers.types';

export const monitorMembersService = {
  async getAll(monitorId: string, signal?: AbortSignal) {
    const { data } = await instance.get<MonitorMember[]>(`/api/monitors/${monitorId}/members`, { signal });
    return data;
  },

  async updateRole(monitorId: string, userId: string, role: MemberRole) {
    await instance.patch(`/api/monitors/${monitorId}/members/${userId}`, { role });
  },

  async remove(monitorId: string, userId: string) {
    await instance.delete(`/api/monitors/${monitorId}/members/${userId}`);
  },

  async invite(monitorId: string, role: MemberRole) {
    const { data } = await instance.post<MonitorInvitation>(`/api/monitors/${monitorId}/invitations`, { role });
    return data;
  },

  async revokeInvitation(monitorId: string, invitationId: string) {
    await instance.delete(`/api/monitors/${monitorId}/invitations/${invitationId}`);
  },

  async previewInvitation(monitorId: string, token: string, signal?: AbortSignal) {
    const { data } = await instance.post<InvitationPreview>(`/api/monitors/${monitorId}/invitations/preview`, { token }, { signal });
    return data;
  },

  async acceptInvitation(monitorId: string, token: string) {
    await instance.post(`/api/monitors/${monitorId}/invitations/accept`, { token });
  },
};
