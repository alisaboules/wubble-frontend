import axios from 'axios';
import { instance } from '@/api/axios';
import type { TUser } from '@/types/user.types';

class UserService {
  private _ME = '/api/auth/me';

  updateName(displayName: string) {
    return instance.patch<TUser>(this._ME, { displayName });
  }

  requestEmailChange(email: string) {
    return instance.post<void>(`${this._ME}/email`, { email });
  }

  confirmEmailChange(email: string, token: string) {
    return instance.post<void>(`${this._ME}/email/confirm`, { email, token });
  }

  uploadAvatar(file: File) {
    const form = new FormData();
    form.append('file', file);
    return instance.put<void>(`${this._ME}/avatar`, form);
  }

  async getAvatar(): Promise<Blob | null> {
    try {
      const { data } = await instance.get<Blob>(`${this._ME}/avatar`, { responseType: 'blob' });
      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) return null;
      throw error;
    }
  }
}

export const userService = new UserService();