import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { es } from '@/content/es';
import { ThemePicker } from './ThemePicker';

const meta = {
  title: 'Componentes/Selector de paleta',
  component: ThemePicker,
  args: { t: es.theme },
  decorators: [Story => <div style={{ display: 'grid', justifyContent: 'end', minHeight: 360 }}><Story /></div>],
} satisfies Meta<typeof ThemePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Cerrado: Story = {};
export const Abierto: Story = {
  play: ({ canvas, userEvent }) => userEvent.click(canvas.getByRole('button', { name: es.theme.open })),
};
