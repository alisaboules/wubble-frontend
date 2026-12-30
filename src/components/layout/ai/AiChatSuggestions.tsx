import { AI_SUGGESTIONS } from '@/constants/ai.constants';
import { ArrowRight } from 'lucide-react';

interface AiChatSuggestionsProps {
  isLoading: boolean;
  onSend: (question: string) => boolean;
}

export function AiChatSuggestions({ isLoading, onSend }: AiChatSuggestionsProps) {
  return (
    <div className="flex flex-col gap-2 mb-4">
      {AI_SUGGESTIONS.map(({ label, question }) => (
        <button key={label} type="button" disabled={isLoading} onClick={() => onSend(question)}
          className="flex items-center justify-between gap-2 w-full min-h-10.5 rounded-full border border-foreground px-3 py-1.5 text-sm text-start transition-colors hover:border-gpurple hover:bg-ai-user disabled:opacity-50">
          <span>{label}</span>
          <ArrowRight className="size-5 shrink-0 text-gpurple" />
        </button>
      ))}
    </div>
  );
}