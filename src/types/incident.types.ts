import { CheckResult } from "./check";

export interface Incident {
  id: string;
  checkId: string;
  openedAt: string;
  closedAt: string | null;
  reason: string;
  durationSeconds: number;
}

export type IncidentResponse = {
  incident: Incident;
  failureThreshold: number | null;
  results: CheckResult[];
};