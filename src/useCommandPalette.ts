'use client';

import { useEffect, useRef, useState } from 'react';

type Shortcut = { key: string; modifier: 'meta' | 'control' };

/** Connect a launcher, modal and command input without owning any of their UI. */
export function useCommandPalette({ key, modifier }: Shortcut) {
  const [open, setOpen] = useState(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingAction = useRef<(() => void) | null>(null);

  function show() {
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen(true);
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.repeat || event.altKey || event.shiftKey ||
          !(modifier === 'meta' ? event.metaKey : event.ctrlKey) || event.key.toLowerCase() !== key.toLowerCase()) return;
      event.preventDefault();
      if (open) setOpen(false);
      else show();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [key, modifier, open]);

  return {
    open,
    onOpenChange: setOpen,
    inputRef,
    show,
    select(action: () => void) {
      pendingAction.current = action;
      setOpen(false);
    },
    onOpenAutoFocus(event: Event) {
      if (inputRef.current) {
        event.preventDefault();
        inputRef.current.focus();
      }
    },
    onCloseAutoFocus(event: Event) {
      if (previousFocus.current?.isConnected) {
        event.preventDefault();
        previousFocus.current.focus();
      }
      previousFocus.current = null;
      const action = pendingAction.current;
      pendingAction.current = null;
      action?.();
    },
  };
}
