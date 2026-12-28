import type { StorybookConfig } from '@storybook/nextjs-vite';

export default {
  stories: ['../components/**/*.stories.tsx'],
  addons: ['@storybook/addon-a11y'],
  framework: '@storybook/nextjs-vite',
  staticDirs: [{ from: '../public/shots', to: '/shots' }],
  core: { disableTelemetry: true },
} satisfies StorybookConfig;
