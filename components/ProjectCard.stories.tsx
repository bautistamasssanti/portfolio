import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { es } from '@/content/es';
import { ProjectCard } from './ProjectCard';

const meta = {
  title: 'Componentes/Tarjeta de proyecto',
  component: ProjectCard,
  args: { slug: 'motorsport-stats', project: es.cases['motorsport-stats'], href: '#', readCase: es.projects.readCase },
  decorators: [Story => <div style={{ maxWidth: 384 }}><Story /></div>],
} satisfies Meta<typeof ProjectCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ConCaptura: Story = { name: 'Con captura' };
export const ConChat: Story = { name: 'Con burbujas de chat', args: { slug: 'zelmichat', project: es.cases.zelmichat } };
export const ConPaisaje: Story = { name: 'Con paisaje', args: { slug: 'portfolio', project: es.cases.portfolio } };
