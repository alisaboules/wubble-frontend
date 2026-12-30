import { useEffect, useRef, useState } from 'react';
import type { PointerEvent, MouseEvent } from 'react';

interface Position {
  x: number;
  y: number;
}

export function useDraggable(
  size: number,
  offset: number,
  threshold: number,
) {
  const [position, setPosition] = useState<Position | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const startPosition = useRef<Position | null>(null);
  const startPointer = useRef<Position | null>(null);
  const hasMoved = useRef(false);

  const clampPosition = (position: Position): Position => ({
    x: Math.max(
      offset,
      Math.min(position.x, window.innerWidth - size - offset),
    ),
    y: Math.max(
      offset,
      Math.min(position.y, window.innerHeight - size - offset),
    ),
  });

  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => {
        if (!prev) return null;

        return {
          x: Math.max(
            offset,
            Math.min(prev.x, window.innerWidth - size - offset),
          ),
          y: Math.max(
            offset,
            Math.min(prev.y, window.innerHeight - size - offset),
          ),
        };
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [size, offset]);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    startPosition.current = {
      x: rect.left,
      y: rect.top,
    };
    startPointer.current = {
      x: event.clientX,
      y: event.clientY,
    };
    hasMoved.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!startPointer.current || !startPosition.current) return;
    const deltaX = event.clientX - startPointer.current.x;
    const deltaY = event.clientY - startPointer.current.y;
    if (!hasMoved.current) {
      if (Math.hypot(deltaX, deltaY) < threshold) return;
      hasMoved.current = true;
      setIsDragging(true);
    }

    setPosition(
      clampPosition({
        x: startPosition.current.x + deltaX,
        y: startPosition.current.y + deltaY,
      }),
    );
  };

  const handlePointerUp = () => {
    startPointer.current = null;
    startPosition.current = null;
    setIsDragging(false);
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>, onClick: () => void ) => {
    if (hasMoved.current && event.detail !== 0) {
      hasMoved.current = false;
      return;
    }
    onClick();
  };

  return {
    position,
    isDragging,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleClick,
  };
}