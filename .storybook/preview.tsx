import type { Preview } from '@storybook/nextjs-vite';
import { Roboto_Flex } from 'next/font/google';
import { palettes } from '../lib/theme';
import '../styles/tokens.css';
import '../styles/global.css';

const font = Roboto_Flex({ subsets: ['latin'], axes: ['opsz'], variable: '--font' });

export default {
  parameters: { backgrounds: { disable: true }, options: { storySort: { order: ['Fundamentos', 'Componentes'] } } },
  globalTypes: {
    palette: { description: 'Paleta', toolbar: { title: 'Paleta', icon: 'paintbrush', items: [...palettes], dynamicTitle: true } },
    mode: { description: 'Modo', toolbar: { title: 'Modo', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true } },
  },
  initialGlobals: { palette: 'petroleo', mode: 'light' },
  decorators: [
    (Story, { globals }) => {
      const root = document.documentElement;
      Object.assign(root.dataset, { js: '', palette: globals.palette, theme: globals.mode });
      root.classList.add(font.variable);
      return <Story />;
    },
  ],
} satisfies Preview;
