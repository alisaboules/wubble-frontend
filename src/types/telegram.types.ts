export interface TelegramStatus {
  configured: boolean;
  connected: boolean;
  username: string | null;
}

export interface TelegramLink {
  url: string;
  expiresAt: string;
}