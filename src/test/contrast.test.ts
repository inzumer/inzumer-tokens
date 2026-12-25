import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { darkSemanticTokens, lightSemanticTokens } from '@tokens/semantic/index.js';
import { buildSemanticCssVars } from '@utils/inject-css-vars.js';

const TEXT_AAA = 7;
const CONTROL_AA = 3;

const css = readFileSync('src/css/variables.css', 'utf8');
const [lightCss = '', darkCss = ''] = css.split("[data-color-scheme='dark']");

const readVars = (block: string): Record<string, string> =>
  Object.fromEntries(
    [...block.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name = '', value = '']) => [
      name,
      value,
    ]),
  );

const light = readVars(lightCss);
const themes = { light, dark: { ...light, ...readVars(darkCss) } };

type ThemeName = keyof typeof themes;

const luminance = (theme: ThemeName, name: string): number => {
  const vars = themes[theme];
  const scale = /--color-[\w-]+/.exec(vars[name] ?? '')?.[0] ?? '';
  const [red = 0, green = 0, blue = 0] = (vars[scale] ?? '').split(' ').map((channel) => {
    const value = Number(channel) / 255;

    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrast = (theme: ThemeName, first: string, second: string): number => {
  const [dark = 0, bright = 0] = [luminance(theme, first), luminance(theme, second)].sort(
    (a, b) => a - b,
  );

  return (bright + 0.05) / (dark + 0.05);
};

const SURFACES = ['--surface-primary', '--surface-secondary'];
const TEXTS = [
  '--text-primary',
  '--text-secondary',
  '--text-tertiary',
  '--text-link',
  '--text-link-hover',
  '--border-error',
];
const FILLED_BUTTONS = ['primary', 'secondary', 'destructive'];
const STATES = ['', '-hover', '-active'];

const textPairs = [
  ...SURFACES.flatMap((surface) => TEXTS.map((text) => [text, surface])),
  ...FILLED_BUTTONS.flatMap((variant) =>
    STATES.map((state) => [`--btn-${variant}-text`, `--btn-${variant}-bg${state}`]),
  ),
  ['--btn-ghost-text', '--surface-primary'],
  ['--btn-ghost-text', '--btn-ghost-bg-hover'],
  ['--btn-ghost-text', '--btn-ghost-bg-active'],
  ['--input-text', '--input-bg'],
  ['--input-placeholder', '--input-bg'],
  ['--text-inverse', '--surface-inverse'],
] as [string, string][];

const controlPairs = SURFACES.flatMap((surface) =>
  ['--border-focus', '--input-border', '--input-border-focus', '--input-border-error'].map(
    (border) => [border, surface],
  ),
) as [string, string][];

describe.each(['light', 'dark'] as const)('%s theme', (theme) => {
  it.each(textPairs)('should reach AAA contrast for %s on %s', (text, background) => {
    expect(contrast(theme, text, background)).toBeGreaterThanOrEqual(TEXT_AAA);
  });

  it.each(controlPairs)('should make %s visible on %s', (border, surface) => {
    expect(contrast(theme, border, surface)).toBeGreaterThanOrEqual(CONTROL_AA);
  });
});

describe('semantic tokens', () => {
  it.each([
    ['light', lightSemanticTokens],
    ['dark', darkSemanticTokens],
  ] as const)('should match variables.css in the %s theme', (theme, tokens) => {
    const scaleOf = (value = '') => /--color-[\w-]+/.exec(value)?.[0] ?? value;

    const vars = Object.entries(buildSemanticCssVars(tokens));

    expect(vars.map(([name]) => [name, scaleOf(themes[theme][name])])).toEqual(
      vars.map(([name, value]) => [name, scaleOf(value)]),
    );
  });
});
