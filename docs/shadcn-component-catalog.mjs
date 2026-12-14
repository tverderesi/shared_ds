export const shadcnComponents = {
  "shadcn/accordion": {
    "name": "shadcn/accordion",
    "summary": "Keyboard-collapsible sections.",
    "importPath": "@tverderesi/tessellate/shadcn/accordion",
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
    "example": "import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from \"@tverderesi/tessellate/shadcn/accordion\";\n\n<Accordion type=\"single\" collapsible><AccordionItem value=\"project\"><AccordionTrigger>Project details</AccordionTrigger><AccordionContent>Includes two milestones.</AccordionContent></AccordionItem><AccordionItem value=\"archive\"><AccordionTrigger>Archive policy</AccordionTrigger><AccordionContent>Kept for one month.</AccordionContent></AccordionItem></Accordion>",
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
    "importPath": "@tverderesi/tessellate/shadcn/alert",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "variant",
        "type": "default | destructive",
        "default": null
      }
    ],
    "example": "import { Alert, AlertTitle, AlertDescription } from \"@tverderesi/tessellate/shadcn/alert\";\n\n<Alert><AlertTitle>Changes saved</AlertTitle><AlertDescription>Your draft is up to date.</AlertDescription></Alert>",
    "accessibility": "Reserve alert announcements for significant content; do not rely on the destructive color alone.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/alert"
  },
  "shadcn/aspect-ratio": {
    "name": "shadcn/aspect-ratio",
    "summary": "Keep media or another element at a fixed aspect ratio.",
    "importPath": "@tverderesi/tessellate/shadcn/aspect-ratio",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "ratio",
        "type": "number",
        "default": null
      }
    ],
    "example": "import { AspectRatio } from \"@tverderesi/tessellate/shadcn/aspect-ratio\";\n\n<AspectRatio ratio={16 / 9}><div style={{background: \"var(--muted)\", height: \"100%\"}}>16:9 media</div></AspectRatio>",
    "accessibility": "Images still need an appropriate alt attribute; this wrapper does not describe them.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/aspect-ratio"
  },
  "shadcn/avatar": {
    "name": "shadcn/avatar",
    "summary": "Show a person or identity image with initials as fallback.",
    "importPath": "@tverderesi/tessellate/shadcn/avatar",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "delayMs",
        "type": "number on AvatarFallback",
        "default": null
      }
    ],
    "example": "import { Avatar, AvatarFallback } from \"@tverderesi/tessellate/shadcn/avatar\";\n\n<Avatar><AvatarFallback>AL</AvatarFallback></Avatar>",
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
    "importPath": "@tverderesi/tessellate/shadcn/badge",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "variant",
        "type": "default | secondary | destructive | outline | ghost | link",
        "default": null
      },
      {
        "name": "asChild",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Badge } from \"@tverderesi/tessellate/shadcn/badge\";\n\n<Badge variant=\"secondary\">In review</Badge>",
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
    "importPath": "@tverderesi/tessellate/shadcn/breadcrumb",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "BreadcrumbLink.asChild",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from \"@tverderesi/tessellate/shadcn/breadcrumb\";\n\n<Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href=\"#library\">Library</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Recent</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>",
    "accessibility": "Keep one current page and real links for ancestors. Decorative separators should not receive focus.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/breadcrumb"
  },
  "shadcn/button": {
    "name": "shadcn/button",
    "summary": "Render a native action or compose an existing link/control.",
    "importPath": "@tverderesi/tessellate/shadcn/button",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "variant",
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
    "example": "import { Button } from \"@tverderesi/tessellate/shadcn/button\";\n\n<Button variant=\"outline\">Save draft</Button>",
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
    "importPath": "@tverderesi/tessellate/shadcn/button-group",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "orientation",
        "type": "horizontal | vertical",
        "default": null
      }
    ],
    "example": "import { ButtonGroup, ButtonGroupText, ButtonGroupSeparator } from \"@tverderesi/tessellate/shadcn/button-group\";\n\n<ButtonGroup aria-label=\"Export formats\"><ButtonGroupText>Export</ButtonGroupText><ButtonGroupSeparator /><button type=\"button\">CSV</button><button type=\"button\">JSON</button></ButtonGroup>",
    "accessibility": "Provide a group label; this group does not implement toolbar roving focus.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/button-group"
  },
  "shadcn/card": {
    "name": "shadcn/card",
    "summary": "Organize related content with header, body, optional action and footer.",
    "importPath": "@tverderesi/tessellate/shadcn/card",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [],
    "example": "import { Card, CardHeader, CardTitle, CardDescription, CardContent } from \"@tverderesi/tessellate/shadcn/card\";\n\n<Card><CardHeader><CardTitle>Project notes</CardTitle><CardDescription>Updated today</CardDescription></CardHeader><CardContent>Three comments</CardContent></Card>",
    "accessibility": "Cards do not create interactions; use a real heading and a named link or button as needed.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/card"
  },
  "shadcn/checkbox": {
    "name": "shadcn/checkbox",
    "summary": "Radix-styled three-state checkbox.",
    "importPath": "@tverderesi/tessellate/shadcn/checkbox",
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
    "example": "import { Checkbox } from \"@tverderesi/tessellate/shadcn/checkbox\";\n\n<div className=\"flex items-center gap-2\"><Checkbox id=\"sync-files\" name=\"syncFiles\" /><label htmlFor=\"sync-files\">Sync files</label></div>",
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
    "importPath": "@tverderesi/tessellate/shadcn/collapsible",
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
    "example": "import { Collapsible, CollapsibleTrigger, CollapsibleContent } from \"@tverderesi/tessellate/shadcn/collapsible\";\n\n<Collapsible><CollapsibleTrigger>Related items</CollapsibleTrigger><CollapsibleContent>Research notes and meeting agenda.</CollapsibleContent></Collapsible>",
    "accessibility": "Name the trigger for the content it controls.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/collapsible"
  },
  "shadcn/direction": {
    "name": "shadcn/direction",
    "summary": "Provide the reading direction for Radix controls.",
    "importPath": "@tverderesi/tessellate/shadcn/direction",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "dir",
        "type": "ltr | rtl",
        "default": null
      }
    ],
    "example": "import { DirectionProvider, useDirection } from \"@tverderesi/tessellate/shadcn/direction\";\n\nfunction DirectionExample() { const dir = useDirection(); return <span dir={dir}>Reading direction: {dir}</span>; }\n<DirectionProvider dir=\"rtl\"><DirectionExample /></DirectionProvider>",
    "accessibility": "Also set the corresponding DOM dir attribute on the relevant content; the provider only governs direction-aware controls.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/direction"
  },
  "shadcn/empty": {
    "name": "shadcn/empty",
    "summary": "Give empty results a title, explanation and optional next action.",
    "importPath": "@tverderesi/tessellate/shadcn/empty",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "EmptyMedia.variant",
        "type": "default | icon",
        "default": null
      }
    ],
    "example": "import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from \"@tverderesi/tessellate/shadcn/empty\";\n\n<Empty><EmptyHeader><EmptyTitle>No drafts</EmptyTitle><EmptyDescription>Create a draft to get started.</EmptyDescription></EmptyHeader></Empty>",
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
    "importPath": "@tverderesi/tessellate/shadcn/field",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "orientation",
        "type": "vertical | horizontal | responsive",
        "default": null
      }
    ],
    "example": "import { Field, FieldLabel, FieldDescription, FieldError } from \"@tverderesi/tessellate/shadcn/field\";\n\n<Field data-invalid><FieldLabel htmlFor=\"demo-field\">Email address</FieldLabel><input id=\"demo-field\" aria-invalid=\"true\" aria-describedby=\"demo-field-help demo-field-error\" /><FieldDescription id=\"demo-field-help\">Use a work email.</FieldDescription><FieldError id=\"demo-field-error\">Enter a valid address.</FieldError></Field>",
    "accessibility": "Connect the label and any description/error IDs to the native control; the composition does not infer relationships.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/field"
  },
  "shadcn/input": {
    "name": "shadcn/input",
    "summary": "Render a styled native input.",
    "importPath": "@tverderesi/tessellate/shadcn/input",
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
    "example": "import { Input } from \"@tverderesi/tessellate/shadcn/input\";\n\n<label>Work email <Input type=\"email\" name=\"email\" /></label>",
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
    "importPath": "@tverderesi/tessellate/shadcn/input-group",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "InputGroupAddon.align",
        "type": "inline-start | inline-end | block-start | block-end",
        "default": null
      }
    ],
    "example": "import { InputGroup, InputGroupAddon, InputGroupText, InputGroupInput } from \"@tverderesi/tessellate/shadcn/input-group\";\n\n<InputGroup><InputGroupInput name=\"amount\" aria-label=\"Amount in dollars\" inputMode=\"decimal\" /><InputGroupAddon><InputGroupText>USD</InputGroupText></InputGroupAddon></InputGroup>",
    "accessibility": "Give the control its own accessible label; a decorative addon should not be the only indication of meaning.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/input-group"
  },
  "shadcn/item": {
    "name": "shadcn/item",
    "summary": "Present a reusable list item or action summary.",
    "importPath": "@tverderesi/tessellate/shadcn/item",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "variant",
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
    "example": "import { Item, ItemContent, ItemTitle, ItemDescription } from \"@tverderesi/tessellate/shadcn/item\";\n\n<Item variant=\"outline\"><ItemContent><ItemTitle>Project brief</ItemTitle><ItemDescription>Reviewed yesterday</ItemDescription></ItemContent></Item>",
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
    "importPath": "@tverderesi/tessellate/shadcn/kbd",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [],
    "example": "import { Kbd, KbdGroup } from \"@tverderesi/tessellate/shadcn/kbd\";\n\n<KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>",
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
    "importPath": "@tverderesi/tessellate/shadcn/label",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "htmlFor",
        "type": "string",
        "default": null
      }
    ],
    "example": "import { Label } from \"@tverderesi/tessellate/shadcn/label\";\n\n<div><Label htmlFor=\"work-name\">Name</Label><input id=\"work-name\" /></div>",
    "accessibility": "Set htmlFor to the unique input ID, or nest the input.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/label"
  },
  "shadcn/native-select": {
    "name": "shadcn/native-select",
    "summary": "Style a browser-native select and its options.",
    "importPath": "@tverderesi/tessellate/shadcn/native-select",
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
    "example": "import { NativeSelect, NativeSelectOption } from \"@tverderesi/tessellate/shadcn/native-select\";\n\n<label>Sort by <NativeSelect defaultValue=\"title\"><NativeSelectOption value=\"title\">Title</NativeSelectOption><NativeSelectOption value=\"date\">Date added</NativeSelectOption></NativeSelect></label>",
    "accessibility": "Provide a visible label and unique values.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/native-select"
  },
  "shadcn/pagination": {
    "name": "shadcn/pagination",
    "summary": "Compose pagination from links and a labelled navigation region.",
    "importPath": "@tverderesi/tessellate/shadcn/pagination",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "PaginationLink.isActive",
        "type": "boolean",
        "default": null
      }
    ],
    "example": "import { Pagination, PaginationContent, PaginationItem, PaginationLink } from \"@tverderesi/tessellate/shadcn/pagination\";\n\n<Pagination aria-label=\"Documents pages\"><PaginationContent><PaginationItem><PaginationLink href=\"#page-1\" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href=\"#page-2\">2</PaginationLink></PaginationItem></PaginationContent></Pagination>",
    "accessibility": "Identify the current page and let the caller own boundaries, addresses, and data loading.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/pagination"
  },
  "shadcn/progress": {
    "name": "shadcn/progress",
    "summary": "Show progress with a styled Radix indicator.",
    "importPath": "@tverderesi/tessellate/shadcn/progress",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "value",
        "type": "number | null",
        "default": null
      }
    ],
    "example": "import { Progress } from \"@tverderesi/tessellate/shadcn/progress\";\n\n<Progress value={45} aria-label=\"Sync progress\" />",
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
    "importPath": "@tverderesi/tessellate/shadcn/radio-group",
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
    "example": "import { RadioGroup, RadioGroupItem } from \"@tverderesi/tessellate/shadcn/radio-group\";\n\n<RadioGroup aria-label=\"Delivery frequency\" defaultValue=\"weekly\"><label><RadioGroupItem value=\"weekly\" /> Weekly</label><label><RadioGroupItem value=\"monthly\" /> Monthly</label></RadioGroup>",
    "accessibility": "Name the group and give every option a clear label.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/radio-group"
  },
  "shadcn/select": {
    "name": "shadcn/select",
    "summary": "Open an accessible single-select popup.",
    "importPath": "@tverderesi/tessellate/shadcn/select",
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
    "example": "import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from \"@tverderesi/tessellate/shadcn/select\";\n\n<Select defaultValue=\"title\"><SelectTrigger aria-label=\"Sort documents\"><SelectValue /></SelectTrigger><SelectContent><SelectItem value=\"title\">Title</SelectItem><SelectItem value=\"date\">Date added</SelectItem></SelectContent></Select>",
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
    "importPath": "@tverderesi/tessellate/shadcn/separator",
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
    "example": "import { Separator } from \"@tverderesi/tessellate/shadcn/separator\";\n\n<div><p>Draft</p><Separator decorative={false} /><p>Published</p></div>",
    "accessibility": "Keep decorative dividers out of the accessibility tree; expose meaningful ones as separators.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/separator"
  },
  "shadcn/skeleton": {
    "name": "shadcn/skeleton",
    "summary": "Render a visual placeholder while content loads.",
    "importPath": "@tverderesi/tessellate/shadcn/skeleton",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [],
    "example": "import { Skeleton } from \"@tverderesi/tessellate/shadcn/skeleton\";\n\n<div role=\"status\" aria-label=\"Loading library\"><Skeleton className=\"h-6 w-32\" /></div>",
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
    "importPath": "@tverderesi/tessellate/shadcn/slider",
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
    "example": "import { Slider } from \"@tverderesi/tessellate/shadcn/slider\";\n\n<Slider aria-label=\"Volume\" defaultValue={[40]} min={0} max={100} step={5} />",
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
    "importPath": "@tverderesi/tessellate/shadcn/spinner",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "aria-label",
        "type": "string",
        "default": null
      }
    ],
    "example": "import { Spinner } from \"@tverderesi/tessellate/shadcn/spinner\";\n\n<Spinner aria-label=\"Uploading\" />",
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
    "importPath": "@tverderesi/tessellate/shadcn/switch",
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
    "example": "import { Switch } from \"@tverderesi/tessellate/shadcn/switch\";\n\n<div className=\"flex items-center gap-2\"><Switch id=\"notifications\" /><label htmlFor=\"notifications\">Notifications</label></div>",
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
    "importPath": "@tverderesi/tessellate/shadcn/table",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [],
    "example": "import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableCaption } from \"@tverderesi/tessellate/shadcn/table\";\n\n<Table><TableCaption>Documents</TableCaption><TableHeader><TableRow><TableHead scope=\"col\">Title</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Plan</TableCell></TableRow></TableBody></Table>",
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
    "importPath": "@tverderesi/tessellate/shadcn/tabs",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "TabsList.variant",
        "type": "default | line",
        "default": null
      },
      {
        "name": "orientation",
        "type": "horizontal | vertical",
        "default": null
      }
    ],
    "example": "import { Tabs, TabsList, TabsTrigger, TabsContent } from \"@tverderesi/tessellate/shadcn/tabs\";\n\n<Tabs defaultValue=\"details\"><TabsList aria-label=\"Project sections\" variant=\"line\"><TabsTrigger value=\"details\">Details</TabsTrigger><TabsTrigger value=\"activity\">Activity</TabsTrigger></TabsList><TabsContent value=\"details\">Project notes</TabsContent><TabsContent value=\"activity\">Recent edits</TabsContent></Tabs>",
    "accessibility": "Give the tab list a label and use unique paired trigger/panel values.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/tabs"
  },
  "shadcn/textarea": {
    "name": "shadcn/textarea",
    "summary": "Render a styled native multiline field.",
    "importPath": "@tverderesi/tessellate/shadcn/textarea",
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
    "example": "import { Textarea } from \"@tverderesi/tessellate/shadcn/textarea\";\n\n<label>Notes <Textarea name=\"notes\" defaultValue=\"First line\" /></label>",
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
    "importPath": "@tverderesi/tessellate/shadcn/toggle",
    "cssPath": "@tverderesi/tessellate/styles/shadcn-upstream.css",
    "props": [
      {
        "name": "variant",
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
    "example": "import { Toggle } from \"@tverderesi/tessellate/shadcn/toggle\";\n\n<Toggle variant=\"outline\" aria-label=\"Bold text\">Bold</Toggle>",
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
    "importPath": "@tverderesi/tessellate/shadcn/toggle-group",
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
        "name": "variant",
        "type": "default | outline",
        "default": null
      }
    ],
    "example": "import { ToggleGroup, ToggleGroupItem } from \"@tverderesi/tessellate/shadcn/toggle-group\";\n\n<ToggleGroup type=\"single\" defaultValue=\"grid\" aria-label=\"View mode\"><ToggleGroupItem value=\"grid\" aria-label=\"Grid view\">Grid</ToggleGroupItem><ToggleGroupItem value=\"list\" aria-label=\"List view\">List</ToggleGroupItem></ToggleGroup>",
    "accessibility": "Name the group and each icon-only control; do not confuse pressed states with tabs.",
    "styles": {
      "shadcn": "Tailwind CSS v4 utility classes and app-owned semantic tokens."
    },
    "styleRule": "Opt-in upstream style. Existing Tessellate CSS and app theme imports do not change.",
    "upstream": "https://ui.shadcn.com/docs/components/toggle-group"
  }
};
