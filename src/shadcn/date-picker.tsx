"use client";

import { useId, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '../Button.js';
import { Calendar } from './calendar.js';
import { Popover, PopoverContent, PopoverTrigger } from './popover.js';
import { formatCivilDate, parseCivilDate } from './civil-date.js';

type SingleCalendar = Extract<ComponentProps<typeof Calendar>, { mode: 'single'; required?: false }>;

export type DatePickerProps = {
  label: string;
  placeholder?: string;
  /** A local Gregorian YYYY-MM-DD string, or empty string for no date. */
  value: string;
  onValueChange: (next: string) => void;
  /** Include the unlocalized string in the enclosing HTML form. */
  name?: string;
  disabled?: boolean;
  /** Provide a localized label to make an explicit clear action available. */
  clearLabel?: string;
  locale?: SingleCalendar['locale'];
  calendar?: Pick<SingleCalendar, 'disabled' | 'defaultMonth' | 'today' | 'startMonth' | 'endMonth' | 'weekStartsOn'>;
};

export function DatePicker({
  label, placeholder = 'Pick a date', value, onValueChange, name, disabled, clearLabel, locale, calendar,
}: DatePickerProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  if (open && disabled) setOpen(false);
  const selected = parseCivilDate(value);
  const display = selected
    ? new Intl.DateTimeFormat(locale?.code ?? 'en-US', { year: 'numeric', month: 'long', day: 'numeric', calendar: 'gregory' }).format(selected)
    : placeholder;

  return (
    <span className="ds-date-picker">
      <label className="ds-date-picker-label" id={id + '-label'} htmlFor={id}>{label}</label>
      <span className="ds-date-picker-controls">
        <Popover open={open && !disabled} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button ref={trigger} id={id} intent="outline" className="ds-date-picker-trigger" disabled={disabled}
              aria-labelledby={id + '-label ' + id + '-value'} data-empty={!selected}>
              <span id={id + '-value'}>{display}</span><ChevronDown aria-hidden="true" size={16} />
            </Button>
          </PopoverTrigger>
          <PopoverContent aria-label={label} className="ds-date-picker-popover" align="start">
            <Calendar {...calendar} locale={locale} mode="single" required autoFocus selected={selected}
              defaultMonth={selected ?? calendar?.defaultMonth}
              onSelect={(date) => {
                const next = formatCivilDate(date);
                if (!parseCivilDate(next)) return;
                onValueChange(next);
                setOpen(false);
              }} />
          </PopoverContent>
        </Popover>
        {clearLabel && <Button intent="ghost" disabled={disabled || !selected} onClick={() => {
          onValueChange('');
          // Move focus before the clear button becomes disabled.
          trigger.current?.focus();
        }}>{clearLabel}</Button>}
      </span>
      {name && <input type="hidden" disabled={disabled} name={name} value={selected ? value : ''} />}
    </span>
  );
}
