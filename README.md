# Strix Playbook

> Build the right system before building the software.

The operating playbook for Strix Engineering Studio: how we think, decide, design, build, deliver, and improve software systems.

## What belongs here

- Company principles, positioning, and operating philosophy
- Product discovery and engineering decision-making
- Delivery lifecycle, project governance, and quality standards
- Client engagement, communication, and handover processes
- Reusable SOPs, checklists, templates, and lessons learned

## What does not belong here

- Product-specific API references and implementation manuals
- Secrets, credentials, client personal data, or production configuration
- Ephemeral task tracking (use the team's execution system)

## Stack

- Next.js App Router
- Fumadocs
- MDX content
- Tailwind CSS
- shadcn/ui-compatible components

## Local development

```bash
pnpm install
pnpm dev
```

## Content structure

See `content/docs/` for the playbook. Keep guidance actionable, version decisions when appropriate, and link related procedures rather than duplicating them.

## Contribution principles

1. Prefer concise, operationally useful guidance.
2. State scope, owner, inputs, outputs, and completion criteria for each SOP.
3. Record why a decision was made, not only what was decided.
4. Review content when the underlying process changes.
5. Never commit secrets or customer-confidential data.

## License

Internal Strix Engineering Studio material. All rights reserved.
