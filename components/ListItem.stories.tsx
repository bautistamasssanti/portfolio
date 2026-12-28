import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { es } from '@/content/es';
import { ListItem } from './ListItem';

const meta = {
  title: 'Componentes/Ítem de lista',
  component: ListItem,
  args: { entry: es.more.items[0] },
  decorators: [Story => <ul><Story /></ul>],
} satisfies Meta<typeof ListItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ConLink: Story = { name: 'Con link' };
export const ConPresentacion: Story = { name: 'Con presentación', args: { entry: es.data.items[1] } };
export const SinLink: Story = { name: 'Sin link', args: { entry: es.background.items[0] } };
