'use client';

import { CircleCheck, CircleAlert, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast, { ToastBar, Toaster } from 'react-hot-toast';

export function AppToaster() {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = document.createElement('div');

    const moveContainer = () => {
      const dialogs = document.querySelectorAll<HTMLDialogElement>('dialog:modal');
      const target = dialogs[dialogs.length - 1] ?? document.body;

      if (element.parentElement !== target) {
        target.appendChild(element);
      }
    };
    moveContainer();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setContainer(element);
    const observer = new MutationObserver(moveContainer);

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['open'],
    });

    return () => {
      observer.disconnect();
      element.remove();
    };
  }, []);

  if (!container) return null;

  return createPortal(
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        className: '!bg-background !text-foreground !rounded-2xl !px-5 !py-4 !shadow-[0_0_30px_0_#00000026] !max-w-md',
        success: { icon: <CircleCheck size={32} strokeWidth={1.5} className="text-success" /> },
        error: { icon: <CircleAlert size={32} strokeWidth={1.5} className="text-error" /> },
      }}>
      {(t) => (
        <ToastBar toast={t} style={{ ...t.style, boxShadow: undefined, animation: 'none' }}>
          {({ icon, message }) => (
            <>
              {icon}
              <div className="flex-1">{message}</div>
              {t.type !== 'loading' && (
                <button type="button" aria-label="Закрыть" onClick={() => toast.dismiss(t.id)}>
                  <X size={20} className="text-border" />
                </button>
              )}
            </>
          )}
        </ToastBar>
      )}
    </Toaster>,
    container,
  );
}