import type { ReactNode } from 'react';
import './shadcn-preview.css';
import './shadcn-nova-preview.css';

export function ShadcnPreview({ children, recipe, layout }: { children: ReactNode; recipe: unknown; layout?: "benchmark" }) {
  return <div data-storybook-preview-surface data-layout={layout} className="tessellate-shadcn-preview" data-recipe={typeof recipe === "string" ? recipe : "shadcn"}>{children}</div>;
}
