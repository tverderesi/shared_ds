import type { ReactNode } from 'react';
import './shadcn-preview.css';

export function ShadcnPreview({ children, recipe }: { children: ReactNode; recipe: unknown }) {
  return <div className="tessellate-shadcn-preview" data-recipe={typeof recipe === "string" ? recipe : "shadcn"}>{children}</div>;
}
