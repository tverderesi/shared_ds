import { useRef, type ComponentPropsWithoutRef } from 'react';

type Managed =
  | 'role' | 'tabIndex' | 'aria-orientation' | 'aria-valuemin' | 'aria-valuemax' | 'aria-valuenow'
  | 'onKeyDown' | 'onPointerDown' | 'onPointerMove' | 'onLostPointerCapture';

export type PaneResizeHandleProps = Omit<ComponentPropsWithoutRef<'div'>, Managed | 'aria-label'> & {
  'aria-label': string;
  axis?: 'x' | 'y';
  growthDirection?: 1 | -1;
  value: number;
  min: number;
  max: number;
  step?: number;
  onValueChange: (value: number) => void;
};

/** Controlled, unstyled handle. A vertical separator resizes horizontally. */
export function PaneResizeHandle({
  axis = 'x', growthDirection = 1, value, min, max, step = 16, onValueChange, ...props
}: PaneResizeHandleProps) {
  const drag = useRef<{ id: number; position: number; value: number } | null>(null);
  const clamp = (next: number) => Math.max(min, Math.min(max, Math.round(next)));
  const coordinate = (event: { clientX: number; clientY: number }) =>
    axis === 'x' ? event.clientX : event.clientY;
  return (
    <div
      {...props}
      role="separator"
      tabIndex={0}
      aria-orientation={axis === 'x' ? 'vertical' : 'horizontal'}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      onPointerDown={event => {
        if (event.button !== 0 || drag.current) return;
        event.currentTarget.focus();
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { id: event.pointerId, position: coordinate(event), value };
      }}
      onPointerMove={event => {
        const start = drag.current;
        if (!start || start.id !== event.pointerId) return;
        onValueChange(clamp(start.value + (coordinate(event) - start.position) * growthDirection));
      }}
      onLostPointerCapture={event => {
        if (drag.current?.id === event.pointerId) drag.current = null;
      }}
      onKeyDown={event => {
        const negative = axis === 'x' ? 'ArrowLeft' : 'ArrowUp';
        const positive = axis === 'x' ? 'ArrowRight' : 'ArrowDown';
        const next = event.key === 'Home' ? min
          : event.key === 'End' ? max
          : event.key === negative ? clamp(value - step * growthDirection)
          : event.key === positive ? clamp(value + step * growthDirection)
          : null;
        if (next === null) return;
        event.preventDefault();
        onValueChange(next);
      }}
    />
  );
}
