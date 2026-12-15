# DaisyUI recipe contrast checks

This audit compares the 35 built-in themes in the pinned [DaisyUI theme registry](https://daisyui.com/docs/themes/) with the colors actually rendered by Tessellate's DaisyUI recipe. It does not change the registry or any app's palette.

## Component recipe checklist

| Step | Evidence |
| --- | --- |
| Reference | DaisyUI's primary, error, neutral and base roles remain the source; use WCAG 2.2 [text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). |
| API and semantics | No props, markup, or keyboard behavior change. Existing `aria-pressed` and menu states gain a visible indicator; the app still owns state. |
| 3.5, recipe appearance | The DaisyUI recipe keeps semantic fills and field scale. Modern browsers choose legible ink against those fills; the compatibility fallback uses DaisyUI hues tinted into the canvas with the theme's base ink. The shadcn and custom recipes retain their previous values. |
| Interaction and contrast | Audit Button intents at rest, hover, and pressed with a visible focus ring; composed menu text, shortcuts, destructive and checked/highlighted states; tooltip text; and Storybook field content, placeholder, focus, borders and error copy. |
| Scope and gaps | Disabled controls are measured but exempt under the two cited criteria. This is a fixture for the shipped Tessellate DaisyUI recipe and its field demo on the base canvas, not a WCAG conformance claim for arbitrary overrides, every standalone shadcn story, upstream DaisyUI `.btn`, or a consuming app. |

## Reproduce

After `npm ci`, run the optional browser regression (no npm dependency added):

```sh
python -m pip install playwright
python -m playwright install chromium
python scripts/check-daisy-contrast.py daisy-contrast.csv
```

The CSV lists each palette, surface/state pair, ratio, and threshold. The script always runs the fallback and also runs `contrast-color()` when Chromium supports it. It fails below **4.5:1** for active normal-size text or **3:1** for the measured control edges and focus/selected/pressed indicators. It resolves CSS in Chromium and measures relative luminance from sRGB pixels. It does not treat disabled measurements as failures.

With the default DaisyUI palette data, both branches passed 1,610 required checks each: the lowest text ratios were **4.68:1** for the fallback and **4.59:1** for enhanced colors; the lowest measured non-text ratio was **4.06:1** for both. For comparison, the old primary focus color fell short in 11 themes, field borders in 28, and error/destructive text on the base canvas in 21.
