import { slugs, type Slug } from '@/content';
import { caseMetadata } from '@/lib/metadata';
import { Case } from '@/views/Case';

type Props = { params: Promise<{ slug: Slug }> };

export const dynamicParams = false;
export const generateStaticParams = () => slugs.map(slug => ({ slug }));
export const generateMetadata = async ({ params }: Props) => caseMetadata('en', (await params).slug);

export default async function Page({ params }: Props) {
  return <Case locale="en" slug={(await params).slug} />;
}
