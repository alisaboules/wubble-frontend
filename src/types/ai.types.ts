export interface AiChatRequest {
  message: string;
  timeZone: string;
  checkId?: string;
}

export interface AiChatResponse {
  answer: string;
}

export interface AiChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

export type AskAi = (
  monitorId: string,
  request: AiChatRequest,
  signal: AbortSignal,
) => Promise<AiChatResponse>;
