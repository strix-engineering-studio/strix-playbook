import type { ComponentType } from 'react';

export function ContentDocument({ Content }: { Content: ComponentType }) {
  return (
    <article className="mdx-content">
      <Content />
    </article>
  );
}
