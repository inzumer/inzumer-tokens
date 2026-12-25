import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'tailwind/preset': 'src/tailwind/preset.ts',
    'tailwind/utilities': 'src/tailwind/utilities.ts',
  },
  format: 'esm',
  target: 'es2022',
  platform: 'neutral',
  dts: true,
  sourcemap: false,
  clean: true,
  copy: [{ from: 'src/css', to: 'dist' }],
});
