'use client';

import { useRef, type ChangeEvent } from 'react';
import Image from 'next/image';
import { Pencil } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ProfileAvatarProps {
  avatarUrl?: string | null;
  isEditing: boolean;
  isUploading: boolean;
  emailConfirmed: boolean;
  onUpload: (file: File) => Promise<unknown>;
}

export function ProfileAvatar({avatarUrl, isEditing, isUploading, emailConfirmed, onUpload}: ProfileAvatarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) await onUpload(file);
  };

  return (
    <div className="flex justify-center">
      <div className="relative size-37.5">
        <button
          type="button"
          disabled={!isEditing || isUploading}
          onClick={() => fileInputRef.current?.click()}
          aria-label="Сменить аватар"
          className="group relative size-37.5 overflow-hidden rounded-full bg-white/80 shadow-[0_0_15px_0_#00000030] disabled:cursor-default">
          {avatarUrl && (
            <Image
              src={avatarUrl}
              alt="Аватар"
              width={180}
              height={180}
              unoptimized
              className="size-full object-cover"
            />
          )}

          {isEditing && (
            <div
              className={cn('absolute inset-0 flex items-center justify-center bg-black/40 text-white transition-opacity duration-400', isUploading ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100' )}>
              {isUploading ? <span className="text-sm">Загрузка…</span> : <Pencil size={28} />}
            </div>
          )}
        </button>
        {!emailConfirmed && (
          <div className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-border px-3 py-1.5 text-xs font-medium text-white shadow-md">
            Профиль не подтверждён
          </div>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg"
        className="hidden"
        onChange={handleAvatarChange}
      />
    </div>
  );
}
