import type { ReactNode } from "react";

export type PaginationDirection = "previous" | "next";

export type PaginationControlProps = {
  type: "button";
  "aria-label": string;
  disabled: boolean;
  onClick: () => void;
};

export type PaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label: string;
  previousLabel: string;
  nextLabel: string;
  position: ReactNode;
  className?: string;
  positionClassName?: string;
  renderControl?: (direction: PaginationDirection, props: PaginationControlProps) => ReactNode;
};

/** Controlled navigation for one-based pages. No navigation renders for zero or one page. */
export function Pagination({
  page, pageCount, onPageChange, label, previousLabel, nextLabel, position,
  className, positionClassName, renderControl = (direction, props) => (
    <button {...props}>{direction === "previous" ? "←" : "→"}</button>
  ),
}: PaginationProps) {
  if (pageCount <= 1) return null;
  const control = (direction: PaginationDirection, target: number, controlLabel: string) => {
    const disabled = target < 1 || target > pageCount;
    return renderControl(direction, {
      type: "button",
      "aria-label": controlLabel,
      disabled,
      onClick: () => { if (!disabled) onPageChange(target); },
    });
  };
  return (
    <nav aria-label={label} className={className}>
      {control("previous", page - 1, previousLabel)}
      <span role="status" className={positionClassName}>{position}</span>
      {control("next", page + 1, nextLabel)}
    </nav>
  );
}

// Optional styled parts; existing flat exports keep their contracts.
export {
  Pagination as PaginationNav,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from './shadcn/pagination.js';
