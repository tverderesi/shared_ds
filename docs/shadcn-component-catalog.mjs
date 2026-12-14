export const shadcnComponents = {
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
  }
};
