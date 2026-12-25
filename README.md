# @inzumer/tokens

Design tokens, themes, CSS variables and the Tailwind preset of the Inzumer design system. Part of
the Inzumer shared packages (one repository per package: `inzumer-<name>` published as
`@inzumer/<name>`). The components live in
[`@inzumer/ui-library`](https://github.com/inzumer/inzumer-ui-library).

## Install

```sh
pnpm add @inzumer/tokens
```

## Usage

```ts
// CSS entry points (import only what you need)
import '@inzumer/tokens/css/reset';
import '@inzumer/tokens/css/variables';
import '@inzumer/tokens/css/typography';
import '@inzumer/tokens/css/scrollbar';
```

```ts
// tailwind.config.ts
import { DefaultPreset } from '@inzumer/tokens/tailwind';

export default { presets: [DefaultPreset], content: ['./src/**/*.{ts,tsx}'] };
```

With Tailwind 4, load that config from your CSS:

```css
@import 'tailwindcss';
@config './tailwind.config.ts';
```

```tsx
// Change the color values at runtime
import { InzumerProvider } from '@inzumer/tokens';
```

The default palette meets WCAG AAA in light and dark: 7:1 for text and 3:1 for field borders and
focus. `src/test/contrast.test.ts` fails if a change breaks it.

| Export                               | Contents                                                             |
| ------------------------------------ | -------------------------------------------------------------------- |
| `@inzumer/tokens`                    | Base and semantic tokens, themes, `InzumerProvider`                  |
| `@inzumer/tokens/tailwind`           | `DefaultPreset` (colors, fonts, spacing, radius and grouped classes) |
| `@inzumer/tokens/tailwind/utilities` | Only the grouped classes, for `@plugin` in Tailwind 4                |
| `@inzumer/tokens/css/reset`          | Modern reset (`html { font-size: 62.5% }`)                           |
| `@inzumer/tokens/css/variables`      | Semantic CSS variables for light and dark mode                       |
| `@inzumer/tokens/css/*`              | `typography` and `scrollbar` styles                                  |

## Grouped classes

The preset adds classes for the styles that repeat: `focus-ring`, `rounded-control`, `panel`,
`panel__title`, `elevation-card`, `touch-target`, `disabled-state` and more. Most read a variable, so
one line changes the whole project: `--radius-control`, `--elevation-overlay`, `--control-height-md`.
They are in [`src/tailwind/utilities.ts`](./src/tailwind/utilities.ts). Without the preset:

```css
@plugin '@inzumer/tokens/tailwind/utilities';
```

The full guide (layers, theming, overriding styles) is in the
[ui-library Storybook docs](https://github.com/inzumer/inzumer-ui-library/tree/main/docs).

## Development

```sh
pnpm install
pnpm check   # typecheck, lint, format, contrast tests and build
```

To try a change in `inzumer-ui-library` before publishing, link it from there:
`pnpm link ../inzumer-tokens`.

## Releases

Add a changeset with `pnpm changeset` for every change that should be published. Merging to `main`
opens the "Version Packages" PR; merging that PR publishes to npm with npm trusted publishing.
