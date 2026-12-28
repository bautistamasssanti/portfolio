import type { Metadata } from 'next';
import { getContent } from '@/content';
import { Home } from '@/views/Home';

export const metadata: Metadata = getContent('es').meta;

export default function Page() {
  return <Home locale="es" />;
}
