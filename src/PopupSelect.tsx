'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@ui-sdk/react/select';
import type { ComponentProps, ReactNode } from 'react';

export type PopupSelectOption = { value: string; label: string };

export type PopupSelectProps = {
  label: string;
  value: string;
  options: readonly PopupSelectOption[];
  onValueChange: (value: string) => void;
  name?: string;
  disabled?: boolean;
  align?: ComponentProps<typeof SelectContent>['align'];
  indicator?: ReactNode;
  classes?: {
    trigger?: string;
    value?: string;
    content?: string;
    option?: string;
  };
};

// The caller owns selection and labels. Dismissal never commits a value.
export function PopupSelect({
  label, value, options, onValueChange, name, disabled, align = 'start', indicator, classes,
}: PopupSelectProps) {
  return (
    <Select
      value={value}
      onValueChange={(next) => { if (next !== null) onValueChange(next); }}
      items={Array.from(options)}
      name={name}
      disabled={disabled}
    >
      <SelectTrigger aria-label={label} className={classes?.trigger}>
        {indicator}
        <SelectValue className={classes?.value} />
      </SelectTrigger>
      <SelectContent className={classes?.content} align={align}>
        {options.map((item) => (
          <SelectItem className={classes?.option} key={item.value} value={item.value}>{item.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
