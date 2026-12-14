import type { ReactNode } from 'react';
import Link from 'next/link';

const navigation = [
  { href: '/docs', label: 'Overview' },
  { href: '/docs/principles', label: 'Principles' },
  { href: '/docs/operating-model', label: 'Operating model' },
  { href: '/docs/delivery', label: 'Delivery lifecycle' },
  { href: '/docs/engineering-standards', label: 'Engineering standards' },
  { href: '/docs/client-engagement', label: 'Client engagement' },
  { href: '/docs/templates', label: 'Reusable templates' },
];

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-black/10 bg-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/docs" className="font-semibold tracking-tight">STRIX / PLAYBOOK</Link>
          <span className="text-sm text-black/55">Engineering standards and templates</span>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="space-y-1">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-black/45">Playbook</p>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 text-sm text-black/70 hover:bg-black/5 hover:text-black">
              {item.label}
            </Link>
          ))}
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
