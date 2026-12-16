"use client";

import { Combobox as Base } from "@base-ui/react/combobox";
import { CheckIcon, ChevronDownIcon, XIcon } from "lucide-react";
import { useId, type ReactNode } from "react";

export const ComboboxRoot = Base.Root;
export const ComboboxLabel = Base.Label;
export const ComboboxInput = Base.Input;
export const ComboboxTrigger = Base.Trigger;
export const ComboboxClear = Base.Clear;
export const ComboboxList = Base.List;
export const ComboboxEmpty = Base.Empty;
export const ComboboxItem = Base.Item;
export const ComboboxItemIndicator = Base.ItemIndicator;
export const ComboboxGroup = Base.Group;
export const ComboboxGroupLabel = Base.GroupLabel;
export const ComboboxCollection = Base.Collection;
export const ComboboxChips = Base.Chips;
export const ComboboxChip = Base.Chip;
export const ComboboxChipRemove = Base.ChipRemove;
export const ComboboxValue = Base.Value;

export type ComboboxOption = Readonly<{
  value: string;
  label: string;
  disabled?: boolean;
}>;

export type ComboboxProps = {
  items: readonly (ComboboxOption | string)[];
  label: string;
  placeholder?: string;
  triggerLabel?: string;
  clearLabel?: string;
  emptyText?: ReactNode;
  name?: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  disabled?: boolean;
  required?: boolean;
  clearable?: boolean;
  className?: string;
  portalContainer?: Base.Portal.Props["container"];
};

type ComboboxContentProps = Base.Popup.Props & {
  portalContainer?: Base.Portal.Props["container"];
};

export function ComboboxContent({ portalContainer, ...props }: ComboboxContentProps) {
  return (
    <Base.Portal container={portalContainer}>
      <Base.Positioner
        data-slot="combobox-positioner"
        sideOffset={6}
        align="start"
      >
        <Base.Popup data-slot="combobox-content" {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

const equalOption = (item: ComboboxOption, value: ComboboxOption) =>
  item.value === value.value;

function OptionList() {
  const empty = Base.useFilteredItems<ComboboxOption>().length === 0;
  return (
    <Base.List data-slot="combobox-list" hidden={empty}>
      {(item: ComboboxOption) => (
        <Base.Item
          key={item.value}
          value={item}
          disabled={item.disabled}
          data-slot="combobox-item"
        >
          {item.label}
          <Base.ItemIndicator data-slot="combobox-indicator">
            <CheckIcon aria-hidden="true" />
          </Base.ItemIndicator>
        </Base.Item>
      )}
    </Base.List>
  );
}

export function Combobox({
  items,
  label,
  placeholder,
  triggerLabel = label + " options",
  clearLabel = "Clear " + label,
  emptyText = "No items found.",
  name,
  value,
  defaultValue,
  onValueChange,
  disabled,
  required,
  clearable = false,
  className,
  portalContainer,
}: ComboboxProps) {
  const triggerId = useId();
  const options = items.map((item) =>
    typeof item === "string" ? { value: item, label: item } : item,
  );
  const findOption = (key: string | null | undefined) =>
    options.find((option) => option.value === key) ?? null;

  return (
    <Base.Root
      items={options}
      name={name}
      disabled={disabled}
      required={required}
      value={value === undefined ? undefined : findOption(value)}
      defaultValue={findOption(defaultValue)}
      isItemEqualToValue={equalOption}
      onValueChange={(item) => onValueChange?.(item?.value ?? null)}
    >
      <Base.InputGroup data-slot="combobox-input-group" className={className}>
        <Base.Input data-slot="combobox-input" aria-label={label} placeholder={placeholder} />
        <Base.Trigger
          data-slot="combobox-trigger"
          id={triggerId}
          role="button"
          tabIndex={-1}
          aria-haspopup="listbox"
          aria-label={triggerLabel}
        >
          <ChevronDownIcon aria-hidden="true" />
        </Base.Trigger>
        {clearable && (
          <Base.Clear data-slot="combobox-clear" aria-label={clearLabel}>
            <XIcon aria-hidden="true" />
          </Base.Clear>
        )}
      </Base.InputGroup>
      <ComboboxContent portalContainer={portalContainer}>
        <Base.Empty data-slot="combobox-empty">{emptyText}</Base.Empty>
        <OptionList />
      </ComboboxContent>
    </Base.Root>
  );
}
