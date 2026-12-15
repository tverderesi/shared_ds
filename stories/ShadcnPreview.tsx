import type { ReactNode } from 'react';
import './shadcn-preview.css';

export function ShadcnPreview({ children, recipe }: { children: ReactNode; recipe: unknown }) {
  return <div data-storybook-preview-surface className="tessellate-shadcn-preview" data-recipe={typeof recipe === "string" ? recipe : "shadcn"}>{children}</div>;
}
