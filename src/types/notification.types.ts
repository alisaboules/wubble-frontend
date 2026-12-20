export interface NotificationSettings {
  enabled: boolean;
  notifyOnFailure: boolean;
  notifyOnRecovery: boolean;
  checkScope: 'all' | 'selected';
  selectedCheckIds: string[];
}