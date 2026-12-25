import { readFileSync } from 'node:fs';
import { compile } from 'tailwindcss';
import { describe, expect, it } from 'vitest';
import { DefaultPreset } from '../tailwind/preset.js';
import utilities from '../tailwind/utilities.js';

const tailwind = readFileSync('node_modules/tailwindcss/index.css', 'utf8');
const modules = { preset: DefaultPreset, utilities };

const build = async (source: string, classes: string[]): Promise<string> => {
  const { build: compileClasses } = await compile(`${tailwind}\n${source}`, {
    loadModule: (id) =>
      Promise.resolve({ path: id, base: '/', module: modules[id as keyof typeof modules] }),
  });

  return compileClasses(classes);
};

const PRESET = '@config "preset";';
const PLUGIN = '@plugin "utilities";';

const CLASSES = [
  'focus-ring',
  'focus-ring--inset',
  'focus-ring--peer',
  'inline-center',
  'transition-control',
  'transition-panel',
  'panel',
  'panel__backdrop',
  'panel__title',
  'panel__description',
  'panel__body',
  'panel__footer',
  'btn-fill--primary',
  'rounded-control',
  'rounded-item',
  'rounded-card',
  'rounded-media',
  'pt-safe-4',
  'pr-safe-4',
  'pb-safe-4',
  'pl-safe-4',
];

describe('utilities', () => {
  it.each([
    ['preset', PRESET],
    ['plugin', PLUGIN],
  ])('should create every class from the %s', async (_, source) => {
    const css = await build(source, CLASSES);

    for (const name of CLASSES) {
      expect(css).toMatch(new RegExp(`\\.${name}[^\\w-]`));
    }
  });

  it.each([
    ['inline-center', 'justify-start'],
    ['inline-center', 'hidden'],
    ['panel', 'border-0'],
    ['panel', 'bg-white'],
    ['panel__title', 'text-sm'],
    ['panel__body', 'px-0'],
    ['transition-control', 'transition-none'],
    ['focus-ring', 'focus-visible:ring-4'],
    ['focus-ring', 'focus-visible:ring-offset-0'],
  ])('should place %s before %s, so the second one wins', async (grouped, single) => {
    const css = await build(PRESET, [single, grouped]);
    const position = (name: string) => css.indexOf(`.${name.replaceAll(':', '\\:')}`);

    expect(position(grouped)).toBeGreaterThan(-1);
    expect(position(single)).toBeGreaterThan(position(grouped));
  });

  it('should let a project change every radius with one variable', async () => {
    expect(await build(PRESET, ['rounded-control'])).toContain('var(--radius-control, 0.6rem)');
  });
});
