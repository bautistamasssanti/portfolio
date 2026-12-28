import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Landscape } from './Landscape';

const title = <h1 style={{ font: 'var(--type-display-m)' }}>Paisaje</h1>;
const meta = {
  title: 'Componentes/Paisaje',
  component: Landscape,
  args: { children: title },
  parameters: { layout: 'fullscreen' },
  // El espacio de abajo permite hacer scroll y ver el movimiento.
  decorators: [Story => <div style={{ minHeight: '200vh' }}><Story /></div>],
} satisfies Meta<typeof Landscape>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Portada: Story = {};
export const Compacto: Story = { args: { compact: true } };
