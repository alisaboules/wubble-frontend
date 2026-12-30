import { instance } from '@/api/axios';
import { AI_REQUEST_TIMEOUT_MS } from '@/constants/ai.constants';
import type { AiChatResponse, AskAi } from '@/types/ai.types';

class AiService {
  private _MONITORS = '/api/monitors';
  ask: AskAi = async (monitorId, request, signal) => {
    const { data } = await instance.post<AiChatResponse>(
      `${this._MONITORS}/${encodeURIComponent(monitorId)}/ai/chat`,
      request,
      {
        signal,
        timeout: AI_REQUEST_TIMEOUT_MS,
      },
    );
    if (typeof data?.answer !== 'string' || !data.answer.trim()) {
      throw new Error('Empty AI response');
    }
    return data;
  };
}

export const aiService = new AiService();