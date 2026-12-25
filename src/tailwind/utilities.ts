import type { PluginAPI } from 'tailwindcss/plugin';

const GROUPED_CLASSES = {
  'focus-ring':
    'focus-visible:outline-hidden focus-visible:ring-[length:var(--focus-ring-width,2px)] focus-visible:ring-(--border-focus) focus-visible:ring-offset-[length:var(--focus-ring-offset,2px)]',
  'focus-ring--inset':
    'focus-visible:outline-hidden focus-visible:ring-[length:var(--focus-ring-width,2px)] focus-visible:ring-(--border-focus) focus-visible:ring-inset',
  'focus-ring--peer':
    'peer-focus-visible:ring-[length:var(--focus-ring-width,2px)] peer-focus-visible:ring-(--border-focus) peer-focus-visible:ring-offset-[length:var(--focus-ring-offset,2px)]',

  'inline-center': 'inline-flex items-center justify-center',

  'transition-control':
    'transition-colors duration-[var(--duration-control,150ms)] ease-in-out motion-reduce:transition-none',
  'transition-icon':
    'transition-transform duration-[var(--duration-control,150ms)] ease-out motion-reduce:transition-none',
  'transition-panel':
    'transition-[opacity,transform,translate,scale] duration-200 ease-out motion-reduce:transition-none',

  panel: 'border border-(--border-default) bg-(--surface-secondary)',
  panel__backdrop:
    'fixed inset-0 z-[var(--layer-overlay,50)] flex justify-center bg-(--surface-overlay)',
  panel__title: 'text-lg font-semibold text-(--text-primary)',
  panel__description: 'text-sm text-(--text-secondary)',
  panel__body: '-mx-6 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-1',
  panel__footer: 'mt-6 flex shrink-0 items-center justify-end gap-2',

  'layer-overlay': 'z-[var(--layer-overlay,50)]',

  'disabled-state': 'cursor-not-allowed opacity-[var(--disabled-opacity,0.5)]',
  'disabled-state--self':
    'disabled:cursor-not-allowed disabled:opacity-[var(--disabled-opacity,0.5)]',
  'disabled-state--peer':
    'peer-disabled:cursor-not-allowed peer-disabled:opacity-[var(--disabled-opacity,0.5)]',

  'loading-state': 'animate-pulse motion-reduce:animate-[pulse_2.4s_ease-in-out_infinite]',
  'loading-state--spin': 'animate-spin motion-reduce:animate-[pulse_2.4s_ease-in-out_infinite]',

  'btn-fill--primary': 'bg-(--btn-primary-bg) text-(--btn-primary-text)',
};

const RADII = {
  'rounded-control': ['--radius-control', 'md'],
  'rounded-item': ['--radius-item', 'lg'],
  'rounded-card': ['--radius-card', 'xl'],
  'rounded-media': ['--radius-media', '2xl'],
} as const;

const ELEVATIONS = {
  'elevation-card': ['--elevation-card', 'xs'],
  'elevation-floating': ['--elevation-floating', 'md'],
  'elevation-overlay': ['--elevation-overlay', 'lg'],
  'elevation-overlay--side': ['--elevation-overlay', 'xl'],
} as const;

const CONTROL_HEIGHTS = {
  'control-height--sm': ['--control-height-sm', '8'],
  'control-height--md': ['--control-height-md', '10'],
  'control-height--lg': ['--control-height-lg', '12'],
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

  for (const [name, [variable, step]] of Object.entries(ELEVATIONS)) {
    addUtilities({
      [`.${name}`]: {
        [`@apply shadow-${step}`]: {},
        '--tw-shadow': `var(${variable}, ${theme(`boxShadow.${step}`)})`,
      },
    });
  }

  for (const [name, [variable, step]] of Object.entries(CONTROL_HEIGHTS)) {
    addUtilities({ [`.${name}`]: { height: `var(${variable}, ${theme(`spacing.${step}`)})` } });
  }

  const touchTarget = `var(--touch-target, ${theme('spacing.11')})`;

  addUtilities({
    '.touch-target': { width: touchTarget, height: touchTarget },
    '.touch-target--height': { 'min-height': touchTarget },
  });

  for (const [name, [property, side]] of Object.entries(SAFE_AREAS)) {
    matchUtilities(
      { [name]: (value) => ({ [property]: `calc(${value} + env(safe-area-inset-${side}))` }) },
      { values: theme('spacing') ?? {} },
    );
  }
};

export default utilities;
