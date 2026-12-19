# Date Picker

Apps give the picker a label, a Gregorian civil date (`YYYY-MM-DD` or `""`),
and an `onValueChange` callback. They own constraints, saved state, form resets
and validation. The picker uses a local calendar day for selection and native
form serialization for a named control. It never round-trips through UTC.
Invalid or locally unrepresentable date strings display as empty rather than
rolling into a different day. Use the component for dates, not booking instants,
offsets, or time-zone conversion.

| Entry or event | Owner | Observable result |
| --- | --- | --- |
| Activate the Button | Popover | Calendar opens, focusing the selected date or current day when available. |
| Arrow keys and activation | DayPicker | Focus moves between dates. Unavailable days cannot be chosen. |
| Choose an enabled day | Date Picker composition | Emits the unchanged civil date of that day and closes; the trigger regains focus. |
| Escape or outside interaction | Popover | Dismisses without committing a date; Escape returns focus to the trigger. |
| Clear when enabled | Date Picker composition | Emits `""` and returns focus to the trigger. |
| Submit or reload | App | Named input supplies the exact civil date or empty string; disabled controls are omitted. App decides what persists. |

The example has a labeled trigger and an optional separate clear button.
Localized text comes from caller-supplied strings and the DayPicker locale.
Set Popover theme variables where a body-level portal can inherit them. Button,
Popover and Calendar remain independently usable for custom layouts. The
shared Storybook and MCP docs use one runnable example.

Verification: package import/SSR and built Storybook tests cover focus,
selection, cancellation, disabled state, live Controls and Actions, open
portal accessibility, and a fictional select/save/reload/clear flow in
America/Sao_Paulo and Pacific/Auckland. No app state or services are included.
