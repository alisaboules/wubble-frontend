export interface TUser {
  id?: string;
  username?: string;
  email: string;
  emailConfirmed: boolean;
  displayName?: string | null;
}