"use client";

import { type ComponentProps } from "react";
import { DayPicker, formatDay, getDefaultClassNames, labelDayButton } from "react-day-picker";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import { cn } from "./utils.js";

export type CalendarProps = ComponentProps<typeof DayPicker>;

/**
 * React DayPicker owns the grid, labels, focus, navigation and selection.
 * This adapter only supplies recipe slots and the common shadcn defaults.
 */
export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  formatters,
  locale,
  components,
  labels,
  ...props
}: CalendarProps) {
  const defaults = getDefaultClassNames();
  const slots = Object.fromEntries(Object.entries(defaults).map(([slot, value]) =>
    [slot, cn(value, classNames?.[slot as keyof typeof defaults])],
  ));
  return (
    <DayPicker
      {...props}
      className={cn("ds-calendar react-day-picker", className)}
      classNames={slots}
      showOutsideDays={showOutsideDays}
      locale={locale}
      labels={{
        // DayPicker's English ordinal ("15th") can omit the visible spoken
        // label ("15") for voice control. Keep the date and modifier context.
        labelDayButton: (date, modifiers, options, dateLib) =>
          (formatters?.formatDay ?? formatDay)(date, options, dateLib) + ", " +
          labelDayButton(date, modifiers, options, dateLib),
        ...labels,
      }}
      components={{
        Chevron: ({ orientation, className, size }) => {
          const Icon = orientation === "left" ? ChevronLeft : orientation === "right" ? ChevronRight
            : orientation === "up" ? ChevronUp : ChevronDown;
          return <Icon className={className} size={size} aria-hidden="true" />;
        },
        ...components,
      }}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
    />
  );
}
