# CLAUDE.md

`inzumer-tokens`: the `@inzumer/tokens` package (design tokens, themes, CSS variables and the
Tailwind preset of the Inzumer design system). Shared packages follow `inzumer-<name>` →
`@inzumer/<name>`; consumers are `@inzumer/ui-library` (repo `inzumer-ui-library`) and the Inzumer
projects (Milimon, Zamuner).

- Tokens come in three layers: base values (`src/tokens/base`), semantic tokens
  (`src/tokens/semantic`) and themes (`src/themes`). Components only use semantic CSS variables.
- Renaming or removing a variable, preset key or export breaks consumers: prefer additive changes,
  and use a `major` changeset (with a migration note) when a break is unavoidable.
- Colors are AAA in light and dark: text 7:1, field borders and focus 3:1 (`src/test/contrast.test.ts`).
  Change `src/css/variables.css` and `src/tokens/semantic` together.
- A group of classes used three times or more is a grouped class in `src/tailwind/utilities.ts`. Names
  are BEM and describe the use, not the look: `focus-ring--inset`, `panel__title`, `rounded-control`.
- No comments or JSDoc.
- `pnpm check` runs typecheck, lint, format check, tests and build; `pnpm format` formats.
- Conventional Commits for commits and PR titles; work on branches and open PRs to `main`.
- Every published change needs a changeset. Never commit or push unless asked.

## Avoid

- **Circular dependencies**: a file never imports something that ends up importing it.
- **Repeated packages**: one version of each package. `pnpm dedupe --check` must pass.
- **Private copies**: what the project already installs (React, TypeScript, tokens) is a peer dependency. Only what nobody else uses is a normal dependency.
- **Loading more than you use**: import one by one, never a whole registry or package for one piece.
- **Own lint or format setup**: import `@inzumer/eslint` and `@inzumer/prettier` as they are. A missing rule goes in their repository.
