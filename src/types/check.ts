export type CheckFormData = {
  name: string;
  url: string;
  intervalSeconds: number;
  timeoutSeconds: number;
  expectedStatusCode: number;
  failureThreshold: number;
  recoveryThreshold: number;
};

export type CreateCheckRequest = CheckFormData & {
  method: 'GET' | 'HEAD';
  bodyContains: string | null;
  isEnabled: boolean;
};

export type Check = {
  id: string;
  monitorId: string;
  name: string;
  url: string;
  isEnabled: boolean;
  status: 'Up' | 'Down' | 'Error' | 'Unknown' | 'Paused';
  method: 'GET' | 'HEAD';
  lastCheckedAt: string | null;
};

export type CheckResult = {
  id: string;
  outcome: 'Up' | 'Down' | 'Error' | 'Unknown';
  completedAt: string;
  durationMs: number;
  statusCode: number | null;
};

export type Period = { hours: number } | { from: string; to: string };