import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { TopBar } from './TopBar';

const meta = {
  title: 'Componentes/Barra superior',
  component: TopBar,
  args: { locale: 'es', alternate: '#' },
  parameters: { layout: 'fullscreen' },
  decorators: [Story => <div style={{ minHeight: 360 }}><Story /></div>],
} satisfies Meta<typeof TopBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Espanol: Story = { name: 'Español' };
export const Ingles: Story = { name: 'Inglés', args: { locale: 'en' } };
