// Adapted from shadcn/ui new-york-v4; see styles/shadcn-upstream-LICENSE.md.
"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { cn } from "./utils.js"
import { SearchIcon } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./dialog.js"

export type CommandAction = {
  id?: string
  name: string
  icon?: React.ReactNode
  shortcut?: React.ReactNode
  disabled?: boolean
  keywords?: string[]
  onSelect?: () => void
}

export type CommandActionGroup = {
  id?: string
  group: string
  items: readonly CommandAction[]
}

type CommandRootProps = React.ComponentProps<typeof CommandPrimitive>

export type CommandProps = Omit<CommandRootProps, "children"> & (
  | {
      children?: CommandRootProps["children"]
      items?: never
      placeholder?: never
      emptyText?: never
      inputLabel?: never
    }
  | {
      children?: never
      items: readonly (CommandAction | CommandActionGroup)[]
      placeholder?: string
      emptyText?: React.ReactNode
      inputLabel?: string
    }
)

function renderAction(item: CommandAction) {
  const id = item.id ?? item.name
  return (
    <CommandItem
      key={id}
      value={id}
      keywords={[item.name, ...(item.keywords ?? [])]}
      disabled={item.disabled}
      onSelect={item.onSelect}
    >
      {item.icon}
      <span>{item.name}</span>
      {item.shortcut != null && <CommandShortcut>{item.shortcut}</CommandShortcut>}
    </CommandItem>
  )
}

function Command({
  className,
  children,
  items,
  placeholder = "Type a command or search...",
  emptyText = "No results found.",
  inputLabel,
  label,
  ...props
}: CommandProps) {
  // cmdk names the input via aria-labelledby pointing to the root's hidden label.
  const searchLabel = items === undefined ? label : inputLabel ?? label ?? "Command search"
  return (
    <CommandPrimitive
      data-slot="command"
      label={searchLabel}
      className={cn(
        "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
        className
      )}
      {...props}
    >
      {items === undefined ? children : (
        <>
          <CommandInput aria-label={inputLabel} placeholder={placeholder} />
          <CommandList>
            <CommandEmpty>
            {/* Keep the empty row in the listbox without registering it as a cmdk action. */}
            <span role="option" aria-disabled="true" aria-selected="false">{emptyText}</span>
          </CommandEmpty>
            {items.map((entry, index) =>
              "group" in entry ? (
                <React.Fragment key={"group:" + (entry.id ?? entry.group)}>
                  {index > 0 && <CommandSeparator aria-hidden="true" />}
                  <CommandGroup heading={entry.group}>
                    {entry.items.map(renderAction)}
                  </CommandGroup>
                </React.Fragment>
              ) : renderAction(entry)
            )}
          </CommandList>
        </>
      )}
    </CommandPrimitive>
  )
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn("overflow-hidden p-0", className)}
        showCloseButton={showCloseButton}
      >
        <Command className="**:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-9 items-center gap-2 border-b border-border px-3 focus-within:border-ring"
    >
      <SearchIcon className="size-4 shrink-0 opacity-50" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "flex h-10 w-full appearance-none rounded-md border-0 bg-transparent py-3 text-sm shadow-none outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="py-6 text-center text-sm"
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("-mx-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
