import type { HTMLAttributes } from 'react';

export type TypographyProps = HTMLAttributes<HTMLElement> & {
  as?: 'article' | 'section' | 'div';
  density?: 'comfortable' | 'compact';
};

/** Scope reading styles to semantic HTML; no Markdown parsing or UI state. */
export function Typography({ as: Element = 'article', density = 'comfortable', className, ...props }: TypographyProps) {
  return <Element {...props} className={['ds-typeset', className].filter(Boolean).join(' ')} data-density={density} />;
}
