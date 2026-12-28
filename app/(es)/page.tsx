import { homeMetadata } from '@/lib/metadata';
import { Home } from '@/views/Home';

export const metadata = homeMetadata('es');

export default function Page() {
  return <Home locale="es" />;
}
