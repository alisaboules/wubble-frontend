'use client';

import { Button } from "../button/Button";
import { Popup } from "./Popup";

interface ConfirmPopupProps {
  message: string;
  onClose: () => void;
  onConfirm: () => void;
  confirmText?: string;
  isLoading?: boolean;
  loadingText?: string;
  error?: string;
}

export function ConfirmPopup({message, onClose, onConfirm, confirmText = 'Удалить', loadingText = 'Удаление…', isLoading = false, error}: ConfirmPopupProps) {
  return (
    <Popup onClose={onClose} className="max-w-85">
      <p className="mb-5 mt-5 text-center text-sm md:text-base">{message}</p>
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="tertiary" onClick={onClose} disabled={isLoading} className="">
          Отмена
        </Button>
        <button type="button" onClick={onConfirm} disabled={isLoading} className="rounded-xl bg-delete px-4 py-2 text-white transition-colors hover:bg-delete/80 disabled:opacity-50">
          {isLoading ? loadingText : confirmText}
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-center text-sm text-error">{error}</p>}
    </Popup>
  );
}