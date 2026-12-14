# Mgmt UI extraction map

Source: mgmt-dot-app-new main at `04285956f9f09453f6625592a421a05db6f841fb`.
This is the active Vite client; it does not migrate the archived client again.

| Existing UI | Shared view | App responsibility preserved |
| --- | --- | --- |
| App masthead, skip link, wordmark, appearance and language selects | MgmtMasthead | Logo, theme preference, locale, home route |
| Dashboard page and original artwork banner | MgmtDashboardPage, MgmtWorkspaceBanner | Title/description translation, SVG, query provider |
| Dashboard collections and project/client cards | MgmtCollection, MgmtCollectionCard | Data mapping, locale-formatted count, translated copy, project links |
| Dashboard loading, failed query, retry | MgmtWorkspaceState | Query status and refetch |
| Project page and return link | MgmtProjectPage | URL routing, workspace provider, translation |
| Pending, failed, missing project states | MgmtWorkspaceState | Query status and translated text |
| Workspace banner, overview, progress bar | MgmtProjectOverview | Project data and progress calculations |
| Checklist, checkbox, open/done badge, task form, failure/limit/status note | MgmtTaskList, MgmtStatusBadge | Local form state, input/task limits, error handling, variants, mutation rules |
| Button and Tooltip | Existing primitives reused | Existing root Tooltip provider and semantic styling roles |
| Root style and exact Burle Marx assets | Remain local | Theme, fonts, colors, focus baseline, artwork |

Browser setup, request state, feature stores and i18n stay in mgmt.app. These
views accept inputs and return user intent through regular typed callbacks.
