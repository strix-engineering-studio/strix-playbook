import Link from 'next/link';

export default function DocsHomePage() {
  return (
    <article className="max-w-3xl space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-700">Strix Engineering Studio</p>
        <h1 className="text-4xl font-semibold tracking-tight">Build the right system before building the software.</h1>
        <p className="text-lg leading-8 text-black/65">The operating playbook for understanding problems, defining products, engineering dependable systems and delivering client work.</p>
      </div>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">The operating loop</h2>
        <ol className="list-inside list-decimal space-y-2 leading-7 text-black/70">
          <li><strong>Understand</strong> — establish users, outcomes and constraints.</li>
          <li><strong>Design</strong> — choose the simplest system that meets the requirements.</li>
          <li><strong>Build</strong> — implement in small, reviewable increments.</li>
          <li><strong>Verify</strong> — test behavior, risks and acceptance criteria.</li>
          <li><strong>Operate</strong> — hand over clearly, monitor outcomes and improve.</li>
        </ol>
      </section>
      <section className="rounded-xl border border-black/10 p-6">
        <h2 className="text-xl font-semibold">Reusable templates</h2>
        <p className="mt-2 leading-7 text-black/65">Use the standard PRD to define product requirements and the SOW to agree the client engagement, deliverables and commercial terms.</p>
        <Link href="/docs/templates" className="mt-4 inline-flex font-medium text-orange-700 hover:underline">Browse templates →</Link>
      </section>
    </article>
  );
}
