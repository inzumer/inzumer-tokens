# @inzumer/tokens

## 1.4.0

### Minor Changes

- 87da2e7: The Tailwind preset adds grouped classes for the styles that repeat: `focus-ring`, `rounded-control`, `rounded-item`, `rounded-card`, `rounded-media`, `transition-control`, `transition-panel`, `inline-center`, `btn-fill--primary`, `panel` and its parts, and `pt-safe-*`, `pr-safe-*`, `pb-safe-*` and `pl-safe-*`. Without the preset, load them with `@plugin '@inzumer/tokens/tailwind/utilities'`. Set `--radius-control`, `--radius-item`, `--radius-card` or `--radius-media` to change the corners of a whole project.
- 5589731: More grouped classes, each one changed from a single variable: `elevation-card`, `elevation-floating` and `elevation-overlay` (shadows), `control-height--sm`, `--md` and `--lg`, `touch-target`, `disabled-state`, `loading-state`, `transition-icon` and `layer-overlay`. `focus-ring` and `transition-control` read `--focus-ring-width`, `--focus-ring-offset` and `--duration-control`.

## 1.3.0

### Minor Changes

- e1278bd: The default palette meets WCAG AAA in light and dark: 7:1 for text, links, errors, placeholders and buttons, and 3:1 for field borders. Links, primary and destructive buttons, field borders and secondary texts look darker in light mode and lighter in dark mode. Projects that set their own variables keep their colors. Adds `--color-danger-950`.

## 1.2.1

### Patch Changes

- 57d4ac6: Built and tested against Tailwind 4 (the preset works there through `@config`). Drops `braces` (GHSA-vfj7-8cjw-p6xm) and the Changesets CLI 2 tree from the dev dependencies.

## 1.2.0

### Minor Changes

- ade47d9: Tailwind preset: `surface.overlay` (`bg-surface-overlay`), the dimmed backdrop of modals, sheets and full-screen loaders.

## 1.1.1

### Patch Changes

- 0195c81: The `.` and `./tailwind` entry points also export under the `default` condition, so tools that load config files with `require` (Tailwind 3 through jiti) can import `@inzumer/tokens/tailwind` by name.

## 1.1.0

### Minor Changes

- 74d41a1: Set `html { font-size: 62.5% }` in the reset (so `1rem = 10px` at the browser default, matching the convention already used across the Inzumer ecosystem) and scale every rem-based token (spacing, radius, font sizes) by 1.6x to compensate. Rendered pixel sizes are unchanged when both the reset and the Tailwind preset are used together, as intended — only the underlying rem values differ. `1rem` still scales with the user's own font-size preference either way, since it's a percentage of their browser/OS default, not a fixed pixel value.

  Consumers who only take the raw token values (`baseSpacing`, `baseRadius`, `baseTypography.sizes`) without the reset CSS will see different rem numbers than before.

## 1.0.0

### Major Changes

- First stable release of the rebuilt design system: atomic-design component
  library (14 components across atoms/molecules), public hooks and utils,
  the tokens package (base/semantic tokens, themes, Tailwind preset), and
  Storybook documentation. Replaces the old single-package scaffold
  previously published under these names — the package surface, build
  output, and exports are not compatible with the 0.1.x releases.
