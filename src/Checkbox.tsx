import { useCallback, useLayoutEffect, useRef, type ComponentPropsWithRef } from 'react';

export type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  /** Visual mixed state; submitted form values still follow native checked state. */
  indeterminate?: boolean;
};

/** Keeps native labels and form behavior; mixed state is set on the DOM property. */
export function Checkbox({ indeterminate = false, ref, ...props }: CheckboxProps) {
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  });

  const assignRef = useCallback((node: HTMLInputElement | null) => {
    input.current = node;
    if (typeof ref === 'function') {
      const cleanup = ref(node);
      if (cleanup) {
        return () => {
          input.current = null;
          cleanup();
        };
      }
    } else if (ref) {
      ref.current = node;
    }
  }, [ref]);

  return <input {...props} type="checkbox" ref={assignRef} />;
}

// Optional styled parts; existing flat exports keep their contracts.
export {
  Checkbox as CheckboxControl,
} from './shadcn/checkbox.js';
