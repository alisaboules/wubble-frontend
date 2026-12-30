export type MonitorStatus = 'Up' | 'Down' | 'Error' | 'Unknown' | 'Paused';
export type MonitorRole = 'Owner' | 'Editor' | 'Viewer';

export type Monitor = {
  id: string;
  name: string;
  description: string | null;
  emailNotificationsEnabled: boolean;
  createdAt: string;
  status: MonitorStatus;
  totalChecks: number;
  up: number;
  down: number;
  error: number;
  unknown: number;
  paused: number;
  role: MonitorRole;
};

export type MonitorFormData = {
  name: string;
  description: string;
};

export type CreateMonitorRequest = {
  name: string;
  description: string | null;
  emailNotificationsEnabled?: boolean;
};

