import { useCheckDetails } from "@/hooks/useCheckDetails";

export type CheckFormData = {
  name: string;
  url: string;
  intervalSeconds: number;
  timeoutSeconds: number;
  expectedStatusCode: number;
  failureThreshold: number;
  recoveryThreshold: number;
};

export type CheckRequest = CheckFormData & {
  method: 'GET' | 'HEAD';
  bodyContains: string | null;
  isEnabled: boolean;
};

export type Check = CheckRequest & {
  id: string;
  monitorId: string;
  status: 'Up' | 'Down' | 'Error' | 'Unknown' | 'Paused';
  createdAt: string;
  lastCheckedAt: string | null;
  nextRunAt: string | null;
  isRunning: boolean;
};

export type CheckResult = {
  id: string;
  outcome: 'Up' | 'Down' | 'Error' | 'Unknown';
  completedAt: string;
  durationMs: number;
  statusCode: number | null;
};

export type Period = { hours: number } | { from: string; to: string };

export type CheckDetailsData = NonNullable<ReturnType<typeof useCheckDetails>['data']>;