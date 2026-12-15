/** Style-neutral command list. Consumer supplies labels, shortcuts and commands. */
export { Command } from 'cmdk';

// Optional styled parts; existing flat exports keep their contracts.
export {
  Command as CommandMenu,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from './shadcn/command.js';
export type { CommandProps as CommandMenuProps, CommandAction, CommandActionGroup } from './shadcn/command.js';
