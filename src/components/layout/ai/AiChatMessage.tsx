import type { AiChatMessage } from '@/types/ai.types';
import { LoaderCircle, RotateCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface AiChatMessagesProps {
  messages: AiChatMessage[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function AiChatMessages({ messages, isLoading, error, onRetry }: AiChatMessagesProps) {
  return (
    <div className="flex flex-col gap-3 text-sm">
      {messages.map((message) => (
        <div key={message.id} className={message.role === 'user' ? 'self-end max-w-[88%] rounded-2xl rounded-br-sm bg-ai-user px-3 py-2 wrap-anywhere'
            : 'self-start max-w-full min-w-0 rounded-2xl rounded-bl-sm bg-ai-assistant px-3 py-2.5 wrap-anywhere'
          }>
          <span className="sr-only">
            {message.role === 'user' ? 'Вы: ' : 'Wubble AI: '}
          </span>
          {message.role === 'user' ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className="ai-markdown">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                skipHtml
                components={{
                  a: ({ children }) => <>{children}</>,
                  img: ({ alt }) => <>{alt ?? ''}</>,
                }}>
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>
      ))}

      {isLoading && (
        <div className="flex items-center gap-2 text-xs text-border" role="status">
          <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />
          Анализирую данные...
        </div>
      )}

      {error && (
        <div className="flex flex-col gap-2 text-xs text-error">
          <p role="alert">{error}</p>
          <button type="button" onClick={onRetry} className="flex items-center gap-1 self-start underline">
            <RotateCcw className="size-3.5" />
            Повторить
          </button>
        </div>
      )}
    </div>
  );
}