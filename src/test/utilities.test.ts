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
  'transition-icon',
  'transition-panel',
  'layer-overlay',
  'elevation-card',
  'elevation-floating',
  'elevation-overlay',
  'elevation-overlay--side',
  'control-height--sm',
  'control-height--md',
  'control-height--lg',
  'touch-target',
  'touch-target--height',
  'disabled-state',
  'disabled-state--self',
  'disabled-state--peer',
  'loading-state',
  'loading-state--spin',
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
    ['transition-icon', 'transition-none'],
    ['elevation-overlay', 'shadow-none'],
    ['layer-overlay', 'z-10'],
    ['focus-ring', 'focus-visible:ring-4'],
    ['focus-ring', 'focus-visible:ring-offset-0'],
  ])('should place %s before %s, so the second one wins', async (grouped, single) => {
    const css = await build(PRESET, [single, grouped]);
    const position = (name: string) => css.indexOf(`.${name.replaceAll(':', '\\:')}`);

    expect(position(grouped)).toBeGreaterThan(-1);
    expect(position(single)).toBeGreaterThan(position(grouped));
  });

  it.each([
    ['rounded-control', '--radius-control, 0.6rem'],
    ['rounded-card', '--radius-card, 1.2rem'],
    ['focus-ring', '--focus-ring-width, 2px'],
    ['focus-ring', '--focus-ring-offset, 2px'],
    ['elevation-overlay', '--elevation-overlay, 0 10px 15px -3px rgb(0 0 0 / 0.1)'],
    ['control-height--md', '--control-height-md, 4rem'],
    ['touch-target', '--touch-target, 4.4rem'],
    ['disabled-state', '--disabled-opacity, 0.5'],
    ['transition-control', '--duration-control, 150ms'],
    ['layer-overlay', '--layer-overlay, 50'],
  ])('should let a project change %s with a variable', async (name, variable) => {
    const css = (await build(PRESET, [name])).replaceAll(/,\s*/g, ', ');

    expect(css).toContain(`var(${variable}`);
  });
});
