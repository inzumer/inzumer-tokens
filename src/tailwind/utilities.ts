import type { PluginAPI } from 'tailwindcss/plugin';

const GROUPED_CLASSES = {
  'focus-ring':
    'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-(--border-focus) focus-visible:ring-offset-2',
  'focus-ring--inset':
    'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-(--border-focus) focus-visible:ring-inset',
  'focus-ring--peer':
    'peer-focus-visible:ring-2 peer-focus-visible:ring-(--border-focus) peer-focus-visible:ring-offset-2',

  'inline-center': 'inline-flex items-center justify-center',

  'transition-control': 'transition-colors duration-150 ease-in-out motion-reduce:transition-none',
  'transition-panel':
    'transition-[opacity,transform,translate,scale] duration-200 ease-out motion-reduce:transition-none',

  panel: 'border border-(--border-default) bg-(--surface-secondary)',
  panel__backdrop: 'fixed inset-0 z-50 flex justify-center bg-(--surface-overlay)',
  panel__title: 'text-lg font-semibold text-(--text-primary)',
  panel__description: 'text-sm text-(--text-secondary)',
  panel__body: '-mx-6 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-1',
  panel__footer: 'mt-6 flex shrink-0 items-center justify-end gap-2',

  'btn-fill--primary': 'bg-(--btn-primary-bg) text-(--btn-primary-text)',
};

const RADII = {
  'rounded-control': ['--radius-control', 'md'],
  'rounded-item': ['--radius-item', 'lg'],
  'rounded-card': ['--radius-card', 'xl'],
  'rounded-media': ['--radius-media', '2xl'],
} as const;

const SAFE_AREAS = {
  'pt-safe': ['padding-top', 'top'],
  'pr-safe': ['padding-right', 'right'],
  'pb-safe': ['padding-bottom', 'bottom'],
  'pl-safe': ['padding-left', 'left'],
} as const;

export const utilities = ({ addUtilities, matchUtilities, theme }: PluginAPI): void => {
  for (const [name, classes] of Object.entries(GROUPED_CLASSES)) {
    addUtilities({ [`.${name}`]: { [`@apply ${classes}`]: {} } });
  }

  for (const [name, [variable, step]] of Object.entries(RADII)) {
    addUtilities({
      [`.${name}`]: { 'border-radius': `var(${variable}, ${theme(`borderRadius.${step}`)})` },
    });
  }

  for (const [name, [property, side]] of Object.entries(SAFE_AREAS)) {
    matchUtilities(
      { [name]: (value) => ({ [property]: `calc(${value} + env(safe-area-inset-${side}))` }) },
      { values: theme('spacing') ?? {} },
    );
  }
};

export default utilities;
