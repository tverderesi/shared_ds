import { datePickerExample } from "./date-picker-example.mjs";
import { calendarExample } from "./calendar-example.mjs";
import { typographyExample } from "./typography-example.mjs";
import { comboboxExample } from "./combobox-example.mjs";
import { accordionBenchmarkExample } from './accordion-benchmark.mjs';

export const shadcnComponents = {
  "shadcn/accordion": {
    "name": "shadcn/accordion",
    "summary": "Keyboard-collapsible sections.",
    "importPath": "@tverderesi/tessellate/accordion",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "type",
        "type": "single | multiple",
        "default": null
      },
      {
        "name": "collapsible",
        "type": "boolean",
        "default": null
      }
    ],
    "example": accordionBenchmarkExample,
    "accessibility": "Give triggers descriptive labels and keep required content discoverable.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/accordion"
  },
  "shadcn/alert": {
    "name": "shadcn/alert",
    "summary": "Announce an important message with title and details.",
    "importPath": "@tverderesi/tessellate/alert",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "intent",
        "type": "default | destructive",
        "default": null
      }
    ],
    "example": "import { Alert, AlertTitle, AlertDescription } from \"@tverderesi/tessellate/alert\";\n\n<Alert><AlertTitle>Changes saved</AlertTitle><AlertDescription>Your draft is up to date.</AlertDescription></Alert>",
    "accessibility": "Reserve alert announcements for significant content; do not rely on the destructive color alone.",
    "styles": {
      "shadcn": "The standard Alert is flat. Use className=\"shadow-sm\" for a raised placement.",
      "daisyui": "The default shadow follows the active theme’s depth.",
      "custom": "Set --ds-alert-shadow for app-owned elevation or override with a shadow utility."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/radix/alert"
  },
  "shadcn/alert-dialog": {
    "name": "shadcn/alert-dialog",
    "summary": "Require a response to an important confirmation.",
    "importPath": "@tverderesi/tessellate/alert-dialog",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "open",
        "type": "boolean",
        "default": null
      },
      {
        "name": "AlertDialogContent.size",
        "type": "default | sm",
        "default": null
      }
    ],
    "example": "import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from \"@tverderesi/tessellate/alert-dialog\";\n\n<AlertDialog><AlertDialogTrigger>Clear sample list</AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Clear this sample?</AlertDialogTitle><AlertDialogDescription>This only changes the demo state.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Keep list</AlertDialogCancel><AlertDialogAction>Clear</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>",
    "accessibility": "Use a clear title and description, label actions, and make the cancel option easy to reach.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/alert-dialog"
  },
  "shadcn/aspect-ratio": {
    "name": "shadcn/aspect-ratio",
    "summary": "Keep media or another element at a fixed aspect ratio.",
    "importPath": "@tverderesi/tessellate/aspect-ratio",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "ratio",
        "type": "number",
        "default": null
      }
    ],
    "example": "import { AspectRatio } from \"@tverderesi/tessellate/aspect-ratio\";\n\n<AspectRatio ratio={16 / 9}><div style={{background: \"var(--muted)\", height: \"100%\"}}>16:9 media</div></AspectRatio>",
    "accessibility": "Images still need an appropriate alt attribute; this wrapper does not describe them.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/aspect-ratio"
  },
  "shadcn/attachment": {
    "name": "shadcn/attachment",
    "summary": "Present a file with a title, metadata, and actions.",
    "importPath": "@tverderesi/tessellate/attachment",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "AttachmentMedia.intent",
        "type": "icon | image",
        "default": null
      }
    ],
    "example": "import { Attachment, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction } from \"@tverderesi/tessellate/attachment\";\n\n<Attachment><AttachmentMedia><span aria-hidden=\"true\">PDF</span></AttachmentMedia><AttachmentContent><AttachmentTitle>Field notes</AttachmentTitle><AttachmentDescription>PDF \u00b7 250 KB</AttachmentDescription></AttachmentContent><AttachmentActions><AttachmentAction aria-label=\"Remove field notes\">Remove</AttachmentAction></AttachmentActions></Attachment>",
    "accessibility": "Give file actions distinctive names; decorative file icons should be hidden from assistive technology.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/attachment"
  },
  "shadcn/avatar": {
    "name": "shadcn/avatar",
    "summary": "Show a person or identity image with initials as fallback.",
    "importPath": "@tverderesi/tessellate/avatar",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "delayMs",
        "type": "number on AvatarFallback",
        "default": null
      }
    ],
    "example": "import { Avatar, AvatarFallback } from \"@tverderesi/tessellate/avatar\";\n\n<Avatar><AvatarFallback>AL</AvatarFallback></Avatar>",
    "accessibility": "Provide alt for meaningful images, or keep duplicated decorative images silent.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/avatar"
  },
  "shadcn/badge": {
    "name": "shadcn/badge",
    "summary": "Add a short status or category mark without creating a control.",
    "importPath": "@tverderesi/tessellate/badge",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "intent",
        "type": "default | secondary | destructive | outline | ghost | link",
        "default": null
      },
      {
        "name": "asChild",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Badge } from \"@tverderesi/tessellate/badge\";\n\n<Badge intent=\"secondary\">In review</Badge>",
    "accessibility": "Use visible text for status independently of color; interactive badges need a real anchor or button via asChild.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/badge"
  },
  "shadcn/breadcrumb": {
    "name": "shadcn/breadcrumb",
    "summary": "Describe a path to the current page.",
    "importPath": "@tverderesi/tessellate/breadcrumb",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "BreadcrumbLink.asChild",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from \"@tverderesi/tessellate/breadcrumb\";\n\n<Breadcrumb>\n  <BreadcrumbList>\n    <BreadcrumbItem><BreadcrumbLink href=\"/\">Home</BreadcrumbLink></BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem><BreadcrumbLink href=\"/components\">Components</BreadcrumbLink></BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>\n  </BreadcrumbList>\n</Breadcrumb>",
    "accessibility": "Keep one current page and real links for ancestors. Decorative separators should not receive focus.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/breadcrumb"
  },
  "shadcn/bubble": {
    "name": "shadcn/bubble",
    "summary": "Show related short messages in visual bubbles.",
    "importPath": "@tverderesi/tessellate/bubble",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "intent",
        "type": "default | secondary | muted | tinted | outline | ghost | destructive",
        "default": null
      }
    ],
    "example": "import { BubbleGroup, Bubble, BubbleContent } from \"@tverderesi/tessellate/bubble\";\n\n<BubbleGroup><Bubble><BubbleContent>Can we review the draft?</BubbleContent></Bubble><Bubble intent=\"muted\"><BubbleContent>Yes, this afternoon.</BubbleContent></Bubble></BubbleGroup>",
    "accessibility": "Do not rely on the background color to identify the speaker. Group each message with its author in your chat view.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/bubble"
  },
  "shadcn/button": {
    "name": "shadcn/button",
    "summary": "Render a native action or compose an existing link/control.",
    "importPath": "@tverderesi/tessellate/button",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "intent",
        "type": "default | destructive | outline | secondary | ghost | link",
        "default": null
      },
      {
        "name": "size",
        "type": "default | xs | sm | lg | icon | icon-xs | icon-sm | icon-lg",
        "default": null
      },
      {
        "name": "asChild",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { StyledButton as Button } from \"@tverderesi/tessellate/button\";\n\n<Button intent=\"outline\">Save draft</Button>",
    "accessibility": "Use a text label or aria-label for icon-only actions; set type explicitly inside forms.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/button"
  },
  "shadcn/button-group": {
    "name": "shadcn/button-group",
    "summary": "Visually group related buttons while preserving their native behavior.",
    "importPath": "@tverderesi/tessellate/button-group",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "orientation",
        "type": "horizontal | vertical",
        "default": null
      }
    ],
    "example": "import { ButtonGroup, ButtonGroupText, ButtonGroupSeparator } from \"@tverderesi/tessellate/button-group\";\n\n<ButtonGroup aria-label=\"Export formats\"><ButtonGroupText>Export</ButtonGroupText><ButtonGroupSeparator /><button type=\"button\">CSV</button><button type=\"button\">JSON</button></ButtonGroup>",
    "accessibility": "Provide a group label; this group does not implement toolbar roving focus.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/button-group"
  },
  "shadcn/calendar": {
    "name": "shadcn/calendar",
    "summary": "Select a date or range in an inline calendar, with keyboard navigation and unavailable dates handled by React DayPicker.",
    "importPath": "@tverderesi/tessellate/calendar",
    "cssPath": "@tverderesi/tessellate/styles/calendar.css",
    "props": [
      { "name": "mode", "type": "single | multiple | range" },
      { "name": "selected / onSelect", "type": "Selection and change handler for the chosen mode" },
      { "name": "disabled", "type": "Date matcher or matchers" },
      { "name": "captionLayout", "type": "label | dropdown | dropdown-months | dropdown-years", "default": "label" },
      { "name": "locale / timeZone", "type": "DayPicker locale / IANA time zone" }
    ],
    "example": calendarExample,
    "accessibility": "Keep the grid and its labeled day buttons. Let DayPicker move focus; use real disabled dates, preserve focus-visible styles, and localize labels alongside the displayed month.",
    "styles": {
      "shadcn": "Compact month grid and selected/range states using semantic surface and foreground tokens.",
      "daisyui": "DayPicker markup with DaisyUI density, base surfaces, inverted selected days, and a primary accent for Today.",
      "custom": "Set --ds-calendar-* properties on the app wrapper without changing the selection behavior."
    },
    "styleRule": "Import calendar.css once. The app supplies date rules, locale and timezone; the component does not store or serialize dates.",
    "upstream": "https://ui.shadcn.com/docs/components/base/calendar"
  },
  "shadcn/card": {
    "name": "shadcn/card",
    "summary": "Organize related content with header, body, optional action and footer.",
    "importPath": "@tverderesi/tessellate/card",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [],
    "example": "import { Card, CardHeader, CardTitle, CardDescription, CardContent } from \"@tverderesi/tessellate/card\";\n\n<Card><CardHeader><CardTitle>Project notes</CardTitle><CardDescription>Updated today</CardDescription></CardHeader><CardContent>Three comments</CardContent></Card>",
    "accessibility": "Cards do not create interactions; use a real heading and a named link or button as needed.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/card"
  },
  "shadcn/carousel": {
    "name": "shadcn/carousel",
    "summary": "Browse a collection one slide at a time.",
    "importPath": "@tverderesi/tessellate/carousel",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "orientation",
        "type": "horizontal | vertical",
        "default": null
      },
      {
        "name": "opts.loop",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from \"@tverderesi/tessellate/carousel\";\n\n<Carousel className=\"mx-auto w-60\" aria-label=\"Sample covers\"><CarouselContent>{[\"Gallery\", \"Archive\", \"Workshop\"].map((title) => <CarouselItem key={title}><div className=\"rounded-md border p-6\">{title}</div></CarouselItem>)}</CarouselContent><CarouselPrevious className=\"left-2\" /><CarouselNext className=\"right-2\" /></Carousel>",
    "accessibility": "Name the carousel, keep previous and next reachable, and never depend only on swiping.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/carousel"
  },
  "shadcn/checkbox": {
    "name": "shadcn/checkbox",
    "summary": "Radix-styled three-state checkbox.",
    "importPath": "@tverderesi/tessellate/checkbox",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "checked",
        "type": "boolean | indeterminate",
        "default": null
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { CheckboxControl as Checkbox } from \"@tverderesi/tessellate/checkbox\";\n\n<div className=\"flex items-center gap-2\"><Checkbox id=\"sync-files\" name=\"syncFiles\" /><label htmlFor=\"sync-files\">Sync files</label></div>",
    "accessibility": "Associate a label, and reserve the mixed state for a partial selection.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/checkbox"
  },
  "shadcn/collapsible": {
    "name": "shadcn/collapsible",
    "summary": "Reveal or hide a disclosure region.",
    "importPath": "@tverderesi/tessellate/collapsible",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "open",
        "type": "boolean",
        "default": null
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Collapsible, CollapsibleTrigger, CollapsibleContent } from \"@tverderesi/tessellate/collapsible\";\n\n<Collapsible><CollapsibleTrigger>Related items</CollapsibleTrigger><CollapsibleContent>Research notes and meeting agenda.</CollapsibleContent></Collapsible>",
    "accessibility": "Name the trigger for the content it controls.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/collapsible"
  },
  "shadcn/combobox": {
    "name": "shadcn/combobox",
    "summary": "Let someone filter and choose one value with one options array.",
    "importPath": "@tverderesi/tessellate/combobox",
    "cssPath": "@tverderesi/tessellate/styles/combobox.css",
    "props": [
      {
        "name": "items",
        "type": "readonly (string | { value: string; label: string; disabled?: boolean })[]",
        "default": null
      },
      {
        "name": "label",
        "type": "string",
        "default": null
      },
      {
        "name": "placeholder",
        "type": "string",
        "default": null
      },
      {
        "name": "emptyText",
        "type": "ReactNode",
        "default": null
      },
      {
        "name": "value / defaultValue",
        "type": "string | null",
        "default": null
      },
      {
        "name": "onValueChange",
        "type": "(value: string | null) => void",
        "default": null
      },
      {
        "name": "clearable",
        "type": "boolean",
        "default": null
      },
      {
        "name": "triggerLabel / clearLabel",
        "type": "string",
        "default": null
      },
      {
        "name": "name",
        "type": "string",
        "default": null
      },
      {
        "name": "required / disabled",
        "type": "boolean",
        "default": null
      },
      {
        "name": "portalContainer",
        "type": "HTMLElement or ref",
        "default": null
      }
    ],
    "example": comboboxExample,
    "accessibility": "Give the input an accessible label distinct from its placeholder. Base UI owns option navigation and announced selection. Localize the clear and trigger labels when needed.",
    "styles": {
      "shadcn": "Compact input group and a portaled popover based on the official default example.",
      "daisyui": "Uses the DaisyUI v5 input size, field and box radii, and menu tokens.",
      "custom": "Set --ds-combobox-* tokens in the app; supply portalContainer if tokens are scoped."
    },
    "styleRule": "Import combobox.css once with the selected recipe. Use ComboboxRoot and the named parts for custom markup, groups or multiple selection.",
    "upstream": "https://ui.shadcn.com/docs/components/base/combobox"
  },
  "shadcn/command": {
    "name": "shadcn/command",
    "summary": "Search flat or grouped actions with icons, shortcut hints, disabled states, and an empty message. The compound API remains available for custom compositions.",
    "importPath": "@tverderesi/tessellate/command",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "items",
        "type": "readonly (CommandAction | CommandActionGroup)[]",
        "default": null
      },
      {
        "name": "placeholder",
        "type": "string",
        "default": "Type a command or search..."
      },
      {
        "name": "inputLabel",
        "type": "string (accessible input name)",
        "default": null
      },
      {
        "name": "emptyText",
        "type": "React.ReactNode",
        "default": "No results found."
      }
    ],
    "example": "import { Calculator, Calendar, CreditCard, Settings, Smile, User } from 'lucide-react';\nimport { CommandMenu as Command } from '@tverderesi/tessellate/command';\n\nexport function CommandDemo() {\n  return (\n    <Command\n      className=\"max-w-sm rounded-lg border\"\n      placeholder=\"Type a command or search...\"\n      inputLabel=\"Search commands\"\n      emptyText=\"No results found.\"\n      items={[\n        { group: 'Suggestions', items: [\n          { name: 'Calendar', icon: <Calendar aria-hidden /> },\n          { name: 'Search Emoji', icon: <Smile aria-hidden /> },\n          { name: 'Calculator', icon: <Calculator aria-hidden />, disabled: true },\n        ] },\n        { group: 'Settings', items: [\n          { name: 'Profile', icon: <User aria-hidden />, shortcut: '⌘P' },\n          { name: 'Billing', icon: <CreditCard aria-hidden />, shortcut: '⌘B' },\n          { name: 'Settings', icon: <Settings aria-hidden />, shortcut: '⌘S' },\n        ] },\n      ]}\n    />\n  );\n}",
    "accessibility": "Give the input an accessible name with inputLabel. Use unique action IDs when names repeat. Shortcut text is a hint, not a registered hotkey; provide the actual shortcut separately. In a dialog, preserve escape behavior and focus restoration.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/radix/command"
  },
  "shadcn/context-menu": {
    "name": "shadcn/context-menu",
    "summary": "Open a menu of contextual actions by pointer or keyboard gesture.",
    "importPath": "@tverderesi/tessellate/context-menu",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "ContextMenuItem.disabled",
        "type": "boolean",
        "default": null
      },
      {
        "name": "ContextMenuItem.onSelect",
        "type": "(event: Event) => void",
        "default": null
      }
    ],
    "example": "import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuLabel } from \"@tverderesi/tessellate/context-menu\";\n\n<ContextMenu><ContextMenuTrigger asChild><button type=\"button\" className=\"rounded-md border px-4 py-3\">Library context actions</button></ContextMenuTrigger><ContextMenuContent><ContextMenuLabel>Library actions</ContextMenuLabel><ContextMenuItem>Open</ContextMenuItem><ContextMenuItem>Copy title</ContextMenuItem></ContextMenuContent></ContextMenu>",
    "accessibility": "Provide an equivalent discoverable action for touch and keyboard users, and focusable targets.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/context-menu"
  },
  "shadcn/date-picker": {
    name: "shadcn/date-picker",
    summary: "Pick one calendar day through an outline Button, Popover and Calendar without wiring them individually.",
    importPath: "@tverderesi/tessellate/date-picker",
    cssPath: "@tverderesi/tessellate/styles/date-picker.css",
    props: [
      { name: "label", type: "string", default: null },
      { name: "placeholder", type: "string", default: "Pick a date" },
      { name: "value", type: 'YYYY-MM-DD or ""', default: null },
      { name: "onValueChange", type: "(next: string) => void", default: null },
      { name: "name", type: "string", default: null },
      { name: "clearLabel", type: "string", default: null },
      { name: "disabled", type: "boolean", default: false },
      { name: "locale", type: "DayPicker locale", default: null },
      { name: "calendar", type: "Calendar constraints, initial month, today and week start options", default: null },
    ],
    example: datePickerExample,
    accessibility: "Supply a meaningful label. Use the trigger, then arrow keys and Enter; Escape dismisses without changing the value. If clearing is permitted, supply a label that explains what clears.",
    styles: {
      shadcn: "Use the outlined Button and compact Calendar in a start-aligned Popover.",
      daisyui: "Use the DaisyUI button recipe, base surface and DayPicker selection colors.",
      custom: "Set --ds-date-picker-* and --ds-calendar-* tokens in scope of the portal as well as the trigger.",
    },
    styleRule: "Import button.css, calendar.css and date-picker.css. The app controls the civil value, date rules, reset and persistence. No timestamp or time zone is stored.",
    upstream: "https://ui.shadcn.com/docs/components/base/date-picker",
  },
  "shadcn/dialog": {
    "name": "shadcn/dialog",
    "summary": "Show a labelled modal with managed focus.",
    "importPath": "@tverderesi/tessellate/dialog",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "open",
        "type": "boolean",
        "default": null
      },
      {
        "name": "DialogContent.showCloseButton",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from \"@tverderesi/tessellate/dialog\";\nimport { Button } from \"@tverderesi/tessellate/button\";\n\n<Dialog><DialogTrigger asChild><Button>Edit title</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Edit title</DialogTitle><DialogDescription>Only this example changes.</DialogDescription></DialogHeader><label>Title <input defaultValue=\"Catalog\" /></label><DialogFooter><DialogClose>Done</DialogClose></DialogFooter></DialogContent></Dialog>",
    "accessibility": "Always supply a DialogTitle and describe the task; confirm destructive actions with an Alert Dialog.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Use the named Dialog* exports for the upstream styles and load the shadcn Tailwind bridge with your app tokens. Raw Radix names on the same path remain style-neutral; the import path alone does not apply CSS.",
    "upstream": "https://ui.shadcn.com/docs/components/dialog"
  },
  "shadcn/direction": {
    "name": "shadcn/direction",
    "summary": "Provide the reading direction for Radix controls.",
    "importPath": "@tverderesi/tessellate/direction",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "dir",
        "type": "ltr | rtl",
        "default": null
      }
    ],
    "example": "import { DirectionProvider, useDirection } from \"@tverderesi/tessellate/direction\";\n\nfunction DirectionExample() { const dir = useDirection(); return <span dir={dir}>Reading direction: {dir}</span>; }\n<DirectionProvider dir=\"rtl\"><DirectionExample /></DirectionProvider>",
    "accessibility": "Also set the corresponding DOM dir attribute on the relevant content; the provider only governs direction-aware controls.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/direction"
  },
  "shadcn/drawer": {
    "name": "shadcn/drawer",
    "summary": "Open a labelled drawer from an edge.",
    "importPath": "@tverderesi/tessellate/drawer",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "direction",
        "type": "top | right | bottom | left",
        "default": null
      },
      {
        "name": "open",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerClose } from \"@tverderesi/tessellate/drawer\";\n\n<Drawer><DrawerTrigger>Open preview drawer</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Preview drawer</DrawerTitle><DrawerDescription>Details for the fictional sample.</DrawerDescription></DrawerHeader><DrawerClose className=\"m-4\">Close preview</DrawerClose></DrawerContent></Drawer>",
    "accessibility": "Always supply a title and close action. Keep every gesture available through another control.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/drawer"
  },
  "shadcn/dropdown-menu": {
    "name": "shadcn/dropdown-menu",
    "summary": "Offer a keyboard-operable menu anchored to an existing control.",
    "importPath": "@tverderesi/tessellate/dropdown-menu",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "open",
        "type": "boolean",
        "default": null
      },
      {
        "name": "DropdownMenuItem.intent",
        "type": "default | destructive",
        "default": null
      }
    ],
    "example": "import { DropdownMenuRoot as DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuOption as DropdownMenuItem, DropdownMenuCheckboxItem } from \"@tverderesi/tessellate/dropdown-menu\";\n\n<DropdownMenu><DropdownMenuTrigger>File actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Open file</DropdownMenuItem><DropdownMenuItem>Rename file</DropdownMenuItem><DropdownMenuCheckboxItem checked>Show details</DropdownMenuCheckboxItem></DropdownMenuContent></DropdownMenu>",
    "accessibility": "Keep item names clear and use checkbox/radio items for selected menu settings.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/dropdown-menu"
  },
  "shadcn/empty": {
    "name": "shadcn/empty",
    "summary": "Give empty results a title, explanation and optional next action.",
    "importPath": "@tverderesi/tessellate/empty",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "EmptyMedia.intent",
        "type": "default | icon",
        "default": null
      }
    ],
    "example": "import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from \"@tverderesi/tessellate/empty\";\n\n<Empty><EmptyHeader><EmptyTitle>No drafts</EmptyTitle><EmptyDescription>Create a draft to get started.</EmptyDescription></EmptyHeader></Empty>",
    "accessibility": "Use clear text and a named control for any next action.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/empty"
  },
  "shadcn/field": {
    "name": "shadcn/field",
    "summary": "Compose labels, inputs, descriptions and errors.",
    "importPath": "@tverderesi/tessellate/field",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "orientation",
        "type": "vertical | horizontal | responsive",
        "default": null
      }
    ],
    "example": "import { FieldLayout as Field, FieldLabel, FieldDescription, FieldError } from \"@tverderesi/tessellate/field\";\n\n<Field data-invalid><FieldLabel htmlFor=\"demo-field\">Email address</FieldLabel><input id=\"demo-field\" aria-invalid=\"true\" aria-describedby=\"demo-field-help demo-field-error\" /><FieldDescription id=\"demo-field-help\">Use a work email.</FieldDescription><FieldError id=\"demo-field-error\">Enter a valid address.</FieldError></Field>",
    "accessibility": "Connect the label and any description/error IDs to the native control; the composition does not infer relationships.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/field"
  },
  "shadcn/hover-card": {
    "name": "shadcn/hover-card",
    "summary": "Preview supplementary content on pointer hover.",
    "importPath": "@tverderesi/tessellate/hover-card",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "openDelay",
        "type": "number",
        "default": null
      },
      {
        "name": "closeDelay",
        "type": "number",
        "default": null
      }
    ],
    "example": "import { HoverCard, HoverCardTrigger, HoverCardContent } from \"@tverderesi/tessellate/hover-card\";\n\n<HoverCard><HoverCardTrigger asChild><a href=\"#person\">About Ada</a></HoverCardTrigger><HoverCardContent>Fictional example profile</HoverCardContent></HoverCard>",
    "accessibility": "Don\u2019t put essential information or actions only in the card; it is supplementary to a usable trigger.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/hover-card"
  },
  "shadcn/input": {
    "name": "shadcn/input",
    "summary": "Render a styled native input.",
    "importPath": "@tverderesi/tessellate/input",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "type",
        "type": "native input type",
        "default": null
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": null
      },
      {
        "name": "aria-invalid",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { StyledInput as Input } from \"@tverderesi/tessellate/input\";\n\n<label>Work email <Input type=\"email\" name=\"email\" /></label>",
    "accessibility": "Associate a visible label; use aria-invalid and referenced help when validation fails.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/input"
  },
  "shadcn/input-group": {
    "name": "shadcn/input-group",
    "summary": "Compose a text field with complementary actions or labels.",
    "importPath": "@tverderesi/tessellate/input-group",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "InputGroupAddon.align",
        "type": "inline-start | inline-end | block-start | block-end",
        "default": null
      }
    ],
    "example": "import { InputGroup, InputGroupAddon, InputGroupText, InputGroupInput } from \"@tverderesi/tessellate/input-group\";\n\n<InputGroup><InputGroupInput name=\"amount\" aria-label=\"Amount in dollars\" inputMode=\"decimal\" /><InputGroupAddon><InputGroupText>USD</InputGroupText></InputGroupAddon></InputGroup>",
    "accessibility": "Give the control its own accessible label; a decorative addon should not be the only indication of meaning.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/input-group"
  },
  "shadcn/input-otp": {
    "name": "shadcn/input-otp",
    "summary": "Enter a one-time code as one labelled field.",
    "importPath": "@tverderesi/tessellate/input-otp",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "maxLength",
        "type": "number",
        "default": null
      },
      {
        "name": "value",
        "type": "string",
        "default": null
      }
    ],
    "example": "import { InputOTP, InputOTPGroup, InputOTPSlot } from \"@tverderesi/tessellate/input-otp\";\n\n<InputOTP aria-label=\"Verification code\" maxLength={6}><InputOTPGroup>{Array.from({length: 6}, (_, index) => <InputOTPSlot key={index} index={index} />)}</InputOTPGroup></InputOTP>",
    "accessibility": "Give the single input a name and allow pasting the whole code. Do not force users to tab through six fields.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/input-otp"
  },
  "shadcn/item": {
    "name": "shadcn/item",
    "summary": "Present a reusable list item or action summary.",
    "importPath": "@tverderesi/tessellate/item",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "intent",
        "type": "default | outline | muted",
        "default": null
      },
      {
        "name": "size",
        "type": "default | sm",
        "default": null
      },
      {
        "name": "asChild",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Item, ItemContent, ItemTitle, ItemDescription } from \"@tverderesi/tessellate/item\";\n\n<Item intent=\"outline\"><ItemContent><ItemTitle>Project brief</ItemTitle><ItemDescription>Reviewed yesterday</ItemDescription></ItemContent></Item>",
    "accessibility": "Non-interactive items should not be focusable; asChild needs a valid named control.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/item"
  },
  "shadcn/kbd": {
    "name": "shadcn/kbd",
    "summary": "Represent keyboard keys in UI instructions.",
    "importPath": "@tverderesi/tessellate/kbd",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [],
    "example": "import { Kbd, KbdGroup } from \"@tverderesi/tessellate/kbd\";\n\n<KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>",
    "accessibility": "Write shortcuts as text in addition to visually separated keycaps where helpful.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/kbd"
  },
  "shadcn/label": {
    "name": "shadcn/label",
    "summary": "Associate visible text with a form control.",
    "importPath": "@tverderesi/tessellate/label",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "htmlFor",
        "type": "string",
        "default": null
      }
    ],
    "example": "import { StyledLabel as Label } from \"@tverderesi/tessellate/label\";\n\n<div><Label htmlFor=\"work-name\">Name</Label><input id=\"work-name\" /></div>",
    "accessibility": "Set htmlFor to the unique input ID, or nest the input.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/label"
  },
  "shadcn/marker": {
    "name": "shadcn/marker",
    "summary": "Highlight short inline markers.",
    "importPath": "@tverderesi/tessellate/marker",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "asChild",
        "type": "boolean",
        "default": null
      },
      {
        "name": "className",
        "type": "string",
        "default": null
      }
    ],
    "example": "import { Marker, MarkerContent } from \"@tverderesi/tessellate/marker\";\n\n<div className=\"flex items-center gap-2\"><Marker><MarkerContent>New</MarkerContent></Marker><Marker><MarkerContent>Review</MarkerContent></Marker></div>",
    "accessibility": "Use text or another noncolor cue to make status clear.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/marker"
  },
  "shadcn/menubar": {
    "name": "shadcn/menubar",
    "summary": "Present a desktop-style row of application menus.",
    "importPath": "@tverderesi/tessellate/menubar",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "loop",
        "type": "boolean",
        "default": null
      },
      {
        "name": "value",
        "type": "string",
        "default": null
      }
    ],
    "example": "import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from \"@tverderesi/tessellate/menubar\";\n\n<Menubar><MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New file</MenubarItem><MenubarItem>Open file</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>View</MenubarTrigger><MenubarContent><MenubarItem>List view</MenubarItem></MenubarContent></MenubarMenu></Menubar>",
    "accessibility": "Use native keyboard menu behavior and give each menu/item a clear name.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/menubar"
  },
  "shadcn/message": {
    "name": "shadcn/message",
    "summary": "Present messages with author, body, and supporting details.",
    "importPath": "@tverderesi/tessellate/message",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "align",
        "type": "start | end",
        "default": null
      }
    ],
    "example": "import { MessageGroup, Message, MessageAvatar, MessageHeader, MessageContent, MessageFooter } from \"@tverderesi/tessellate/message\";\n\n<MessageGroup><Message><MessageAvatar aria-hidden=\"true\">AD</MessageAvatar><MessageContent><MessageHeader>Ada</MessageHeader><p>The draft is ready.</p><MessageFooter>10:15</MessageFooter></MessageContent></Message></MessageGroup>",
    "accessibility": "Render each author in text; app state owns ordering and announcements.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/message"
  },
  "shadcn/native-select": {
    "name": "shadcn/native-select",
    "summary": "Style a browser-native select and its options.",
    "importPath": "@tverderesi/tessellate/native-select",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "size",
        "type": "default | sm",
        "default": null
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { NativeSelect, NativeSelectOption } from \"@tverderesi/tessellate/native-select\";\n\n<label>Sort by <NativeSelect defaultValue=\"title\"><NativeSelectOption value=\"title\">Title</NativeSelectOption><NativeSelectOption value=\"date\">Date added</NativeSelectOption></NativeSelect></label>",
    "accessibility": "Provide a visible label and unique values.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/native-select"
  },
  "shadcn/navigation-menu": {
    "name": "shadcn/navigation-menu",
    "summary": "Organize destination links with optional sections.",
    "importPath": "@tverderesi/tessellate/navigation-menu",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "viewport",
        "type": "boolean",
        "default": null
      },
      {
        "name": "delayDuration",
        "type": "number",
        "default": null
      }
    ],
    "example": "import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from \"@tverderesi/tessellate/navigation-menu\";\n\n<NavigationMenu aria-label=\"Example navigation\"><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger>Library</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuLink href=\"#recent\">Recent files</NavigationMenuLink></NavigationMenuContent></NavigationMenuItem></NavigationMenuList></NavigationMenu>",
    "accessibility": "Use genuine links for destinations and avoid mixing application action-menu semantics with navigation.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/navigation-menu"
  },
  "shadcn/pagination": {
    "name": "shadcn/pagination",
    "summary": "Compose pagination from links and a labelled navigation region.",
    "importPath": "@tverderesi/tessellate/pagination",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "PaginationLink.isActive",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { PaginationNav as Pagination, PaginationContent, PaginationItem, PaginationLink } from \"@tverderesi/tessellate/pagination\";\n\n<Pagination aria-label=\"Documents pages\"><PaginationContent><PaginationItem><PaginationLink href=\"#page-1\" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href=\"#page-2\">2</PaginationLink></PaginationItem></PaginationContent></Pagination>",
    "accessibility": "Identify the current page and let the caller own boundaries, addresses, and data loading.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/pagination"
  },
  "shadcn/popover": {
    "name": "shadcn/popover",
    "summary": "Display a floating interactive surface anchored to a trigger.",
    "importPath": "@tverderesi/tessellate/popover",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "open",
        "type": "boolean",
        "default": null
      },
      {
        "name": "modal",
        "type": "boolean",
        "default": null
      },
      {
        "name": "PopoverContent.align",
        "type": "start | center | end",
        "default": null
      }
    ],
    "example": "import { Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription } from \"@tverderesi/tessellate/popover\";\n\n<Popover><PopoverTrigger>Filter documents</PopoverTrigger><PopoverContent><PopoverHeader><PopoverTitle>Filter documents</PopoverTitle><PopoverDescription>Choose what to show.</PopoverDescription></PopoverHeader><label>Filter <input /></label></PopoverContent></Popover>",
    "accessibility": "Name the trigger and contents; use controlled focus where appropriate, and keep Escape dismissal available.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/popover"
  },
  "shadcn/progress": {
    "name": "shadcn/progress",
    "summary": "Show progress with a styled Radix indicator.",
    "importPath": "@tverderesi/tessellate/progress",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "value",
        "type": "number | null",
        "default": null
      }
    ],
    "example": "import { ProgressBar as Progress } from \"@tverderesi/tessellate/progress\";\n\n<Progress value={45} aria-label=\"Sync progress\" />",
    "accessibility": "Give the bar a label and omit a numeric value when progress cannot be measured.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/progress"
  },
  "shadcn/radio-group": {
    "name": "shadcn/radio-group",
    "summary": "Select one option in a keyboard-navigable group.",
    "importPath": "@tverderesi/tessellate/radio-group",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "value",
        "type": "string",
        "default": null
      },
      {
        "name": "defaultValue",
        "type": "string",
        "default": null
      },
      {
        "name": "orientation",
        "type": "horizontal | vertical",
        "default": null
      }
    ],
    "example": "import { RadioGroup, RadioGroupItem } from \"@tverderesi/tessellate/radio-group\";\n\n<RadioGroup aria-label=\"Delivery frequency\" defaultValue=\"weekly\"><label><RadioGroupItem value=\"weekly\" /> Weekly</label><label><RadioGroupItem value=\"monthly\" /> Monthly</label></RadioGroup>",
    "accessibility": "Name the group and give every option a clear label.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/radio-group"
  },
  "shadcn/resizable": {
    "name": "shadcn/resizable",
    "summary": "Allow two adjacent panes to change size.",
    "importPath": "@tverderesi/tessellate/resizable",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "ResizablePanel.minSize",
        "type": "string | number",
        "default": null
      },
      {
        "name": "ResizableHandle.withHandle",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from \"@tverderesi/tessellate/resizable\";\n\n<ResizablePanelGroup className=\"min-h-28 rounded-md border\" orientation=\"horizontal\"><ResizablePanel defaultSize=\"45%\" minSize=\"20%\" className=\"p-3\">Sidebar</ResizablePanel><ResizableHandle aria-label=\"Resize sidebar\" withHandle /><ResizablePanel defaultSize=\"55%\" className=\"p-3\">Details</ResizablePanel></ResizablePanelGroup>",
    "accessibility": "Label the keyboard-operable separator and provide practical minimum sizes.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/resizable"
  },
  "shadcn/scroll-area": {
    "name": "shadcn/scroll-area",
    "summary": "Provide a contained native-scroll viewport with optional custom scrollbars.",
    "importPath": "@tverderesi/tessellate/scroll-area",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "type",
        "type": "auto | always | scroll | hover",
        "default": null
      }
    ],
    "example": "import { ScrollArea } from \"@tverderesi/tessellate/scroll-area\";\n\n<ScrollArea className=\"h-24 w-48 rounded-md border\"><div className=\"p-3\">{Array.from({length: 12}, (_, i) => <p key={i}>Document {i + 1}</p>)}</div></ScrollArea>",
    "accessibility": "Preserve keyboard access to scrollable content and avoid obscuring focus indicators with clipping.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/scroll-area"
  },
  "shadcn/select": {
    "name": "shadcn/select",
    "summary": "Open an accessible single-select popup.",
    "importPath": "@tverderesi/tessellate/select",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "SelectTrigger.size",
        "type": "default | sm",
        "default": null
      },
      {
        "name": "defaultValue",
        "type": "string",
        "default": null
      }
    ],
    "example": "import { SelectRoot as Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from \"@tverderesi/tessellate/select\";\n\n<Select defaultValue=\"title\"><SelectTrigger aria-label=\"Sort documents\"><SelectValue /></SelectTrigger><SelectContent><SelectItem value=\"title\">Title</SelectItem><SelectItem value=\"date\">Date added</SelectItem></SelectContent></Select>",
    "accessibility": "Label the trigger and give options distinct values. Apply theme tokens to the document or a portal container.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/select"
  },
  "shadcn/separator": {
    "name": "shadcn/separator",
    "summary": "Visually or semantically divide groups.",
    "importPath": "@tverderesi/tessellate/separator",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "orientation",
        "type": "horizontal | vertical",
        "default": null
      },
      {
        "name": "decorative",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Separator } from \"@tverderesi/tessellate/separator\";\n\n<div><p>Draft</p><Separator decorative={false} /><p>Published</p></div>",
    "accessibility": "Keep decorative dividers out of the accessibility tree; expose meaningful ones as separators.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/separator"
  },
  "shadcn/sheet": {
    "name": "shadcn/sheet",
    "summary": "Show a labelled modal panel attached to an edge.",
    "importPath": "@tverderesi/tessellate/sheet",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "SheetContent.side",
        "type": "top | right | bottom | left",
        "default": null
      },
      {
        "name": "open",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetClose } from \"@tverderesi/tessellate/sheet\";\n\n<Sheet><SheetTrigger>Open inspector</SheetTrigger><SheetContent side=\"right\"><SheetHeader><SheetTitle>Inspector</SheetTitle><SheetDescription>Details for the selected item.</SheetDescription></SheetHeader><SheetClose>Return to library</SheetClose></SheetContent></Sheet>",
    "accessibility": "Supply a title and clear dismissal action. Do not use this modal for a permanently docked inspector.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/sheet"
  },
  "shadcn/skeleton": {
    "name": "shadcn/skeleton",
    "summary": "Render a visual placeholder while content loads.",
    "importPath": "@tverderesi/tessellate/skeleton",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [],
    "example": "import { Skeleton } from \"@tverderesi/tessellate/skeleton\";\n\n<div role=\"status\" aria-label=\"Loading library\"><Skeleton className=\"h-6 w-32\" /></div>",
    "accessibility": "Skeletons are decorative; announce loading on one surrounding status container when appropriate.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/skeleton"
  },
  "shadcn/slider": {
    "name": "shadcn/slider",
    "summary": "Adjust one or more values over a bounded range.",
    "importPath": "@tverderesi/tessellate/slider",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "defaultValue",
        "type": "number[]",
        "default": null
      },
      {
        "name": "min",
        "type": "number",
        "default": null
      },
      {
        "name": "max",
        "type": "number",
        "default": null
      },
      {
        "name": "step",
        "type": "number",
        "default": null
      }
    ],
    "example": "import { Slider } from \"@tverderesi/tessellate/slider\";\n\n<Slider aria-label=\"Volume\" defaultValue={[40]} min={0} max={100} step={5} />",
    "accessibility": "Name a single thumb with aria-label or aria-labelledby; pass one thumbLabels entry per thumb for a range.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/slider"
  },
  "shadcn/spinner": {
    "name": "shadcn/spinner",
    "summary": "Indicate in-progress work.",
    "importPath": "@tverderesi/tessellate/spinner",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "aria-label",
        "type": "string",
        "default": null
      }
    ],
    "example": "import { Spinner } from \"@tverderesi/tessellate/spinner\";\n\n<Spinner aria-label=\"Uploading\" />",
    "accessibility": "Give the status an action-specific aria-label and avoid duplicate loading announcements.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/spinner"
  },
  "shadcn/switch": {
    "name": "shadcn/switch",
    "summary": "Toggle a boolean setting.",
    "importPath": "@tverderesi/tessellate/switch",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "size",
        "type": "default | sm",
        "default": null
      },
      {
        "name": "checked",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Switch } from \"@tverderesi/tessellate/switch\";\n\n<div className=\"flex items-center gap-2\"><Switch id=\"notifications\" /><label htmlFor=\"notifications\">Notifications</label></div>",
    "accessibility": "Provide a stable label that does not change when switched on or off.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/switch"
  },
  "shadcn/table": {
    "name": "shadcn/table",
    "summary": "Render a native data table with a scrolling wrapper.",
    "importPath": "@tverderesi/tessellate/table",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [],
    "example": "import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableCaption } from \"@tverderesi/tessellate/table\";\n\n<Table><TableCaption>Documents</TableCaption><TableHeader><TableRow><TableHead scope=\"col\">Title</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Plan</TableCell></TableRow></TableBody></Table>",
    "accessibility": "Use a meaningful caption and scope on headers. This does not add sorting or grid keyboard behavior.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/table"
  },
  "shadcn/tabs": {
    "name": "shadcn/tabs",
    "summary": "Switch between related panels with keyboard navigation.",
    "importPath": "@tverderesi/tessellate/tabs",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "TabsList.intent",
        "type": "default | line",
        "default": null
      },
      {
        "name": "orientation",
        "type": "horizontal | vertical",
        "default": null
      }
    ],
    "example": "import { Tabs, TabsList, TabsTrigger, TabsContent } from \"@tverderesi/tessellate/tabs\";\n\n<Tabs defaultValue=\"details\"><TabsList aria-label=\"Project sections\" intent=\"line\"><TabsTrigger value=\"details\">Details</TabsTrigger><TabsTrigger value=\"activity\">Activity</TabsTrigger></TabsList><TabsContent value=\"details\">Project notes</TabsContent><TabsContent value=\"activity\">Recent edits</TabsContent></Tabs>",
    "accessibility": "Give the tab list a label and use unique paired trigger/panel values.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Use the named Tabs* exports for the upstream styles and load the shadcn Tailwind bridge with your app tokens. Raw Radix names on the same path remain style-neutral; the import path alone does not apply CSS.",
    "upstream": "https://ui.shadcn.com/docs/components/tabs"
  },
  "shadcn/textarea": {
    "name": "shadcn/textarea",
    "summary": "Render a styled native multiline field.",
    "importPath": "@tverderesi/tessellate/textarea",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "rows",
        "type": "number",
        "default": null
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": null
      },
      {
        "name": "aria-invalid",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { StyledTextarea as Textarea } from \"@tverderesi/tessellate/textarea\";\n\n<label>Notes <Textarea name=\"notes\" defaultValue=\"First line\" /></label>",
    "accessibility": "Provide a visible associated label; describe limits and errors when appropriate.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/textarea"
  },
  "shadcn/toggle": {
    "name": "shadcn/toggle",
    "summary": "Toggle a pressed state on a named button.",
    "importPath": "@tverderesi/tessellate/toggle",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "intent",
        "type": "default | outline",
        "default": null
      },
      {
        "name": "size",
        "type": "default | sm | lg",
        "default": null
      },
      {
        "name": "pressed",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Toggle } from \"@tverderesi/tessellate/toggle\";\n\n<Toggle intent=\"outline\" aria-label=\"Bold text\">Bold</Toggle>",
    "accessibility": "Keep its accessible name stable and use aria-pressed rather than relabeling the button.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/toggle"
  },
  "shadcn/toggle-group": {
    "name": "shadcn/toggle-group",
    "summary": "Group related toggle buttons with roving focus.",
    "importPath": "@tverderesi/tessellate/toggle-group",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "type",
        "type": "single | multiple",
        "default": null
      },
      {
        "name": "orientation",
        "type": "horizontal | vertical",
        "default": null
      },
      {
        "name": "intent",
        "type": "default | outline",
        "default": null
      }
    ],
    "example": "import { ToggleGroup, ToggleGroupItem } from \"@tverderesi/tessellate/toggle-group\";\n\n<ToggleGroup type=\"single\" defaultValue=\"grid\" aria-label=\"View mode\"><ToggleGroupItem value=\"grid\" aria-label=\"Grid view\">Grid</ToggleGroupItem><ToggleGroupItem value=\"list\" aria-label=\"List view\">List</ToggleGroupItem></ToggleGroup>",
    "accessibility": "Name the group and each icon-only control; do not confuse pressed states with tabs.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/toggle-group"
  },
  "shadcn/tooltip": {
    "name": "shadcn/tooltip",
    "summary": "Provide a brief accessible description on hover or focus.",
    "importPath": "@tverderesi/tessellate/tooltip",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "TooltipProvider.delayDuration",
        "type": "number",
        "default": null
      },
      {
        "name": "TooltipContent.side",
        "type": "top | right | bottom | left",
        "default": null
      }
    ],
    "example": "import { TooltipRoot as Tooltip, TooltipPrimitiveProvider as TooltipProvider, TooltipTrigger, TooltipContent } from \"@tverderesi/tessellate/tooltip\";\n\n<TooltipProvider delayDuration={0}><Tooltip><TooltipTrigger>Keyboard help</TooltipTrigger><TooltipContent>Press Ctrl+K to find commands.</TooltipContent></Tooltip></TooltipProvider>",
    "accessibility": "Keep important copy available without hover, and do not put interactive controls in tooltip contents.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/tooltip"
  },
  "shadcn/typography": {
    "name": "shadcn/typography",
    "summary": "Give semantic article, docs, or rendered Markdown content a shared reading rhythm without styling the rest of the app.",
    "importPath": "@tverderesi/tessellate/typography",
    "cssPath": "@tverderesi/tessellate/styles/typography.css",
    "props": [
      { "name": "as", "type": "article | section | div", "default": "article" },
      { "name": "density", "type": "comfortable | compact", "default": "comfortable" }
    ],
    "example": typographyExample,
    "accessibility": "Keep native headings, lists, table headers and links. Maintain heading order and label any horizontal scroll area.",
    "styles": {
      "shadcn": "Pinned Typeset block rhythm and app-owned semantic color tokens.",
      "daisyui": "Base-content ink, base surfaces and the active theme’s shape.",
      "custom": "Inherit the app font or set --typeset-* rhythm and --ds-typography-* palette variables on the wrapper."
    },
    "styleRule": "Scope this opt-in recipe to prose. Use data-not-typeset on embedded controls; the app owns measure and sanitizes HTML before rendering.",
    "upstream": "https://ui.shadcn.com/docs/typeset"
  },

};
