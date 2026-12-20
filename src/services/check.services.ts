import { instance } from '@/api/axios';
import { Check, CheckResult, CheckRequest } from '@/types/check';
import { Page } from '@/types/event.types';
import { Incident, IncidentResponse } from '@/types/incident.types';

export const checkService = {
  async create(monitorId: string, body: CheckRequest) {
    const { data } = await instance.post(`/api/monitors/${monitorId}/checks`, body);
    return data;
  },

  async update(monitorId: string, checkId: string, body: CheckRequest) {
    const { data } = await instance.put<Check>(`/api/monitors/${monitorId}/checks/${checkId}`, body);
    return data;
  },

  async delete(monitorId: string, checkId: string) {await instance.delete(`/api/monitors/${monitorId}/checks/${checkId}`)},

  async getAll(monitorId: string, signal?: AbortSignal) {
    const { data } = await instance.get<Page<Check>>(`/api/monitors/${monitorId}/checks`, {
      params: { pageSize: 100 },
      signal,
    });
    return data.items;
  },

  async getLastResult(monitorId: string, checkId: string, signal?: AbortSignal) {
    const { data } = await instance.get<Page<CheckResult>>(
      `/api/monitors/${monitorId}/checks/${checkId}/results`,
      { params: { pageSize: 1 }, signal },
    );
    return data.items[0];
  },

  async getById(monitorId: string, checkId: string, signal?: AbortSignal) {
    const { data } = await instance.get<Check>(`/api/monitors/${monitorId}/checks/${checkId}`, { signal });
    return data;
  },

  async getResults(monitorId: string, checkId: string, from: string, to: string, signal?: AbortSignal) {
    const items: CheckResult[] = [];
    for (let page = 1; page <= 10; page++) {
      const { data } = await instance.get<Page<CheckResult>>(
        `/api/monitors/${monitorId}/checks/${checkId}/results`,
        { params: { from, to, page, pageSize: 100 }, signal },
      );
      items.push(...data.items);
      if (data.items.length === 0 || items.length >= data.totalCount) return { items, truncated: false };
    }
    return { items, truncated: true };
  },

  async getOpenIncidents(monitorId: string, checkId: string, signal?: AbortSignal) {
    const { data } = await instance.get<Page<Incident>>(
      `/api/monitors/${monitorId}/checks/${checkId}/incidents`,
      { params: { isOpen: true }, signal },
    );
    return data.items;
  },

  async run(monitorId: string, checkId: string) {
    await instance.post(`/api/monitors/${monitorId}/checks/${checkId}/run`);
  },

  async setState(monitorId: string, checkId: string, isEnabled: boolean) {
    await instance.patch(`/api/monitors/${monitorId}/checks/${checkId}/state`, { isEnabled });
  },

  async getIncident(monitorId: string, checkId: string, incidentId: string, signal?: AbortSignal) {
    const { data } = await instance.get<IncidentResponse>(
      `/api/monitors/${monitorId}/checks/${checkId}/incidents/${incidentId}`,
      { signal },
    );
    return data;
  },
};
