import { MAX_AI_MESSAGE_LENGTH } from '@/constants/ai.constants';
import { aiService } from '@/services/ai.services';
import type { AiChatMessage } from '@/types/ai.types';
import { getAiErrorMessage } from '@/utils/getAiErrorMessage';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';

export function useAiChat(monitorId: string, checkId?: string) {
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const nextId = useRef(0);
  const activeRequest = useRef<AbortController | null>(null);
  useEffect(() => {
    return () => {
      activeRequest.current?.abort();
      activeRequest.current = null;
    };
  }, []);

  const appendMessage = (role: AiChatMessage['role'], content: string ) => {
    const message: AiChatMessage = {
      id: ++nextId.current,
      role,
      content,
    };
    setMessages((prev) => [...prev, message]);
  };

  const {mutate, isPending: isLoading, error, variables} = useMutation({
    mutationKey: ['ai-chat', monitorId, checkId],
    mutationFn: async (message: string) => {
      const controller = new AbortController();
      activeRequest.current = controller;
      try {
        return await aiService.ask(
          monitorId,
          {
            message,
            timeZone:
              Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
            ...(checkId ? { checkId } : {}),
          },
          controller.signal,
        );
      } finally {
        if (activeRequest.current === controller) {
          activeRequest.current = null;
        }
      }
    },
    onSuccess: (response) => {
      appendMessage('assistant', response.answer);
    },
    retry: false,
  });

  const handleSend = (text: string): boolean => {
    const message = text.trim();
    if (
      isLoading ||
      activeRequest.current ||
      !message ||
      message.length > MAX_AI_MESSAGE_LENGTH
    ) {
      return false;
    }
    appendMessage('user', message);
    mutate(message);
    return true;
  };

  const handleRetry = () => {
    if (!isLoading && !activeRequest.current && error && variables) {
      mutate(variables);
    }
  };

  return {
    messages,
    isLoading,
    error: error ? getAiErrorMessage(error) : null,
    handleSend,
    handleRetry,
  };
}