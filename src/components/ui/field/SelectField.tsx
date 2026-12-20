'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import Arrow from '@/assets/arrow.svg';
import { cn } from '@/utils/cn';
import CheckMark from '@/assets/checkmark.svg';

type Props = {
  label: string;
  options: { value: number; label: string }[];
  value: number;
  onChange: (value: number) => void;
  onBlur: () => void;
  name: string;
};

export function SelectField({ label, options, value, onChange, onBlur }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selectedIndex = options.findIndex((o) => o.value === value);
  const selectedOption = options[selectedIndex];

  const close = () => {
    setIsOpen(false);
    onBlur();
  };

  const open = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const dropdownHeight = Math.min(options.length * 40, 240) + 22;
      setOpenUp(spaceBelow < dropdownHeight && spaceAbove > spaceBelow);
    }
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);
  };

  const selectOption = (index: number) => {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    close();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        onBlur();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onBlur]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        open();
        return;
      }
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex((prev) => (prev + direction + options.length) % options.length);
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!isOpen) {
        open();
      } else {
        selectOption(activeIndex);
      }
    }
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      close();
    }
  };

  return (
    <div ref={containerRef} className="relative flex w-full flex-col gap-2 text-foreground mb-4">
      <span>{label}</span>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleKeyDown}
        className={cn( 
          'flex w-full items-center justify-between rounded-2xl',
          'border bg-background px-3 py-3 text-left',
          'outline-none transition-all duration-200 text-sm',
          'hover:border-gpurple/80 h-11 group',
          'focus-visible:border-gpurple/80 focus-visible:ring-2 focus-visible:ring-gpurple/20',
          isOpen ? 'border-gpurple shadow-[0_0_12px_#3FA9F530]' : 'border-border')}>
        <span>{selectedOption?.label ?? 'Выберите значение'}</span>
        <Arrow className={cn('h-4 w-4 shrink-0 transition-colors', isOpen ? 'text-gpurple' : 'text-border group-hover:text-gpurple/80 group-focus-visible:text-gpurple', isOpen && 'rotate-180')}/>
      </button>

      {isOpen && (
        <div id={listId} role="listbox" aria-label={label}
          className={cn('absolute left-0 z-50  w-full overflow-hidden rounded-2xl border border-border bg-background p-1.5 shadow-[0_8px_30px_#00000050] animate-[dropdown-in_150ms_ease-out]', 
          openUp ? 'bottom-full mb-2' : 'top-full mt-2')}>
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isActive = index === activeIndex;

              return (
                <button key={option.value} type="button" role="option" aria-selected={isSelected}
                  onClick={() => selectOption(index)} onMouseEnter={() => setActiveIndex(index)}
                  className={cn('flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-150',
                    isSelected ? 'bg-gpurple/15 font-medium text-gpurple' : isActive ? 'bg-foreground/5 text-foreground' : 'text-foreground')}>
                  {option.label}

                  {isSelected && <CheckMark className="h-4 w-4 shrink-0 text-gpurple" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
