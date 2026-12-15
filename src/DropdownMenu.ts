/** Style-neutral menu parts. Consumers own labels, actions, and appearance. */
export {
  Root, Trigger, Portal, Content, Group, Label, Item, CheckboxItem,
  RadioGroup, RadioItem, ItemIndicator, Separator, Sub, SubTrigger, SubContent,
} from '@radix-ui/react-dropdown-menu';

export { DropdownMenu, type DropdownMenuProps, type DropdownMenuItem, type DropdownAction, type DropdownToggle } from './ActionMenu.js';

// Optional styled parts; existing flat exports keep their contracts.
export {
  DropdownMenu as DropdownMenuRoot,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem as DropdownMenuOption,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from './shadcn/dropdown-menu.js';
