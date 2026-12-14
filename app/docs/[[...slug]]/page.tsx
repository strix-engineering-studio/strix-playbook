import { source } from '@/lib/source';
import { notFound } from 'next/navigation';

export default async function Page(props: { params: Promise<{ slug?: string[] }> }) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-semibold">{page.data.title}</h1>
      {page.data.description ? <p className="mt-3 text-muted-foreground">{page.data.description}</p> : null}
    </main>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}
