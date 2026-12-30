'use client';

import {
  AI_BUTTON_SIZE,
  AI_DRAG_THRESHOLD,
  AI_PANEL_GAP,
  AI_PANEL_WIDTH,
  AI_SCREEN_OFFSET,
  MAX_AI_MESSAGE_LENGTH,
} from '@/constants/ai.constants';
import { MessageCircle, Monitor, Send, X } from 'lucide-react';
import { useEffect, useRef, useState, type SubmitEventHandler } from 'react';
import { AiChatSuggestions } from './AiChatSuggestions';
import { useAiChat } from '@/hooks/useAIChat';
import { AiChatMessages } from './AiChatMessage';
import { Heading } from '@/components/ui/Heading';
import { useDraggable } from '@/hooks/useDraggable';
import { cn } from '@/utils/cn';

interface WubbleAiChatProps {
  monitorId: string;
  monitorName: string;
  checkId?: string;
}

export function WubbleAiChat({ monitorId, monitorName, checkId }: WubbleAiChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const { messages, isLoading, error, handleSend, handleRetry } = useAiChat(monitorId, checkId);
  const messagesRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isEmpty = messages.length === 0;
  const canSend = !isLoading && !!message.trim();

  useEffect(() => {
    const container = messagesRef.current;
    if (isOpen && container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [isOpen, messages, isLoading, error]);

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    if (handleSend(message)) {
      setMessage('');
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    toggleRef.current?.focus();
  };

  const {
    position,
    isDragging,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleClick,
  } = useDraggable(AI_BUTTON_SIZE, AI_SCREEN_OFFSET, AI_DRAG_THRESHOLD);

  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 0;

  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 0;

  const openDown = position !== null && position.y < viewportHeight / 2;

  const panelWidth = Math.min(AI_PANEL_WIDTH, viewportWidth - AI_SCREEN_OFFSET * 2);

  const panelLeft = position
    ? Math.max(
        AI_SCREEN_OFFSET,
        Math.min(
          position.x + AI_BUTTON_SIZE - panelWidth,
          viewportWidth - panelWidth - AI_SCREEN_OFFSET,
        ),
      ) - position.x
    : undefined;

  const availableHeight = position
    ? openDown
      ? viewportHeight - position.y - AI_BUTTON_SIZE - AI_PANEL_GAP - AI_SCREEN_OFFSET
      : position.y - AI_PANEL_GAP - AI_SCREEN_OFFSET
    : undefined;

  return (
    <div
      className="fixed z-40 right-4 bottom-6 md:right-6 size-12.5 text-foreground"
      style={
        position
          ? {
              left: position.x,
              top: position.y,
              right: 'auto',
              bottom: 'auto',
            }
          : undefined
      }>
      {isOpen && (
        <section
          style={
            position
              ? {
                  left: panelLeft,
                  maxHeight: availableHeight,
                }
              : undefined
          }
          className={`absolute flex flex-col w-80 max-w-[calc(100vw-2rem)] h-108 max-h-[calc(100dvh-7rem)] rounded-3xl bg-background p-5 md:p-6 overflow-hidden shadow-[0_0_30px_0_#00000040] ${
            openDown ? 'top-full mt-3' : 'bottom-full mb-3'
          } ${position ? '' : 'right-0'}`}>
          <header className="flex justify-between items-start gap-2 pb-3 border-b border-border">
            <div className="min-w-0">
              <Heading className="mb-1">Wubble AI</Heading>
              <div className="flex items-center gap-1.5 text-sm text-border">
                <Monitor className="size-4 shrink-0" />
                <span className="truncate" title={monitorName}>
                  {monitorName}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="shrink-0 text-border hover:text-foreground transition-colors">
              <X className="size-5" />
            </button>
          </header>
          <div
            ref={messagesRef}
            role="log"
            className="custom-scrollbar flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain py-4">
            {isEmpty ? (
              <div>
                <p className="font-medium mb-1">Разберёмся в работе сайта</p>
                <p className="text-sm text-border">
                  Я уже вижу выбранный монитор. Что хотите узнать?
                </p>
              </div>
            ) : (
              <AiChatMessages
                messages={messages}
                isLoading={isLoading}
                error={error}
                onRetry={handleRetry}
              />
            )}
          </div>
          {isEmpty && <AiChatSuggestions isLoading={isLoading} onSend={handleSend} />}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 rounded-full border border-border pl-3 pr-1 py-1 focus-within:border-gpurple">
            <input
              type="text"
              value={message}
              maxLength={MAX_AI_MESSAGE_LENGTH}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Спросите о мониторе..."
              className="flex-1 min-w-0 w-full bg-transparent md:text-sm placeholder:text-border"
            />
            <button
              type="submit"
              disabled={!canSend}
              className="flex items-center justify-center size-7 shrink-0 rounded-full bg-gpurple text-white transition-colors hover:bg-gpurple/80 disabled:opacity-50 disabled:cursor-not-allowed">
              <Send className="size-4" />
            </button>
          </form>
        </section>
      )}

      <button
        ref={toggleRef}
        type="button"
        onClick={(event) => handleClick(event, () => setIsOpen((prev) => !prev))}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
        className={cn(
          'flex items-center justify-center size-12.5 rounded-full bg-gpurple text-white touch-none select-none shadow-[0_0_15px_0_#00000030] focus:outline-none focus-visible:outline-none',
          isDragging ? 'cursor-grabbing' : 'cursor-grab',
        )}>
        <span className="relative flex items-center justify-center">
          <MessageCircle className="size-8" />
          <span className="absolute text-xs font-bold -translate-y-0.5">AI</span>
        </span>
      </button>
    </div>
  );
}
