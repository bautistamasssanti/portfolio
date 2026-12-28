import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from './Button';

const meta = {
  title: 'Componentes/Botón',
  component: Button,
  args: { href: '#', children: 'Ver proyectos', variant: 'filled' },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Relleno: Story = {};
export const Tonal: Story = { args: { variant: 'tonal', children: 'CV en PDF' } };
export const Volver: Story = { args: { variant: 'tonal', children: 'Volver a proyectos', icon: 'back' } };
export const ConIcono: Story = { name: 'Con ícono', args: { children: 'Ver caso', icon: 'arrow' } };
