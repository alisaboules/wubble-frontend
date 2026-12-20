'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Heading } from '../Heading';

interface PopupProps {
  children: ReactNode;
  onClose: () => void;
  className?: string;
  title?: string;
}

export function Popup({children, onClose, className, title }: PopupProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);
  useEffect(() => {
    if (!mounted) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted]);
  if (!mounted) return null;
  return createPortal(
    <dialog ref={dialogRef} aria-label={title ?? 'Диалог подтверждения'} onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-none max-w-none h-full w-full bg-transparent p-4 backdrop:bg-black/30 backdrop:backdrop-blur-sm overflow-hidden">
      <div className="pointer-events-none flex min-h-full items-center justify-center">
        <div className={cn('pointer-events-auto relative flex w-full max-h-[90dvh] flex-col rounded-3xl bg-background text-foreground px-6 py-7 md:px-11 md:py-8 shadow-[0_0_50px_0_#00000040]', className)}>
          <button type="button" onClick={onClose} aria-label="Закрыть" className="absolute right-5 top-5 text-border transition-colors hover:text-foreground">
            <X className="size-6" strokeWidth={1.5} />
          </button>

          {title && (<Heading>{title}</Heading>)}

          {children}
        </div>
      </div>
    </dialog>,
    document.body,
  );
}