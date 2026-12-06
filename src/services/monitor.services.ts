import { instance } from '@/api/axios';
import { Page } from '@/types/event.types';
import { Incident } from '@/types/incident.types';

import { CreateMonitorRequest, Monitor } from '@/types/monitors.types';

export const monitorService = {
  async getAll(signal?: AbortSignal) {
    const { data } = await instance.get<Page<Monitor>>('/api/monitors', {
      params: { pageSize: 100 },
      signal,
    });
    return data.items;
  },

  async create(body: CreateMonitorRequest) {
    const { data } = await instance.post<Monitor>('/api/monitors', body);
    return data;
  },

  async getById(id: string, signal?: AbortSignal) {
    const { data } = await instance.get<Monitor>(`/api/monitors/${id}`, { signal });
    return data;
  },

  async getOpenIncidents(id: string, signal?: AbortSignal) {
    const { data } = await instance.get<Page<Incident>>(`/api/monitors/${id}/incidents`, {
      params: { isOpen: true, pageSize: 100 },
      signal,
    });
    return data;
  },
};
