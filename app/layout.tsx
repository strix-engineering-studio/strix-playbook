import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: {
    default: 'Strix Playbook',
    template: '%s | Strix Playbook',
  },
  description: 'The operating playbook for Strix Engineering Studio.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
