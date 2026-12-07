'use client';

import { CircleCheck, CircleAlert, X } from 'lucide-react';
import toast, { ToastBar, Toaster } from 'react-hot-toast';

export function AppToaster() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        className: '!bg-background !text-foreground !rounded-2xl !px-5 !py-4 !shadow-[0_0_30px_0_#00000026] !max-w-md',
        success: { icon: <CircleCheck size={32} strokeWidth={1.5} className="text-green-500" /> },
        error: { icon: <CircleAlert size={32} strokeWidth={1.5} className="text-red-500" /> },
      }}>
      {(t) => (
        <ToastBar toast={t} style={{ ...t.style, boxShadow: undefined }}>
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
    </Toaster>
  );
}