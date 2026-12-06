export interface EventResponse {
  incidentId: string;
  monitorId: string;
  monitorName: string;
  checkId: string;
  checkName: string;
  type: 'Down' | 'Up';
  reason: string;
  occurredAt: string;
}

export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
}