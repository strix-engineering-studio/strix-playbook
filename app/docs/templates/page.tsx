import Link from 'next/link';

const templates = [
  {
    href: '/docs/templates/prd',
    title: 'Product Requirements Document (PRD)',
    description: 'Defines the product problem, goals, users, scope, functional requirements and acceptance criteria.',
    detail: 'For new products, MVPs and substantial releases.',
  },
  {
    href: '/docs/templates/sow',
    title: 'Statement of Work (SOW)',
    description: 'Defines services, scope, deliverables, responsibilities, milestones and commercial conditions.',
    detail: 'For client engagements and delivery agreements.',
  },
];

export default function TemplatesPage() {
  return (
    <article className="max-w-4xl space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-700">Playbook / Documents</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Reusable templates</h1>
        <p className="mt-3 text-lg leading-8 text-black/65">Standard working documents for product definition and client delivery. Copy and tailor each template; example values are not commitments.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {templates.map((item) => (
          <Link key={item.href} href={item.href} className="group rounded-xl border border-black/10 p-6 transition hover:border-orange-500/60 hover:bg-orange-50/40">
            <h2 className="text-xl font-semibold group-hover:text-orange-800">{item.title}</h2>
            <p className="mt-3 leading-7 text-black/65">{item.description}</p>
            <p className="mt-5 text-sm text-black/50">{item.detail}</p>
            <span className="mt-5 inline-block font-medium text-orange-700">Open template →</span>
          </Link>
        ))}
      </div>
      <section className="border-t border-black/10 pt-6">
        <h2 className="text-lg font-semibold">How the documents fit together</h2>
        <ol className="mt-3 list-inside list-decimal space-y-2 text-black/65">
          <li>Proposal / quotation — presents the opportunity and commercial offer.</li>
          <li>SOW — records agreed services, deliverables, timeline and commercial conditions.</li>
          <li>PRD — defines product behavior and acceptance requirements.</li>
          <li>Technical specification — records architecture, APIs and implementation decisions.</li>
        </ol>
      </section>
    </article>
  );
}
