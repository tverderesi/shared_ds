# Tessellate component recipe

1. **Start with shadcn.** Pin the matching official example and preset. Reuse
   its accessible primitive for keyboard, focus, and selection rather than
   rebuilding those behaviors.
2. **Remove real boilerplate.** Keep simple primitives simple. Compose shared
   Tessellate parts into useful APIs such as Command's flat or grouped items.
   Leave the parts available when an app needs a different composition.
3. **Separate theme from behavior.** Document one flat component import.
   Keep the same semantic elements and UI state across recipes. Adapt styles
   and tokens to the primitive's real states; do not rely on a CSS class to
   supply semantics.

   **3.5 Match each recipe’s visual language.** Check the recipe’s documented
   styles, intent variants, and interaction states, not just its colors. Use
   DaisyUI as the style reference for DaisyUI, and app-owned styling for custom.
   Keep the same accessible behavior underneath.

4. **Verify in the browser.** For shadcn with no app override, compare the same
   example, viewport, font, and interaction state to the official reference.
   Then exercise keyboard, focus, and contrast in DaisyUI and custom. Record
   what was actually checked. Matching markup is not proof of visual parity.
   Every Storybook item meets this definition of done:

   - **Variants and actions:** Show supported variants and meaningful states
     with useful `args` and Controls. Wire emitted callbacks to named Actions
     or test spies so events are visible and assertable. Static examples
     do not need invented callbacks.
   - **Story tests:** Give every story a test of what it demonstrates. Use a
     `play` test for interaction and state changes. For a static variant,
     assert the rendered output (for example, its label, state, or layout).
     Run the tests in CI, not only in the Storybook viewer.
   - **Accessibility:** Every story passes the automated accessibility check
     in CI. For interactive stories, also verify keyboard operation, accessible
     names and states, and visible focus and focus return where relevant. Test
     contrast in the supported recipes. Automated checks are evidence, not a
     substitute for checking interactions.

5. **Document once.** Use the same runnable example and short do/don't guidance
   in Storybook and MCP. Keep distinct Tessellate patterns below the main
   example, and separately track catalog availability and visual parity.
