export interface NotificationSettings {
  emailEnabled: boolean;
  telegramEnabled: boolean;
  onFailure: boolean;
  onRecovery: boolean;
  checkIds: string[] | null;
}

export type NotificationChannel = 'email' | 'telegram';