import type { NextConfig } from 'next';

export default {
  experimental: { globalNotFound: true },
  redirects: async () => [{ source: '/storybook', destination: '/storybook/index.html', permanent: false }],
} satisfies NextConfig;
