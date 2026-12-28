import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { es } from '@/content/es';
import { Chips } from './Chips';

const meta = { title: 'Componentes/Chips', component: Chips, args: { items: es.stack.items } } satisfies Meta<typeof Chips>;
export default meta;

export const Lista: StoryObj<typeof meta> = {};
